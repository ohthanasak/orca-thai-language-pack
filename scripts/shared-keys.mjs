#!/usr/bin/env node
// Button-vs-status helper. A language pack cannot split a key, so a key shown in two places
// (or an English word that is both an action and a state, like "Open") needs wording that fits all.
// Usage: node scripts/shared-keys.mjs [--src <existing orca checkout>]
// Without --src it makes a shallow sparse checkout of stablyai/orca (the commit in
// source/en.meta.json) in the OS temp folder, outside this repo, and deletes it afterwards.
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync, mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, relative, sep } from 'node:path'
import { PATHS, PLURAL_SUFFIX_RE, flatten, readJson } from './lib/catalog.mjs'
import { isMain } from './lib/cli.mjs'

/** English UI words that read as both an action (button) and a state (badge/status). */
export const AMBIGUOUS_WORDS = [
  'Open', 'Opened', 'Close', 'Closed', 'Draft', 'Merge', 'Merged', 'Run', 'Running', 'Archive',
  'Archived', 'Pending', 'Done', 'Connect', 'Connected', 'Disconnect', 'Disconnected', 'Active',
  'Activate', 'Inactive', 'Stop', 'Stopped', 'Fail', 'Failed', 'Pause', 'Paused', 'Resume',
  'Enable', 'Enabled', 'Disable', 'Disabled', 'Pin', 'Pinned', 'Unpin', 'Lock', 'Locked',
  'Unlock', 'Ready', 'Review', 'Approve', 'Approved', 'Block', 'Blocked', 'Queue', 'Queued',
  'Sync', 'Synced', 'Update', 'Updated', 'Install', 'Installed', 'Publish', 'Published',
  'Complete', 'Completed', 'Cancel', 'Cancelled', 'Canceled', 'Hide', 'Hidden', 'Show',
  'Mute', 'Muted', 'Star', 'Starred', 'Follow', 'Watching', 'Live', 'Idle', 'Busy', 'Error',
  'Success', 'Skip', 'Skipped', 'Reject', 'Rejected', 'Resolve', 'Resolved', 'Save', 'Saved',
  'Read', 'Unread', 'Waiting', 'Offline', 'Online', 'New', 'Default'
]

const SOURCE_EXT = /\.(?:ts|tsx|js|jsx|mjs|cjs)$/
const SKIP_FILE = /\.(?:test|spec|stories)\.[cm]?[jt]sx?$|\.d\.ts$/
const SKIP_DIR = new Set(['node_modules', 'locales', '__tests__', '__fixtures__', 'fixtures'])
const LITERAL_RE = /(['"`])([A-Za-z][\w-]*(?:\.[\w-]+)+)\1/g

function shallowCheckout(commit) {
  const dir = mkdtempSync(join(tmpdir(), 'orca-src-'))
  const git = (...args) => execFileSync('git', ['-c', 'core.longpaths=true', ...args], { cwd: dir, stdio: ['ignore', 'ignore', 'pipe'] })
  git('init', '-q')
  git('remote', 'add', 'origin', 'https://github.com/stablyai/orca.git')
  git('sparse-checkout', 'set', '--no-cone', '/src/')
  git('fetch', '-q', '--depth', '1', '--filter=blob:none', 'origin', commit)
  git('checkout', '-q', 'FETCH_HEAD')
  return dir
}

function* sourceFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) {
      if (!SKIP_DIR.has(entry.name) && !entry.name.startsWith('.')) yield* sourceFiles(path)
    } else if (SOURCE_EXT.test(entry.name) && !SKIP_FILE.test(entry.name)) {
      yield path
    }
  }
}

/**
 * Every source location (file:line) that names each catalog key as a string literal.
 * Plural keys are found through their base (`x` for `x_one`/`x_other`). Keys built at runtime
 * (template strings, concatenation) are not found.
 */
export function findUsages(root, enFlat) {
  const bases = new Map()
  for (const key of enFlat.keys()) {
    const base = key.replace(PLURAL_SUFFIX_RE, '')
    if (!bases.has(base)) bases.set(base, [])
    bases.get(base).push(key)
  }
  const usages = new Map()
  for (const file of sourceFiles(join(root, 'src'))) {
    const rel = relative(root, file).split(sep).join('/')
    const lines = readFileSync(file, 'utf8').split('\n')
    lines.forEach((line, index) => {
      for (const match of line.matchAll(LITERAL_RE)) {
        const base = match[2]
        if (!bases.has(base)) continue
        if (!usages.has(base)) usages.set(base, new Set())
        usages.get(base).add(`${rel}:${index + 1}`)
      }
    })
  }
  return { bases, usages }
}

