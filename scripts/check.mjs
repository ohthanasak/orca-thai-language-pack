#!/usr/bin/env node
// Strict author-time check of locales/th.json against the English snapshot.
// Usage: node scripts/check.mjs [--no-orca] [--json]
// Exit 1 on any error; warnings (incl. coverage under 80%) do not fail the run.
import { spawnSync } from 'node:child_process'
import {
  MIN_COVERAGE,
  PATHS,
  PLURAL_SUFFIX_RE,
  ROOT,
  coverage,
  englishLookup,
  flatten,
  placeholderDiff,
  protectedPathPredicate,
  readJson,
  readJsonIfExists,
  stringPolicyProblem,
  stripPlaceholders,
  structureProblems,
  translatablePaths
} from './lib/catalog.mjs'
import { isMain } from './lib/cli.mjs'

function compileTerms(terms = []) {
  return terms.map((term) => ({
    ...term,
    enRe: new RegExp(term.en, 'iu'),
    unlessEnRe: term.unlessEn ? new RegExp(term.unlessEn, 'iu') : null,
    required: term.required ?? [],
    forbidden: term.forbidden ?? [],
    avoid: term.avoid ?? [],
    level: term.level ?? 'warn'
  }))
}

function compileStyle(style = []) {
  return style.map((rule) => ({
    ...rule,
    re: new RegExp(rule.pattern, rule.flags ?? 'u'),
    unlessRe: rule.unlessEnglish ? new RegExp(rule.unlessEnglish, 'u') : null,
    // Keys where the rule is switched off on purpose: exact paths and/or one path regex.
    allowPaths: new Set(rule.allowPaths ?? []),
    allowPathRe: rule.allowPathPattern ? new RegExp(rule.allowPathPattern, 'u') : null,
    level: rule.level ?? 'warn'
  }))
}

function includesFold(haystack, needle) {
  return haystack.toLowerCase().includes(needle.toLowerCase())
}

/** A required form is a plain substring, or a regex written as `/source/` (e.g. `/นำ.*ออก/`). */
function hasForm(haystack, form) {
  if (form.length > 2 && form.startsWith('/') && form.endsWith('/')) return new RegExp(form.slice(1, -1), 'iu').test(haystack)
  return includesFold(haystack, form)
}

