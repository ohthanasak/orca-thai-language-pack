import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runCheck, glossaryFindings, lostEdgeSpace } from '../scripts/check.mjs'
import { computeDelta } from '../scripts/delta.mjs'
import { parseTranslatableChrome } from '../scripts/sync-en.mjs'
import { placeholders } from '../scripts/lib/catalog.mjs'

const glossary = JSON.parse(readFileSync(new URL('../glossary/terms.json', import.meta.url), 'utf8'))

const en = {
  common: { save: 'Save', retry: 'Retry', cancel: 'Cancel' },
  files: {
    count_one: '{{count}} file',
    count_other: '{{count}} files',
    greeting: 'Hello {{name}}, you have {{count, number}} new messages',
    rich: 'Open <0>{{repo}}</0> in $t(common.retry)',
    icu: 'Connect to {host}',
    multiline: 'Line one\nLine two'
  },
  worktree: { create: 'Create worktree', removeFolder: 'Remove folder' },
  auto: { components: { settings: { PluginTrustDialog: { title: 'Trust this plugin?' } } } }
}
const protectedCopy = { keys: ['common.cancel'], prefixes: [] }

function check(pack) {
  return runCheck({ en, pack, protectedCopy, chrome: [], glossary })
}

const rules = (findings) => findings.map((f) => `${f.rule} ${f.path}`)

test('a clean pack passes and reports coverage like Orca', () => {
  const result = check({
    common: { save: 'บันทึก' },
    files: { count_one: '{{count}} ไฟล์', count_other: '{{count}} ไฟล์' },
    worktree: { create: 'สร้าง worktree' }
  })
  assert.deepEqual(result.errors, [])
  // 10 translatable English strings (common.cancel and the plugin dialog are protected).
  assert.equal(result.coverage.total, 10)
  assert.equal(result.coverage.translated, 4)
  assert.equal(result.coverage.percent, 40)
  assert.ok(result.warnings.some((w) => w.rule === 'coverage'))
})

test('extra key not in English fails', () => {
  const result = check({ common: { save: 'บันทึก', saveAll: 'บันทึกทั้งหมด' } })
  assert.deepEqual(rules(result.errors), ['unknown-key common.saveAll'])
})

test('placeholder mismatch fails: missing, renamed, extra, format, markup, nesting, ICU', () => {
  const result = check({
    files: {
      count_one: 'ไฟล์',
      count_other: '{{n}} ไฟล์',
      greeting: 'สวัสดี {{name}} มี {{count}} ข้อความใหม่',
      rich: 'เปิด <0>{{repo}}</0>',
      icu: 'เชื่อมต่อกับ host'
    }
  })
  const paths = result.errors.filter((e) => e.rule === 'placeholders').map((e) => e.path).sort()
  assert.deepEqual(paths, ['files.count_one', 'files.count_other', 'files.greeting', 'files.icu', 'files.rich'])
  const greeting = result.errors.find((e) => e.path === 'files.greeting')
  assert.match(greeting.message, /missing \{\{count, number\}\}/)
  assert.match(greeting.message, /extra \{\{count\}\}/)
})

test('placeholders may be reordered and markup content may change', () => {
  const result = check({ files: { rich: '$t(common.retry) ใน <0>{{repo}}</0>' } })
  assert.deepEqual(result.errors, [])
})

test('placeholder tokens are a multiset', () => {
  assert.deepEqual(placeholders('{{a}} {{ a }} <1/> %s {x}'), ['%s', '<1/>', '{x}', '{{a}}', '{{a}}'])
})

test('adding a newline the English lacks fails; keeping one is fine', () => {
  const bad = check({ common: { save: 'บันทึก\nเดี๋ยวนี้' } })
  assert.deepEqual(rules(bad.errors), ['orca-policy common.save'])
  assert.match(bad.errors[0].message, /line break/)
  const ok = check({ files: { multiline: 'บรรทัดหนึ่ง\nบรรทัดสอง' } })
  assert.deepEqual(ok.errors, [])
})

