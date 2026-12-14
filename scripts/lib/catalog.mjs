// Catalog helpers shared by check, delta and sync-en.
// The policy functions mirror Orca's own validator (stablyai/orca):
//   src/shared/plugins/artifacts/plugin-language-pack-artifact.ts
//   src/shared/plugins/languages/plugin-translation-string-policy.ts
//   src/shared/plugins/languages/plugin-protected-copy.ts
//   src/shared/plugins/languages/plugin-language-pack-coverage.ts
// Keep them in step when Orca changes those files.
import { readFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
export const LOCALE = 'th'

export const MAX_ENTRIES = 50_000
export const MAX_DEPTH = 16
export const MAX_CHARACTERS = 8192
export const LENGTH_FLOOR = 64
export const LENGTH_MULTIPLIER = 4
export const MIN_COVERAGE = 80

const DANGEROUS_KEYS = new Set(['__proto__', 'prototype', 'constructor'])
const PROTECTED_ROOT = 'auto.components.settings.'
const PROTECTED_MODULE = /^plugin/i
export const PLURAL_SUFFIX_RE = /_(?:zero|one|two|few|many|other)$/
const BIDI_CONTROL_RE = /\p{Bidi_Control}/u

export function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'))
}

export function readJsonIfExists(path) {
  return existsSync(path) ? readJson(path) : null
}

export function isCatalogObject(value) {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value) &&
    Object.getPrototypeOf(value) === Object.prototype
  )
}

/** Map of dotted path -> string for every string leaf. */
export function flatten(catalog, prefix = '', into = new Map()) {
  for (const [key, value] of Object.entries(catalog)) {
    const path = prefix ? `${prefix}.${key}` : key
    if (typeof value === 'string') {
      into.set(path, value)
    } else if (isCatalogObject(value)) {
      flatten(value, path, into)
    }
  }
  return into
}

/** Loads the protected-copy snapshot and translatable-chrome list into one predicate. */
export function protectedPathPredicate({ keys = [], prefixes = [] }, chrome = []) {
  const keySet = new Set(keys)
  const chromeSet = new Set(chrome)
  const isProtectedCopy = (path) => {
    if (prefixes.some((prefix) => path.startsWith(prefix))) return true
    let candidate = path
    while (candidate) {
      if (
        keySet.has(candidate) ||
        (candidate.includes('_') && keySet.has(candidate.replace(PLURAL_SUFFIX_RE, '')))
      ) {
        return true
      }
      const parent = candidate.lastIndexOf('.')
      candidate = parent === -1 ? '' : candidate.slice(0, parent)
    }
    return false
  }
  return (path) => {
    if (isProtectedCopy(path)) return true
    if (!path.startsWith(PROTECTED_ROOT)) return false
    if (chromeSet.has(path)) return false
    return PROTECTED_MODULE.test(path.slice(PROTECTED_ROOT.length))
  }
}

/** Same lookup as Orca: plural forms English lacks map to its `_other` form. */
export function englishLookup(enFlat) {
  return (path) => {
    const exact = enFlat.get(path)
    if (exact !== undefined) return exact
    const base = path.replace(PLURAL_SUFFIX_RE, '')
    return base === path ? undefined : (enFlat.get(`${base}_other`) ?? enFlat.get(base))
  }
}

function hasForbiddenCharacter(value) {
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index)
    if (
      (code <= 0x1f && code !== 0x0a) ||
      (code >= 0x7f && code <= 0x9f) ||
      code === 0x2028 ||
      code === 0x2029 ||
      code === 0xfeff
    ) {
      return true
    }
  }
  return BIDI_CONTROL_RE.test(value)
}

/** Orca's string policy: returns a problem message or null. */
export function stringPolicyProblem(path, value, lookup) {
  if (hasForbiddenCharacter(value)) {
    return 'contains a control, BOM, line/paragraph separator or bidi formatting character'
  }
  const source = lookup?.(path)
  if (lookup && value.includes('\n') && !source?.includes('\n')) {
    return 'adds a line break the English text does not have'
  }
  const limit =
    source === undefined
      ? MAX_CHARACTERS
      : Math.min(MAX_CHARACTERS, Math.max(LENGTH_FLOOR, LENGTH_MULTIPLIER * source.length))
  if (value.length > limit) {
    return `is ${value.length} characters; limit is ${limit} (max(${LENGTH_FLOOR}, ${LENGTH_MULTIPLIER}x English))`
  }
  return null
}

export function keyProblem(key) {
  if (key.length === 0) return 'key is empty'
  if (key.length > 128) return 'key is longer than 128 characters'
  if (DANGEROUS_KEYS.has(key)) return `key "${key}" is reserved`
  if (key.includes('.')) return 'key contains "."'
  for (let index = 0; index < key.length; index += 1) {
    if (key.charCodeAt(index) <= 31) return 'key contains a control character'
  }
  return null
}

