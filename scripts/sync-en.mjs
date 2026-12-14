#!/usr/bin/env node
// Fetches Orca's English catalog and the protected-copy policy inputs at one commit.
// Usage: node scripts/sync-en.mjs [--ref <sha|tag|branch>]   (default: main)
// Keeps the previous snapshot as source/en.prev.json for `npm run delta`.
import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { PATHS, flatten, protectedPathPredicate, translatablePaths } from './lib/catalog.mjs'
import { isMain } from './lib/cli.mjs'

export const UPSTREAM = 'stablyai/orca'
export const EN_PATH = 'src/renderer/src/i18n/locales/en.json'
const PROTECTED_PATH = 'src/shared/plugins/languages/protected-copy-keys.json'
const CHROME_PATH = 'src/shared/plugins/languages/plugin-translatable-chrome.ts'

function hasGh() {
  try {
    execFileSync('gh', ['--version'], { stdio: 'ignore' })
    return true
  } catch {
    return false
  }
}

async function githubApi(path, raw = false) {
  if (hasGh()) {
    const args = ['api', path]
    if (raw) args.push('-H', 'Accept: application/vnd.github.raw')
    return execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
  }
  const headers = { Accept: raw ? 'application/vnd.github.raw' : 'application/vnd.github+json' }
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  const response = await fetch(`https://api.github.com/${path}`, { headers })
  if (!response.ok) throw new Error(`GitHub API ${path} failed: ${response.status}`)
  return response.text()
}

export async function resolveRef(ref) {
  const commit = JSON.parse(await githubApi(`repos/${UPSTREAM}/commits/${encodeURIComponent(ref)}`))
  return { sha: commit.sha, date: commit.commit.committer.date }
}

async function fetchFile(path, sha) {
  return githubApi(`repos/${UPSTREAM}/contents/${path}?ref=${sha}`, true)
}

/** Exact paths from the TRANSLATABLE_PLUGIN_CHROME set literal. */
export function parseTranslatableChrome(source) {
  const body = source.match(/TRANSLATABLE_PLUGIN_CHROME\s*=\s*new Set\(\[([\s\S]*?)\]\)/)
  if (!body) throw new Error('could not find TRANSLATABLE_PLUGIN_CHROME in upstream source')
  return [...body[1].matchAll(/'([^']+)'/g)].map((m) => m[1])
}

function writeJson(path, value) {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, `${JSON.stringify(value, null, 2)}\n`)
}

async function main() {
  const refIndex = process.argv.indexOf('--ref')
  const ref = refIndex === -1 ? 'main' : process.argv[refIndex + 1]
  if (!ref) throw new Error('--ref needs a value')

  const { sha, date } = await resolveRef(ref)
  console.log(`Orca ${ref} -> ${sha} (${date})`)
  const [enRaw, protectedRaw, chromeRaw] = await Promise.all([
    fetchFile(EN_PATH, sha),
    fetchFile(PROTECTED_PATH, sha),
    fetchFile(CHROME_PATH, sha)
  ])
  const en = JSON.parse(enRaw)
  const protectedCopy = JSON.parse(protectedRaw)
  const chrome = parseTranslatableChrome(chromeRaw)

  if (existsSync(PATHS.en)) {
    copyFileSync(PATHS.en, PATHS.enPrev)
    if (existsSync(PATHS.enMeta)) copyFileSync(PATHS.enMeta, join(dirname(PATHS.enMeta), 'en.prev.meta.json'))
    console.log('Kept previous snapshot as source/en.prev.json')
  }
  mkdirSync(dirname(PATHS.en), { recursive: true })
  // Upstream bytes as-is, so diffs against Orca stay meaningful.
  writeFileSync(PATHS.en, enRaw)
  writeJson(PATHS.protectedCopy, protectedCopy)
  writeJson(PATHS.chrome, chrome)

  const enFlat = flatten(en)
  const translatable = translatablePaths(enFlat, protectedPathPredicate(protectedCopy, chrome))
  const meta = {
    repository: `github.com/${UPSTREAM}`,
    path: EN_PATH,
    ref,
    commit: sha,
    commitDate: date,
    fetchedAt: new Date().toISOString(),
    entries: enFlat.size,
    translatableEntries: translatable.size,
    bytes: Buffer.byteLength(enRaw)
  }
  writeJson(PATHS.enMeta, meta)
  console.log(`en.json: ${meta.entries} strings, ${meta.translatableEntries} translatable`)
}

if (isMain(import.meta.url)) {
  main().catch((error) => {
    console.error(error.message)
    process.exit(1)
  })
}