test('length over max(64, 4x English) fails', () => {
  const atLimit = check({ common: { retry: 'ก'.repeat(64) } })
  assert.deepEqual(atLimit.errors, [])
  const over = check({ common: { retry: 'ก'.repeat(65) } })
  assert.deepEqual(rules(over.errors), ['orca-policy common.retry'])
})

test('control and bidi characters fail', () => {
  const result = check({ common: { save: 'บันทึก‮', retry: 'ลอง\u0007' } })
  assert.equal(result.errors.filter((e) => e.rule === 'orca-policy').length, 2)
})

test('protected copy cannot be translated', () => {
  const result = check({
    common: { cancel: 'ยกเลิก' },
    auto: { components: { settings: { PluginTrustDialog: { title: 'เชื่อถือ plugin นี้?' } } } }
  })
  assert.deepEqual(rules(result.errors).sort(), [
    'protected auto.components.settings.PluginTrustDialog.title',
    'protected common.cancel'
  ])
})

test('glossary: forbidden transliteration fails, missing required term fails', () => {
  const result = check({ worktree: { create: 'สร้างเวิร์กทรี' } })
  const glossaryErrors = result.errors.filter((e) => e.rule === 'glossary:worktree')
  assert.equal(glossaryErrors.length, 2)
  assert.ok(glossaryErrors.some((e) => /forbidden "เวิร์กทรี"/.test(e.message)))
})

test('glossary: delete and remove stay distinct (warning)', () => {
  const result = check({ worktree: { removeFolder: 'ลบโฟลเดอร์' } })
  assert.deepEqual(result.errors, [])
  assert.ok(result.warnings.some((w) => w.rule === 'glossary:remove' && /reserved/.test(w.message)))
})

test('style: polite particles and "..." fail; คุณ and Thai–Latin spacing warn', () => {
  const result = check({
    common: { save: 'บันทึกค่ะ', retry: 'ลองใหม่...' },
    worktree: { create: 'คุณสร้างworktree' }
  })
  assert.deepEqual(rules(result.errors).sort(), ['style:ellipsis common.retry', 'style:polite-particle common.save'])
  const warned = rules(result.warnings)
  assert.ok(warned.includes('style:second-person worktree.create'))
  assert.ok(warned.includes('style:thai-latin-spacing worktree.create'))
})

test('คุณภาพ / คุณสมบัติ are not second person', () => {
  const result = check({ common: { save: 'คุณสมบัติ' } })
  assert.ok(!result.warnings.some((w) => w.rule === 'style:second-person'))
})

test('plural pair: _one without _other (and vice versa) fails', () => {
  const onlyOne = check({ files: { count_one: '{{count}} ไฟล์' } })
  assert.deepEqual(rules(onlyOne.errors), ['plural-pair files.count_one'])
  const onlyOther = check({ files: { count_other: '{{count}} ไฟล์' } })
  assert.deepEqual(rules(onlyOther.errors), ['plural-pair files.count_other'])
})

test('unsafe keys and non-string values fail', () => {
  const result = check(JSON.parse('{"common":{"a.b":"x","__proto__":"y","list":["z"]}}'))
  const messages = result.errors.filter((e) => e.rule === 'structure').map((e) => e.message)
  assert.ok(messages.some((m) => /contains "\."/.test(m)))
  assert.ok(messages.some((m) => /reserved/.test(m)))
  assert.ok(messages.some((m) => /string or object/.test(m)))
})

test('delta: stale, removed, new and missing keys', () => {
  const enPrev = { a: 'Open', b: 'Close', gone: 'Old' }
  const enNow = { a: 'Open file', b: 'Close', c: 'New' }
  const pack = { a: 'เปิด', b: 'ปิด', gone: 'เก่า' }
  const delta = computeDelta({ enPrev, en: enNow, pack })
  assert.deepEqual(delta.stale.map((s) => s.key), ['a'])
  assert.deepEqual(delta.removed.map((r) => r.key), ['gone'])
  assert.deepEqual(delta.added.map((a) => a.key), ['c'])
  assert.deepEqual(delta.missing, ['c'])
  assert.deepEqual(delta.removedUpstream, ['gone'])
})