function stripTrailing(value) {
  return value.trim().replace(/[.…!:]+$/, '')
}

export function buildReport(enFlat, { bases, usages }) {
  const words = new Set(AMBIGUOUS_WORDS.map((w) => w.toLowerCase()))
  const entry = (base) => ({
    key: base,
    keys: bases.get(base),
    en: enFlat.get(base) ?? enFlat.get(`${base}_other`) ?? enFlat.get(bases.get(base)[0]),
    usages: [...(usages.get(base) ?? [])].sort()
  })
  const shared = [...usages.keys()]
    .filter((base) => usages.get(base).size > 1)
    .sort()
    .map(entry)
  const ambiguous = [...bases.keys()]
    .filter((base) => words.has(stripTrailing(enFlat.get(base) ?? '').toLowerCase()))
    .sort((a, b) => stripTrailing(enFlat.get(a)).localeCompare(stripTrailing(enFlat.get(b))) || a.localeCompare(b))
    .map(entry)
  return { shared, ambiguous }
}

const cell = (value) => String(value).replace(/\|/g, '\\|').replace(/\n/g, '\\n')

function renderMarkdown(report, meta) {
  const ambiguousShared = report.ambiguous.filter((e) => e.usages.length > 1)
  const lines = [
    '# Shared keys (button vs status)',
    '',
    `Generated by \`npm run shared-keys\` from stablyai/orca \`${meta.commit}\`.`,
    'A language pack cannot split a key. When one key is shown in more than one place, or its English word is both an action and a state, choose Thai wording that fits every usage (see GLOSSARY.md → Button vs status) and, if no wording fits, log it in `reports/upstream-key-splits.md`.',
    '',
    'Usages are string literals naming the key (plural keys by their base). Keys built at runtime are not found, so a key with no usages here may still be used.',
    '',
    `- Keys referenced from more than one source location: **${report.shared.length}**`,
    `- Keys whose English is a short action/state word: **${report.ambiguous.length}** (${ambiguousShared.length} of them also used in more than one place)`,
    '',
    '## 1. Action/state words',
    '',
    'Highest risk: one English word, two possible Thai meanings (เปิด / เปิดอยู่).',
    '',
    '| English | key | usages |',
    '|---|---|---|'
  ]
  for (const e of report.ambiguous) {
    lines.push(`| ${cell(e.en)} | \`${e.key}\` | ${e.usages.length === 0 ? '_none found_' : e.usages.map((u) => `\`${u}\``).join('<br>')} |`)
  }
  lines.push('', '## 2. Keys referenced from more than one source location', '', '| key | English | usages |', '|---|---|---|')
  for (const e of report.shared) {
    lines.push(`| \`${e.key}\` | ${cell(e.en)} | ${e.usages.map((u) => `\`${u}\``).join('<br>')} |`)
  }
  lines.push('')
  return lines.join('\n')
}

function main() {
  const srcIndex = process.argv.indexOf('--src')
  const given = srcIndex === -1 ? null : process.argv[srcIndex + 1]
  const meta = readJson(PATHS.enMeta)
  const enFlat = flatten(readJson(PATHS.en))
  let root = given
  try {
    if (!root) {
      console.log(`Shallow checkout of stablyai/orca ${meta.commit.slice(0, 12)} into the temp folder…`)
      root = shallowCheckout(meta.commit)
    }
    const report = buildReport(enFlat, findUsages(root, enFlat))
    mkdirSync(PATHS.reports, { recursive: true })
    writeFileSync(join(PATHS.reports, 'shared-keys.md'), renderMarkdown(report, meta))
    writeFileSync(
      join(PATHS.reports, 'shared-keys.json'),
      `${JSON.stringify({ commit: meta.commit, sharedKeys: report.shared, ambiguousWords: report.ambiguous }, null, 1)}\n`
    )
    console.log(`shared keys: ${report.shared.length}; action/state words: ${report.ambiguous.length}`)
    console.log('wrote reports/shared-keys.md and reports/shared-keys.json')
  } finally {
    if (root && !given) {
      rmSync(root, { recursive: true, force: true, maxRetries: 5 })
      console.log('deleted the temporary checkout')
    }
  }
}

if (isMain(import.meta.url)) main()
