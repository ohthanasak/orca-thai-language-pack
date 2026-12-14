# Orca Thai Language Pack (ภาษาไทย)

Thai (`th`) UI translation for [Orca](https://github.com/stablyai/orca), as an Orca language-pack plugin (`execution: "data"`: content only, nothing runs). Local only, not published yet.

**Status: phase 1.** Tooling and glossary are in place; only a handful of sample strings are translated. Orca offers a pack as a UI language only at **80% coverage**, so this pack is installed but not yet selectable.

## ภาษาไทย

ชุดภาษาไทยสำหรับ Orca ในรูปแบบ plugin ประเภท language pack (มีแต่ข้อมูล ไม่มีโค้ดที่รัน) ขณะนี้อยู่ในเฟส 1: มีเครื่องมือตรวจสอบและ glossary แล้ว แต่แปลไว้เพียงตัวอย่างไม่กี่ข้อความ Orca จะให้เลือกภาษานี้ได้เมื่อแปลครบอย่างน้อย 80%

ติดตั้งแบบนักพัฒนา (โหลดจากโฟลเดอร์นี้):

```sh
orca plugin validate .
orca plugin dev load .
```

ก่อนแปล อ่าน [GLOSSARY.md](GLOSSARY.md) (น้ำเสียง, คำศัพท์, ปุ่ม vs สถานะ) แล้วรัน `npm run check` ทุกครั้งก่อน commit คำสั่งนี้จะล้มเหลวถ้า key ไม่ตรงกับภาษาอังกฤษ, placeholder ไม่ครบ, ผิดกฎของ Orca, แปลข้อความที่ถูกป้องกัน หรือผิด glossary

## Install (development)

```sh
orca plugin validate .
orca plugin dev load .      # or: orca plugin dev watch .  (reloads on change, Ctrl-C unloads)
```

Requires Orca 1.4.246 or newer. Node 20+ for the scripts below (no dependencies, no build step).

## Workflow

| Command | What it does |
| --- | --- |
| `npm run sync-en [-- --ref <sha\|tag>]` | Fetches Orca's `en.json` (default `main`) plus the protected-copy lists into `source/`, records the commit in `source/en.meta.json`, and keeps the previous snapshot as `source/en.prev.json`. Uses `gh` if installed, else the GitHub API (`GITHUB_TOKEN` optional). |
| `npm run delta` | Compares `en.prev.json` with `en.json` and the pack: **missing**, **stale** (English changed after translation), **removed** keys. Writes `reports/delta.md` and `reports/delta.json`. |
| `npm run check` | Strict check of `locales/th.json` (exit 1 on errors): unknown keys, placeholder multiset (`{{x}}`, `{{x, format}}`, `$t(...)`, `<0>…</0>`/tags, `%s`/`%d`, `{x}`), Orca's string policy (length, newlines, control/bidi characters), key safety and depth, protected security copy, glossary and style rules (`glossary/terms.json`), `_one`/`_other` pairs. Prints coverage with Orca's formula, warns under 80%, and runs `orca plugin validate .` when the CLI is installed (`--no-orca` skips it, `--json` for machine output). |
| `npm run shared-keys` | Shallow, sparse checkout of stablyai/orca (the commit in `en.meta.json`) in the OS temp folder, outside this repo, deleted afterwards. Writes `reports/shared-keys.md`: keys used from more than one place and keys whose English is an action/state word (Open, Draft, Merged…), with every `file:line`. `--src <dir>` uses an existing checkout. |
| `npm test` | Tests for the checker (`node:test`). |

Keys change between Orca releases (the catalog is experimental and ~78% of keys are hashed `auto.*` IDs). After every `sync-en`, run `delta` and `check`, then fix stale and removed keys.

## Layout

```
orca-plugin.json          plugin manifest (locale th, displayName ไทย)
locales/th.json           the translation, keyed like Orca's en.json
source/                   English snapshot + Orca's protected-copy lists (MIT, © Orca authors)
glossary/terms.json       machine-checked terms and style rules
GLOSSARY.md               style guide for translators
scripts/                  sync-en, check, delta, shared-keys
reports/                  generated reports; upstream-key-splits.md is maintained by hand
test/                     checker tests
```

## On-screen review (later)

The checker cannot see layout. Once the pack is usable:

1. `orca plugin dev load .` (or `dev watch .` while editing), then choose **ไทย** in Orca's language settings. This needs ≥ 80% coverage; below that Orca lists the pack but does not offer it.
2. Walk the main surfaces (sidebar, worktree dialogs, source control, settings, terminal, dashboard) and take screenshots into `review/screenshots/<date>/`, named by surface.
3. Look for clipped buttons, bad line breaks (Thai has no spaces to wrap on), button-vs-status mistakes, and English left behind. Fix in `locales/th.json`; log shared keys that cannot be worded for every usage in `reports/upstream-key-splits.md`.

## TODO

- [ ] **Thai date display: พ.ศ. vs ค.ศ.** Orca registers the pack under a `th-…` locale, and `Intl` formats `th` dates in the Buddhist calendar by default (`14 ธ.ค. 2569`, not `2026`). Check on screen which Orca dates go through `Intl`/i18next formatting, decide which era Thai developers expect (likely ค.ศ. for commit/PR dates), and propose a `-u-ca-gregory` fix upstream if needed.
- [ ] Decide the **TBD — owner decides** terms in GLOSSARY.md.
- [ ] Translate to ≥ 80% coverage.

## License

MIT, see [LICENSE](LICENSE). `source/` holds copies of files from [stablyai/orca](https://github.com/stablyai/orca) (MIT), recorded by commit in `source/en.meta.json`.
