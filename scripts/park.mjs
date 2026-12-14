#!/usr/bin/env node
// Keeps translations for keys the current English snapshot does not have.
// When the pack targets an older Orca release than the newest translations (e.g. after
// `sync-en --ref v1.4.309`), keys that only exist on newer Orca would fail `check` as unknown.
// `park` moves them to parked/th.json with the English they were translated from; `restore`
// puts back every parked key whose English is unchanged in the current snapshot.
//
//   node scripts/park.mjs park      (uses source/en.prev.json for the English, if present)
//   node scripts/park.mjs restore
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { PATHS, ROOT, flatten, readJson, readJsonIfExists } from './lib/catalog.mjs'
import { isMain } from './lib/cli.mjs'
import { buildPack } from './tm.mjs'

const PARKED = join(ROOT, 'parked', 'th.json')

function loadParked() {
  return readJsonIfExists(PARKED) ?? {}
}

function saveParked(parked) {
  mkdirSync(join(ROOT, 'parked'), { recursive: true })
  const sorted = Object.fromEntries(Object.entries(parked).sort(([a], [b]) => a.localeCompare(b)))
  writeFileSync(PARKED, `${JSON.stringify(sorted, null, 2)}\n`)
}

function park() {
  const en = readJson(PATHS.en)
  const enFlat = flatten(en)
  const prevPath = join(ROOT, 'source', 'en.prev.json')
  const prevFlat = existsSync(prevPath) ? flatten(readJson(prevPath)) : new Map()
  const packFlat = flatten(readJson(PATHS.pack))
  const parked = loadParked()
  let moved = 0
  for (const [key, th] of packFlat) {
    if (enFlat.has(key)) continue
    parked[key] = { en: prevFlat.get(key) ?? null, th }
    packFlat.delete(key)
    moved += 1
  }
  writeFileSync(PATHS.pack, `${JSON.stringify(buildPack(en, packFlat), null, 2)}\n`)
  saveParked(parked)
  console.log(`parked ${moved} keys (${Object.keys(parked).length} in parked/th.json)`)
}

function restore() {
  const en = readJson(PATHS.en)
  const enFlat = flatten(en)
  const packFlat = flatten(readJson(PATHS.pack))
  const parked = loadParked()
  let restored = 0
  let changed = 0
  for (const [key, { en: english, th }] of Object.entries(parked)) {
    if (!enFlat.has(key)) continue
    if (english !== null && enFlat.get(key) !== english) {
      changed += 1
      continue
    }
    if (!packFlat.get(key)) packFlat.set(key, th)
    delete parked[key]
    restored += 1
  }
  writeFileSync(PATHS.pack, `${JSON.stringify(buildPack(en, packFlat), null, 2)}\n`)
  saveParked(parked)
  console.log(`restored ${restored} keys; ${changed} kept parked because their English changed`)
}

if (isMain(import.meta.url)) {
  const cmd = process.argv[2]
  if (cmd === 'park') park()
  else if (cmd === 'restore') restore()
  else {
    console.error('usage: park.mjs park|restore')
    process.exit(2)
  }
}