test('sync-en parses the translatable plugin chrome list', () => {
  const source = "const TRANSLATABLE_PLUGIN_CHROME = new Set([\n  // c\n  'a.b.c',\n  'd.e'\n])"
  assert.deepEqual(parseTranslatableChrome(source), ['a.b.c', 'd.e'])
})

test('required glossary forms accept /regex/ entries (split Thai verb นำ X ออก)', () => {
  const g = { terms: [{ id: 'remove', enRe: /\bremove\b/iu, unlessEnRe: null, required: ['นำออก', '/นำ.+ออก/'], forbidden: [], avoid: ['ลบ'], level: 'warn' }], style: [] }
  assert.deepEqual(glossaryFindings('Remove filter', 'นำตัวกรองออก', g), [])
  assert.equal(glossaryFindings('Remove filter', 'ลบตัวกรอง', g).length, 2)
})

test('latin-bot: Latin "bot" in Thai text fails, except placeholders, handles, URLs and allow-listed keys', () => {
  const enBots = {
    bots: { create: 'Create bot', mention: 'From {{bot}}', father: 'Message <code>@BotFather</code>', product: 'Orca Bots' },
    featureTips: { botsTeammate: { product: 'Orca Bots' } },
    settings: { search: { bots: 'bots' } }
  }
  const result = runCheck({
    en: enBots,
    pack: {
      bots: { create: 'สร้าง bot', mention: 'จาก {{bot}}', father: 'ส่งข้อความถึง <code>@BotFather</code>', product: 'Orca Bots' },
      featureTips: { botsTeammate: { product: 'Orca Bots' } },
      settings: { search: { bots: 'bots บอต' } }
    },
    glossary
  })
  assert.deepEqual(
    rules(result.errors).filter((r) => r.startsWith('style:latin-bot')),
    ['style:latin-bot bots.create', 'style:latin-bot bots.product']
  )
  const clean = runCheck({ en: enBots, pack: { bots: { create: 'สร้างบอต' } }, glossary })
  assert.deepEqual(rules(clean.errors).filter((r) => r.startsWith('style:latin-bot')), [])
})

test('thai-host: "โฮสต์" in Thai text fails, except search-keyword keys', () => {
  const key = '19e10a12bb'
  const enHosts = {
    host: { remote: 'Remote Host' },
    settings: { search: { selfHosted: 'self-hosted' } },
    auto: { components: { settings: { CommitMessageAiPane: { [key]: 'hosted review' } } } }
  }
  const keywords = {
    settings: { search: { selfHosted: 'self-hosted โฮสต์เอง' } },
    auto: { components: { settings: { CommitMessageAiPane: { [key]: 'hosted review review บนโฮสต์' } } } }
  }
  const thaiHost = (pack) =>
    rules(runCheck({ en: enHosts, pack, glossary }).errors).filter((r) => r.startsWith('style:thai-host'))
  assert.deepEqual(thaiHost({ host: { remote: 'โฮสต์ระยะไกล' }, ...keywords }), ['style:thai-host host.remote'])
  assert.deepEqual(thaiHost({ host: { remote: 'host ระยะไกล' }, ...keywords }), [])
})

test('host-order: "host SSH" fails when the English says "SSH host"; other uses of host pass', () => {
  const enHosts = {
    add: 'Add SSH Host',
    restart: 'Restart as WSL host',
    move: 'Move to {{distro}} host…',
    config: 'SSH config hosts',
    stopped: 'Connect the host. {{distro}} is stopped.'
  }
  const hostOrder = (pack) =>
    rules(runCheck({ en: enHosts, pack, glossary }).errors).filter((r) => r.startsWith('style:host-order'))
  assert.deepEqual(
    hostOrder({ add: 'เพิ่ม host SSH', restart: 'รีสตาร์ตเป็น host WSL', move: 'ย้ายไปที่ host {{distro}}…' }),
    ['style:host-order add', 'style:host-order restart', 'style:host-order move']
  )
  assert.deepEqual(
    hostOrder({
      add: 'เพิ่ม SSH host',
      restart: 'รีสตาร์ตเป็น WSL host',
      move: 'ย้ายไปที่ {{distro}} host…',
      config: 'host ใน SSH config',
      stopped: 'เชื่อมต่อ host {{distro}} หยุดทำงานอยู่'
    }),
    []
  )
})

