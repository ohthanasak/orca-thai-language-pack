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

/** Glossary and style findings for one translated string. */
export function glossaryFindings(english, translation, glossary) {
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
    if (rule.re.test(translation) && !(rule.unlessRe?.test(english))) {
      findings.push({ level: rule.level, rule: `style:${rule.id}`, message: rule.message })
    }
  }
  return findings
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
    for (const finding of glossaryFindings(english, value, compiled)) {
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
  return { errors, warnings, coverage: result }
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
    }
    if (orca) console.log(`\norca plugin validate .:\n${orca.output.replace(/^/gm, '  ')}`)
    console.log(result.errors.length === 0 ? '\ncheck passed' : `\ncheck failed: ${result.errors.length} error(s)`)
  }
  process.exit(result.errors.length === 0 ? 0 : 1)
}

if (isMain(import.meta.url)) main()