/** Structural walk: key safety, depth, entry count, value types. */
export function structureProblems(catalog) {
  const problems = []
  if (!isCatalogObject(catalog)) return [{ path: '(root)', message: 'root must be an object' }]
  let entries = 0
  const stack = [{ node: catalog, path: '', depth: 0 }]
  while (stack.length > 0) {
    const { node, path, depth } = stack.pop()
    if (depth > MAX_DEPTH) {
      problems.push({ path: path || '(root)', message: `nesting exceeds depth ${MAX_DEPTH}` })
      continue
    }
    for (const [key, value] of Object.entries(node)) {
      entries += 1
      const child = path ? `${path}.${key}` : key
      const bad = keyProblem(key)
      if (bad) problems.push({ path: child, message: bad })
      if (typeof value === 'string') continue
      if (!isCatalogObject(value)) {
        problems.push({ path: child, message: 'value must be a string or object' })
        continue
      }
      stack.push({ node: value, path: child, depth: depth + 1 })
    }
  }
  if (entries > MAX_ENTRIES) {
    problems.push({ path: '(root)', message: `catalog has ${entries} entries; max ${MAX_ENTRIES}` })
  }
  return problems
}

/** English paths a pack may translate: non-empty and not protected (Orca's coverage denominator). */
export function translatablePaths(enFlat, isProtected) {
  const paths = new Set()
  for (const [path, value] of enFlat) {
    if (value.length > 0 && !isProtected(path)) paths.add(path)
  }
  return paths
}

/** Orca's coverage formula, plus the unrounded ratio for reports. */
export function coverage(packFlat, english, isProtected) {
  let translated = 0
  for (const [path, value] of packFlat) {
    if (value.length > 0 && !isProtected(path) && english.has(path)) translated += 1
  }
  const exact = english.size === 0 ? 0 : (translated / english.size) * 100
  return { translated, total: english.size, percent: Math.floor(exact), exact }
}

// Placeholder tokens a translation must keep, each matched as a whole token.
const PLACEHOLDER_PATTERNS = [
  // i18next interpolation, incl. formats and unescaped: {{x}}, {{x, number}}, {{- x}}
  { re: /\{\{\s*(-?\s*[^{}]*?)\s*\}\}/g, norm: (m) => `{{${m[1].replace(/\s+/g, ' ')}}}` },
  // i18next nesting: $t(key) / $t(key, {...})
  { re: /\$t\([^()]*\)/g, norm: (m) => m[0].replace(/\s+/g, '') },
  // Trans component and HTML-ish markup: <0>, </0>, <1/>, <strong>, </code>
  { re: /<\/?[A-Za-z0-9][A-Za-z0-9_-]*\s*\/?>/g, norm: (m) => m[0].replace(/\s+/g, '') },
  // printf-style
  { re: /%(?:\d+\$)?[sd]/g, norm: (m) => m[0] },
  // ICU single-brace argument (not part of {{ }})
  { re: /(?<!\{)\{\s*[A-Za-z_][\w]*\s*(?:,[^{}]*)?\}(?!\})/g, norm: (m) => m[0].replace(/\s+/g, '') }
]

/** Sorted multiset of placeholder tokens in a string. */
export function placeholders(value) {
  const tokens = []
  for (const { re, norm } of PLACEHOLDER_PATTERNS) {
    for (const match of value.matchAll(re)) tokens.push(norm(match))
  }
  return tokens.sort()
}

/** The string with every placeholder token replaced by a space (for glossary matching). */
export function stripPlaceholders(value) {
  let result = value
  for (const { re } of PLACEHOLDER_PATTERNS) result = result.replace(re, ' ')
  return result
}

/** Tokens missing from / extra in the translation, as multisets. */
export function placeholderDiff(english, translation) {
  const counts = new Map()
  for (const token of placeholders(english)) counts.set(token, (counts.get(token) ?? 0) + 1)
  for (const token of placeholders(translation)) counts.set(token, (counts.get(token) ?? 0) - 1)
  const missing = []
  const extra = []
  for (const [token, count] of counts) {
    for (let i = 0; i < count; i += 1) missing.push(token)
    for (let i = 0; i < -count; i += 1) extra.push(token)
  }
  return { missing, extra }
}

/** Default file locations, relative to the repo root. */
export const PATHS = {
  en: join(ROOT, 'source', 'en.json'),
  enPrev: join(ROOT, 'source', 'en.prev.json'),
  enMeta: join(ROOT, 'source', 'en.meta.json'),
  protectedCopy: join(ROOT, 'source', 'protected-copy-keys.json'),
  chrome: join(ROOT, 'source', 'translatable-chrome.json'),
  pack: join(ROOT, 'locales', `${LOCALE}.json`),
  terms: join(ROOT, 'glossary', 'terms.json'),
  reports: join(ROOT, 'reports')
}