test('edge-space: a lost leading or trailing space fails; a leading ", " may become a space', () => {
  assert.equal(lostEdgeSpace(' and ', ' และ '), null)
  assert.equal(lostEdgeSpace(' and ', 'และ'), 'leading and trailing')
  assert.equal(lostEdgeSpace('App: ', 'แอป:'), 'trailing')
  assert.equal(lostEdgeSpace(', and ', ' และ '), null)
  assert.equal(lostEdgeSpace(', and ', 'และ '), 'leading')
  assert.equal(lostEdgeSpace(', ', ', '), null)
  assert.equal(lostEdgeSpace(', ', ','), 'trailing')
  assert.equal(lostEdgeSpace('Save', 'บันทึก'), null)
  const result = runCheck({ en: { sep: ' · ', save: 'Save' }, pack: { sep: '·', save: 'บันทึก' }, glossary })
  assert.deepEqual(rules(result.errors), ['edge-space sep'])
})

test('old spellings, พาธ and คุกกี้ fail, except in search keywords', () => {
  const cases = {
    'old-sign-out': ['Sign out', 'ลงชื่อออก', 'ออกจากระบบ'],
    'old-sync': ['Sync first', 'ซิงค์ก่อน', 'ซิงก์ก่อน'],
    'old-snapshot': ['Snapshot', 'สแนปช็อต', 'snapshot'],
    'old-base-ref': ['Base branch', 'branch ฐาน', 'base branch'],
    'thai-path': ['Copy path', 'คัดลอกพาธ', 'คัดลอก path'],
    'thai-cookie': ['Import cookies', 'นำเข้าคุกกี้', 'นำเข้า cookie']
  }
  for (const [id, [english, bad, good]] of Object.entries(cases)) {
    const enFixture = { label: english, settings: { search: { kw: english } } }
    const errors = (label) =>
      rules(runCheck({ en: enFixture, pack: { label, settings: { search: { kw: bad } } }, glossary }).errors)
        .filter((r) => r.startsWith(`style:${id}`))
    assert.deepEqual(errors(bad), [`style:${id} label`])
    assert.deepEqual(errors(good), [])
  }
  const ref = runCheck({ en: { ref: 'Base ref' }, pack: { ref: 'ref ฐาน' }, glossary })
  assert.deepEqual(rules(ref.errors), ['style:old-base-ref ref'])
})

test('product-name: Cursor and Continue stay English only where they name a product', () => {
  const nest = (path, value) => path.split('.').reduceRight((inner, part) => ({ [part]: inner }), value)
  for (const path of glossary.productNameKeys) {
    const english = path.endsWith('9e2a9bb87b') ? 'Continue' : 'Cursor'
    const errors = (value) => rules(runCheck({ en: nest(path, english), pack: nest(path, value), glossary }).errors)
    assert.deepEqual(errors(english), [])
    assert.deepEqual(errors(english === 'Cursor' ? 'เคอร์เซอร์' : 'ดำเนินการต่อ'), [`product-name ${path}`])
  }
  const button = runCheck({ en: { go: 'Continue', caret: 'Cursor' }, pack: { go: 'ดำเนินการต่อ', caret: 'เคอร์เซอร์' }, glossary })
  assert.deepEqual(button.errors, [])
})