/** Glossary and style findings for one translated string; `path` lets style rules skip allow-listed keys. */
export function glossaryFindings(english, translation, glossary, path = '') {
  const findings = []
  const en = stripPlaceholders(english)
  const th = stripPlaceholders(translation)
  for (const term of glossary.terms) {
    for (const bad of term.forbidden) {
      if (includesFold(th, bad)) {
        findings.push({ level: 'error', rule: `glossary:${term.id}`, message: `uses forbidden "${bad}"; write "${term.required[0] ?? term.id}"` })
      }
    }
    if (!term.enRe.test(en) || term.unlessEnRe?.test(en)) continue
    if (term.required.length > 0 && !term.required.some((form) => hasForm(th, form))) {
      findings.push({ level: term.level, rule: `glossary:${term.id}`, message: `English has "${term.id}"; translation should contain ${term.required.map((f) => `"${f}"`).join(' or ')}` })
    }
    for (const bad of term.avoid) {
      if (includesFold(th, bad)) {
        findings.push({ level: term.level, rule: `glossary:${term.id}`, message: `"${bad}" is reserved for another term; use ${term.required.map((f) => `"${f}"`).join(' or ')}` })
      }
    }
  }
  for (const rule of glossary.style) {
    if (path && (rule.allowPaths?.has(path) || rule.allowPathRe?.test(path))) continue
    if (rule.re.test(translation) && !(rule.unlessRe?.test(english))) {
      findings.push({ level: rule.level, rule: `style:${rule.id}`, message: rule.message })
    }
  }
  return findings
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/** One regex matching any keep-English word or phrase as a whole word, longest first. */
export function compileKeepEnglish(keepEnglish = {}) {
  const words = [...(keepEnglish.terms ?? []), ...(keepEnglish.brands ?? [])]
  if (words.length === 0) return null
  const alternatives = [...new Set(words)].sort((a, b) => b.length - a.length).map(escapeRegExp)
  return new RegExp(`(?<![A-Za-z0-9])(?:${alternatives.join('|')})(?![A-Za-z0-9])`, 'giu')
}

/**
 * Why a value identical to its English is fine, or null when it looks like copied English.
 * Fine: nothing but placeholders, numbers, punctuation, paths/commands and keep-English words;
 * or a settings search keyword (English kept so English queries still match).
 */
export function intendedEnglishReason(path, english, keepRe) {
  if (/\.search\.|[Ss]earch(?:[A-Z]|Keywords?\b)|[Kk]eywords?(?:[A-Z.]|$)|Kw$|\.kw\./.test(path)) return 'search-keyword'
  let rest = stripPlaceholders(english)
    // file names, paths, URLs, flags, shortcuts: ~/x, /a/b, .env, orca.yaml, --flag, orca://x
    .replace(/\S*[/\\:@]\S*|\S*\.[A-Za-z0-9]+\b|--?[\w-]+/g, ' ')
  if (keepRe) rest = rest.replace(keepRe, ' ')
  if (!/[A-Za-z]{2,}/.test(rest)) return 'terms-only'
  return null
}

/**
 * Which edge spaces of the English the translation lost, or null. Such strings are joined to other text,
 * so a lost space runs words together. An English leading ", " may become a plain space in Thai.
 */
export function lostEdgeSpace(english, translation) {
  const lost = []
  const leadingOk = english.startsWith(', ') ? /^[\s,]/ : /^\s/
  if (/^(?:\s|, )/.test(english) && !leadingOk.test(translation)) lost.push('leading')
  if (/\s$/.test(english) && !/\s$/.test(translation)) lost.push('trailing')
  return lost.length > 0 ? lost.join(' and ') : null
}

/**
 * Runs every check. Inputs are parsed JSON objects so tests can pass fixtures.
 * Returns { errors, warnings, coverage } where findings are { path, rule, message }.
 */
export function runCheck({ en, pack, protectedCopy = { keys: [], prefixes: [] }, chrome = [], glossary = {} }) {
  const errors = []
  const warnings = []
  const add = (level, path, rule, message) => (level === 'error' ? errors : warnings).push({ path, rule, message })

  for (const problem of structureProblems(pack)) add('error', problem.path, 'structure', problem.message)
  if (errors.length > 0 && errors.some((e) => e.path === '(root)')) {
    return { errors, warnings, coverage: null }
  }

  const enFlat = flatten(en)
  const packFlat = flatten(pack)
  const lookup = englishLookup(enFlat)
  const isProtected = protectedPathPredicate(protectedCopy, chrome)
  const compiled = { terms: compileTerms(glossary.terms), style: compileStyle(glossary.style) }
  const productNameKeys = new Set(glossary.productNameKeys ?? [])

  for (const [path, value] of packFlat) {
    if (!enFlat.has(path)) {
      add('error', path, 'unknown-key', 'key is not in the English catalog (renamed or removed upstream?)')
      continue
    }
    if (isProtected(path)) {
      add('error', path, 'protected', 'protected security copy cannot be translated; delete this entry')
      continue
    }
    if (value.length === 0) {
      add('warn', path, 'empty', 'empty string counts as untranslated')
      continue
    }
    const policy = stringPolicyProblem(path, value, lookup)
    if (policy) add('error', path, 'orca-policy', policy)

    const english = enFlat.get(path)
    const { missing, extra } = placeholderDiff(english, value)
    if (missing.length > 0 || extra.length > 0) {
      const parts = []
      if (missing.length > 0) parts.push(`missing ${missing.join(' ')}`)
      if (extra.length > 0) parts.push(`extra ${extra.join(' ')}`)
      add('error', path, 'placeholders', `${parts.join('; ')} (English: ${JSON.stringify(english)})`)
    }
    const lostSpace = lostEdgeSpace(english, value)
    if (lostSpace) add('error', path, 'edge-space', `lost the ${lostSpace} space of the English ${JSON.stringify(english)}`)
    if (productNameKeys.has(path) && value !== english) {
      add('error', path, 'product-name', `${JSON.stringify(english)} is a product name here; keep it in English`)
    }
    for (const finding of glossaryFindings(english, value, compiled, path)) {
      add(finding.level, path, finding.rule, finding.message)
    }
  }

  // Thai has only the `other` plural category, but Orca's coverage counts `_one` paths too.
  for (const path of packFlat.keys()) {
    const match = path.match(/_(one|other)$/)
    if (!match || !PLURAL_SUFFIX_RE.test(path)) continue
    const base = path.slice(0, -match[0].length)
    const sibling = `${base}_${match[1] === 'one' ? 'other' : 'one'}`
    if (enFlat.has(sibling) && !packFlat.has(sibling)) {
      add('error', path, 'plural-pair', `has ${match[0]} but not ${sibling.slice(base.length)}; Thai fills both with the same text`)
    }
  }

  const english = translatablePaths(enFlat, isProtected)
  const result = coverage(packFlat, english, isProtected)
  if (result.percent < MIN_COVERAGE) {
    add('warn', '(pack)', 'coverage', `coverage ${result.percent}% is under ${MIN_COVERAGE}%; Orca will not offer this pack as a UI language yet`)
  }

  // Reports that make "100% of translatable" measurable; neither fails the run.
  const untranslated = [...english].filter((path) => !packFlat.get(path))
  const keepRe = compileKeepEnglish(glossary.keepEnglish)
  const identical = { suspect: [], intended: { 'search-keyword': 0, 'terms-only': 0 } }
  for (const [path, value] of packFlat) {
    if (!english.has(path) || value !== enFlat.get(path)) continue
    const reason = intendedEnglishReason(path, value, keepRe)
    if (reason) identical.intended[reason] += 1
    else identical.suspect.push({ path, english: value })
  }
  return { errors, warnings, coverage: result, untranslated, identical }
}

function runOrcaValidate() {
  const result = spawnSync('orca', ['plugin', 'validate', '.'], {
    cwd: ROOT,
    encoding: 'utf8',
    shell: process.platform === 'win32'
  })
  if (result.error || (result.status !== 0 && /not recognized|not found/i.test(`${result.stderr}`))) {
    return { available: false, ok: true, output: 'orca CLI not found; skipped `orca plugin validate .`' }
  }
  return { available: true, ok: result.status === 0, output: `${result.stdout}${result.stderr}`.trim() }
}

function printGroup(title, findings) {
  if (findings.length === 0) return
  console.log(`\n${title} (${findings.length}):`)
  const byRule = new Map()
  for (const finding of findings) {
    if (!byRule.has(finding.rule)) byRule.set(finding.rule, [])
    byRule.get(finding.rule).push(finding)
  }
  for (const [rule, list] of [...byRule].sort()) {
    console.log(`  [${rule}]`)
    for (const { path, message } of list) console.log(`    ${path}: ${message}`)
  }
}

function main() {
  const args = new Set(process.argv.slice(2))
  const meta = readJsonIfExists(PATHS.enMeta)
  const result = runCheck({
    en: readJson(PATHS.en),
    pack: readJson(PATHS.pack),
    protectedCopy: readJsonIfExists(PATHS.protectedCopy) ?? undefined,
    chrome: readJsonIfExists(PATHS.chrome) ?? undefined,
    glossary: readJsonIfExists(PATHS.terms) ?? {}
  })
  const orca = args.has('--no-orca') ? null : runOrcaValidate()
  if (orca && !orca.ok) result.errors.push({ path: '(pack)', rule: 'orca-validate', message: orca.output })

  if (args.has('--json')) {
    console.log(JSON.stringify({ ...result, orca, english: meta }, null, 2))
  } else {
    if (meta) console.log(`English snapshot: ${meta.commit.slice(0, 12)} (${meta.commitDate}), ${meta.entries} strings`)
    printGroup('Errors', result.errors)
    printGroup('Warnings', result.warnings)
    if (result.coverage) {
      const c = result.coverage
      console.log(`\nCoverage: ${c.percent}% (${c.translated}/${c.total} translatable English strings, ${c.exact.toFixed(2)}%)`)
      console.log(`Untranslated translatable paths: ${result.untranslated.length}${args.has('--untranslated') ? '' : ' (list with --untranslated)'}`)
      if (args.has('--untranslated')) for (const path of result.untranslated) console.log(`  ${path}`)
      const id = result.identical
      console.log(
        `Identical to English: ${id.suspect.length} to review, ${id.intended['terms-only']} terms/brands/placeholders only, ${id.intended['search-keyword']} search keywords${args.has('--identical') ? '' : ' (list with --identical)'}`
      )
      if (args.has('--identical')) for (const { path, english } of id.suspect) console.log(`  ${path}: ${JSON.stringify(english)}`)
    }
    if (orca) console.log(`\norca plugin validate .:\n${orca.output.replace(/^/gm, '  ')}`)
    console.log(result.errors.length === 0 ? '\ncheck passed' : `\ncheck failed: ${result.errors.length} error(s)`)
  }
  process.exit(result.errors.length === 0 ? 0 : 1)
}

if (isMain(import.meta.url)) main()
