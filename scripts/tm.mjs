#!/usr/bin/env node
// Translation-memory batch helper for translators.
//
//   node scripts/tm.mjs export --prefix menu,sidebar [--limit 300] [--ambiguous]
//     Writes work/batch.json and prints one line per unique untranslated English string:
//       <id>\t<English>            (newlines shown as \n)
//     With --ambiguous, prints key-level lines for action/state words instead:
//       <key>\t<English>\t<usage files>
//   node scripts/tm.mjs apply [work/batch.th.txt] [work/keys.th.txt]
//     batch.th.txt: <id>\t<Thai>   -> applied to every untranslated key with that English text
//     --force: also overwrite keys already translated with that English text (for corrections)
//     keys.th.txt:  <key>\t<Thai>  -> applied to that key only (and its plural sibling)
//     Entries whose placeholders differ from English are skipped and reported.
//   node scripts/tm.mjs stats
//
// Plural keys: Thai has only `other`, so `x_one` always gets the text of `x_other`.
// Action/state words (Open, Draft, Merged…) are never spread by English text; give them per key.
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  PATHS,
  ROOT,
  coverage,
  flatten,
  isCatalogObject,
  placeholderDiff,
  placeholders,
  protectedPathPredicate,
  readJson,
  translatablePaths
} from './lib/catalog.mjs'
import { isMain } from './lib/cli.mjs'
import { AMBIGUOUS_WORDS } from './shared-keys.mjs'

const WORK = join(ROOT, 'work')
const AMBIGUOUS = new Set(AMBIGUOUS_WORDS.map((w) => w.toLowerCase()))

export function isAmbiguous(english) {
  return AMBIGUOUS.has(english.trim().replace(/[.…!:]+$/, '').toLowerCase())
}

const escape = (s) => s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/\t/g, '\\t')
const unescape = (s) => s.replace(/\\(\\|n|t)/g, (_, c) => (c === 'n' ? '\n' : c === 't' ? '\t' : '\\'))

function load() {
  const en = readJson(PATHS.en)
  const enFlat = flatten(en)
  const isProtected = protectedPathPredicate(readJson(PATHS.protectedCopy), readJson(PATHS.chrome))
  const translatable = translatablePaths(enFlat, isProtected)
  const pack = existsSync(PATHS.pack) ? readJson(PATHS.pack) : {}
  return { en, enFlat, isProtected, translatable, packFlat: flatten(pack) }
}

/** English text a key is translated from: `x_one` uses `x_other`. */
function sourceText(key, enFlat) {
  if (key.endsWith('_one')) {
    const other = enFlat.get(`${key.slice(0, -4)}_other`)
    if (other !== undefined) return other
  }
  return enFlat.get(key)
}

function pluralSibling(key, enFlat) {
  const m = key.match(/_(one|other)$/)
  if (!m) return null
  const sib = `${key.slice(0, -m[0].length)}_${m[1] === 'one' ? 'other' : 'one'}`
  return enFlat.has(sib) ? sib : null
}

/** Rebuilds the pack in English catalog order from a flat map. */
export function buildPack(en, flat) {
  const walk = (node, prefix) => {
    const out = {}
    for (const [k, v] of Object.entries(node)) {
      const path = prefix ? `${prefix}.${k}` : k
      if (typeof v === 'string') {
        if (flat.has(path)) out[k] = flat.get(path)
      } else if (isCatalogObject(v)) {
        const child = walk(v, path)
        if (Object.keys(child).length > 0) out[k] = child
      }
    }
    return out
  }
  return walk(en, '')
}

function savePack(en, flat) {
  writeFileSync(PATHS.pack, `${JSON.stringify(buildPack(en, flat), null, 2)}\n`)
}