test('one wording per term: replaced wordings fail, except in search keywords', () => {
  const cases = {
    'thai-emulator': ['Mobile emulator', 'อีมูเลเตอร์มือถือ', 'mobile emulator'],
    'thai-client': ['Web client', 'เว็บไคลเอนต์', 'web client'],
    'thai-workflow': ['Workflows', 'เวิร์กโฟลว์', 'workflow'],
    'thai-cache': ['Cached usage', 'การใช้งานที่แคชไว้', 'การใช้งานที่ cache ไว้'],
    'old-file-explorer': ['File explorer', 'ตัวสำรวจไฟล์', 'แผงไฟล์'],
    'source-control-case': ['Show source control', 'แสดง source control', 'แสดง Source Control'],
    'wsl-distro-order': ['Add WSL distro', 'เพิ่ม distro ของ WSL', 'เพิ่ม WSL distro'],
    'ai-agent-order': ['Manage AI agents', 'จัดการ agent AI', 'จัดการ AI agent'],
    'old-enable': ['Disable Plugin', 'ปิดใช้งาน plugin', 'ปิดใช้ plugin'],
    'old-disconnect': ['Disconnect', 'ยกเลิกการเชื่อมต่อ', 'ตัดการเชื่อมต่อ'],
    'old-asleep': ['asleep', 'หลับอยู่', 'พักอยู่'],
    'old-floating': ['Floating workspace', 'workspace ลอย', 'workspace แบบลอย'],
    'old-task-sources': ['Task sources', 'แหล่งงาน', 'แหล่งที่มาของงาน'],
    'old-local-network': ['Local network', 'เครือข่ายท้องถิ่น', 'เครือข่ายภายใน'],
    'old-session-id': ['Copy session ID', 'คัดลอก ID เซสชัน', 'คัดลอก Session ID'],
    'old-recipe': ['Save recipe', 'บันทึกสูตร', 'บันทึก recipe'],
    'old-side-chat': ['Side chat', 'แชตข้างเคียง', 'แชตแยก'],
    'latin-steer': ['Steer', 'steer', 'ส่งระหว่างทำงาน'],
    'old-unlink': ['Unlink', 'ยกเลิกการลิงก์', 'ยกเลิกลิงก์'],
    'old-inline-diff': ['Inline diffs', 'diff แบบในบรรทัด', 'diff แบบคอลัมน์เดียว'],
    'old-modifier': ['Press a modifier', 'กดปุ่มปรับ', 'กดปุ่ม modifier']
  }
  for (const [id, [english, bad, good]] of Object.entries(cases)) {
    const enFixture = { label: english, settings: { search: { kw: english } } }
    const errors = (label) =>
      rules(runCheck({ en: enFixture, pack: { label, settings: { search: { kw: bad } } }, glossary }).errors)
    assert.deepEqual(errors(bad), [`style:${id} label`])
    assert.deepEqual(errors(good), [])
  }
})

test('one wording per term: the same words in another sense pass', () => {
  const enFixture = {
    active: 'Activate',
    abort: 'Cancel connecting',
    host: 'The distro WSL host is stopped.',
    ai: 'Pick an agent in Source Control AI.'
  }
  const pack = {
    active: 'เปิดใช้งาน',
    abort: 'ยกเลิกการเชื่อมต่อ',
    host: 'distro WSL host หยุดทำงานอยู่',
    ai: 'เลือก agent AI ของ Source Control'
  }
  assert.deepEqual(runCheck({ en: enFixture, pack, glossary }).errors, [])
})

test('hosted review: PR หรือ MR passes without the word review; Latin and other wordings fail', () => {
  const check = (translation) => {
    const result = runCheck({ en: { label: 'Open hosted review' }, pack: { label: translation }, glossary })
    return { errors: rules(result.errors), warnings: rules(result.warnings).filter((r) => r.startsWith('glossary:')) }
  }
  assert.deepEqual(check('เปิด PR หรือ MR'), { errors: [], warnings: [] })
  assert.deepEqual(check('เปิด hosted review').errors, ['style:old-hosted-review label'])
  assert.deepEqual(check('เปิด review').errors, ['glossary:hosted-review label'])
  const plain = runCheck({ en: { label: 'Open review' }, pack: { label: 'เปิด PR หรือ MR' }, glossary })
  assert.ok(rules(plain.warnings).includes('glossary:review label'))
})

test('recipe, inline and modifier rules leave other senses alone; ชม. may end with its period', () => {
  const enFixture = { formula: 'Formula', review: 'Inline review', tune: 'Adjust button', hours: 'h', done: 'Done' }
  const pack = { formula: 'สูตร', review: 'review ในบรรทัด', tune: 'ปุ่มปรับ', hours: 'ชม.', done: 'เสร็จ.' }
  const result = runCheck({ en: enFixture, pack, glossary })
  assert.deepEqual(result.errors, [])
  assert.deepEqual(rules(result.warnings).filter((r) => r.startsWith('style:')), ['style:thai-final-period done'])
})