function cmdExport(args) {
  const { enFlat, translatable, packFlat } = load()
  const prefixes = String(args.prefix ?? '').split(',').filter(Boolean)
  const limit = Number(args.limit ?? 400)
  const keys = [...translatable].filter((k) => !packFlat.get(k) && (prefixes.length === 0 || prefixes.some((p) => k.startsWith(p))))
  // Order by prefix priority, then catalog order.
  const rank = (k) => {
    const i = prefixes.findIndex((p) => k.startsWith(p))
    return i === -1 ? prefixes.length : i
  }
  keys.sort((a, b) => rank(a) - rank(b))
  mkdirSync(WORK, { recursive: true })
  if (args.ambiguous) {
    const sharedFile = join(PATHS.reports, 'shared-keys.json')
    const shared = existsSync(sharedFile) ? readJson(sharedFile) : null
    const usage = new Map()
    for (const e of [...(shared?.ambiguousWords ?? []), ...(shared?.sharedKeys ?? [])]) usage.set(e.key, e.usages)
    const items = keys.filter((k) => isAmbiguous(sourceText(k, enFlat)) && !k.endsWith('_one')).slice(0, limit)
    for (const k of items) {
      const base = k.replace(/_(one|other)$/, '')
      const u = (usage.get(base) ?? []).map((x) => x.replace(/^src\/renderer\/src\//, '')).join(' ')
      console.log(`${k}\t${escape(sourceText(k, enFlat))}\t${u}`)
    }
    return
  }
  const batch = []
  const byText = new Map()
  for (const k of keys) {
    const text = sourceText(k, enFlat)
    if (isAmbiguous(text)) continue
    if (!byText.has(text)) {
      if (batch.length >= limit) continue
      const item = { id: batch.length + 1, en: text, keys: [] }
      byText.set(text, item)
      batch.push(item)
    }
    byText.get(text).keys.push(k)
  }
  // Why: ids restart at 1 on every export, so an old batch.th.txt would land on the wrong strings.
  for (const name of ['batch.th.txt', 'keys.th.txt']) {
    const old = join(WORK, name)
    if (existsSync(old)) renameSync(old, join(WORK, name.replace('.txt', '.prev.txt')))
  }
  writeFileSync(join(WORK, 'batch.json'), JSON.stringify(batch, null, 1))
  for (const item of batch) console.log(`${item.id}\t${escape(item.en)}`)
  console.error(`${batch.length} unique strings, ${batch.reduce((n, i) => n + i.keys.length, 0)} keys`)
}

function readPairs(file) {
  if (!existsSync(file)) return []
  return readFileSync(file, 'utf8')
    .split(/\r?\n/)
    .filter((l) => l.trim() && !l.startsWith('#'))
    .map((l) => {
      // `<id>\t<text>` or `<id>|<text>`: ids and keys never contain a tab or `|`.
      const t = l.indexOf('\t')
      const p = l.indexOf('|')
      const tab = t === -1 ? p : p === -1 ? t : Math.min(t, p)
      if (tab === -1) throw new Error(`no tab or | in line: ${l}`)
      return [l.slice(0, tab).trim(), unescape(l.slice(tab + 1).trim())]
    })
}

function cmdApply(files, { force = false } = {}) {
  const { en, enFlat, translatable, packFlat } = load()
  const batchFile = files[0] ?? join(WORK, 'batch.th.txt')
  const keysFile = files[1] ?? join(WORK, 'keys.th.txt')
  const batchJson = join(WORK, 'batch.json')
  const batch = existsSync(batchJson) ? readJson(batchJson) : []
  const byId = new Map(batch.map((b) => [String(b.id), b]))
  const memory = new Map()
  const skipped = []
  for (const [id, th] of readPairs(batchFile)) {
    const item = byId.get(id)
    if (!item) {
      skipped.push(`batch id ${id}: unknown id`)
      continue
    }
    const { missing, extra } = placeholderDiff(item.en, th)
    if (missing.length || extra.length) {
      skipped.push(`batch id ${id}: placeholders differ (missing ${missing.join(' ')} extra ${extra.join(' ')})`)
      continue
    }
    memory.set(item.en, th)
  }
  let applied = 0
  const set = (key, value) => {
    // A `_one` English text like "1 agent" has no {{count}} (or {{value0}}): write the number instead.
    let th = value
    if (/_one$/.test(key)) {
      const enPh = placeholders(enFlat.get(key))
      for (const ph of placeholders(value)) if (!enPh.includes(ph)) th = th.replaceAll(ph, '1')
    }
    if (!packFlat.get(key)) applied += 1
    packFlat.set(key, th)
  }
  for (const key of translatable) {
    // --force re-applies batch lines over keys already translated with the same English (corrections).
    if (packFlat.get(key) && !force) continue
    const text = sourceText(key, enFlat)
    if (isAmbiguous(text)) continue
    if (memory.has(text)) set(key, memory.get(text))
  }
  for (const [key, th] of readPairs(keysFile)) {
    if (!translatable.has(key)) {
      skipped.push(`key ${key}: not a translatable English key`)
      continue
    }
    const { missing, extra } = placeholderDiff(sourceText(key, enFlat), th)
    if (missing.length || extra.length) {
      skipped.push(`key ${key}: placeholders differ (missing ${missing.join(' ')} extra ${extra.join(' ')})`)
      continue
    }
    set(key, th)
    const sib = pluralSibling(key, enFlat)
    if (sib && translatable.has(sib)) set(sib, th)
  }
  savePack(en, packFlat)
  for (const s of skipped) console.log(`skipped ${s}`)
  console.log(`applied ${applied} keys`)
  cmdStats()
}

function cmdStats() {
  const { isProtected, translatable } = load()
  const packFlat = flatten(readJson(PATHS.pack))
  const c = coverage(packFlat, translatable, isProtected)
  console.log(`coverage ${c.percent}% (${c.translated}/${c.total}, ${c.exact.toFixed(2)}%)`)
}

function parseArgs(argv) {
  const args = { _: [] }
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i].startsWith('--')) {
      const name = argv[i].slice(2)
      const next = argv[i + 1]
      if (next === undefined || next.startsWith('--')) args[name] = true
      else {
        args[name] = next
        i += 1
      }
    } else args._.push(argv[i])
  }
  return args
}

if (isMain(import.meta.url)) {
  const [cmd, ...rest] = process.argv.slice(2)
  const args = parseArgs(rest)
  if (cmd === 'export') cmdExport(args)
  else if (cmd === 'apply') cmdApply(args._, { force: Boolean(args.force) })
  else if (cmd === 'stats') cmdStats()
  else {
    console.error('usage: tm.mjs export|apply|stats')
    process.exit(2)
  }
}
