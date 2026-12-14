# Orca Thai Language Pack (ภาษาไทย)

ชุดภาษาไทยสำหรับ [Orca](https://github.com/stablyai/orca) ในรูปแบบ plugin ประเภท language pack (`execution: "data"`: มีแต่ไฟล์คำแปล ไม่มีโค้ดที่รัน)

- ทดสอบกับ Orca **v1.4.309** (`6c21a7f`) ต้องใช้ Orca 1.4.246 ขึ้นไป
- แปลข้อความที่แปลได้ครบ **100%** (25,203 / 25,203)
- วันที่แสดงเป็น **พ.ศ.** (เช่น `14 ธ.ค. 2569`) เพราะ Orca จัดรูปแบบวันที่ด้วย `Intl` ตาม locale `th` ซึ่งใช้ปฏิทินพุทธเป็นค่าเริ่มต้น
- ยังมีข้อความประมาณ **2,900 ข้อความที่เป็นภาษาอังกฤษ** เพราะ Orca ป้องกันไว้ไม่ให้ชุดภาษาแก้ (ข้อความด้านกฎหมาย ความปลอดภัย และการกระทำที่ลบข้อมูล) หรือเขียนตายตัวไว้ในซอร์สของ Orca รายการทั้งหมดอยู่ใน [reports/not-translatable.md](https://github.com/ohthanasak/orca-thai-language-pack/blob/tools/reports/not-translatable.md)

## ติดตั้ง

1. เปิด Orca ไปที่ **Settings → Plugins** แล้วค้นหา "Thai Language Pack" ใน community marketplace แล้วกดติดตั้ง
2. ไปที่ **Settings → Appearance → Language** แล้วเลือก **ไทย**

ใช้จากโฟลเดอร์ในเครื่อง (สำหรับทดสอบหรือแก้คำแปล):

```sh
git clone https://github.com/ohthanasak/orca-thai-language-pack.git
orca plugin validate orca-thai-language-pack
orca plugin dev load orca-thai-language-pack   # หรือ dev watch เพื่อโหลดใหม่ทุกครั้งที่แก้ไฟล์
```

## ช่วยแก้คำแปล

เจอคำแปลผิด ไม่เป็นธรรมชาติ หรือปุ่มที่ข้อความล้น เปิด [issue](https://github.com/ohthanasak/orca-thai-language-pack/issues) พร้อมภาพหน้าจอ หรือส่ง pull request ได้เลย

1. อ่าน [GLOSSARY.md](GLOSSARY.md) ก่อน (น้ำเสียง, คำศัพท์ที่ใช้ร่วมกัน, ปุ่ม vs สถานะ) คำศัพท์ที่เครื่องตรวจได้อยู่ใน [glossary/terms.json](glossary/terms.json)
2. แก้ใน `locales/th.json` บน branch `tools` (key เดียวกับ `source/en.json` ของ Orca) แล้วส่ง pull request เข้า `tools`
3. รัน `npm run check` และ `npm test` บน branch `tools` ให้ผ่านก่อน commit (ต้องใช้ Node 20 ขึ้นไป ไม่มี dependency)

`npm run check` จะล้มเหลวถ้า key ไม่ตรงกับภาษาอังกฤษ, placeholder (`{{x}}`, `<0>…</0>` ฯลฯ) ไม่ครบ, ผิดกฎข้อความของ Orca, แปลข้อความที่ถูกป้องกัน หรือผิด glossary

ข้อความที่อยู่ใน [reports/not-translatable.md](https://github.com/ohthanasak/orca-thai-language-pack/blob/tools/reports/not-translatable.md) แก้จากชุดภาษานี้ไม่ได้ ต้องเสนอให้ Orca แก้ที่ต้นทาง

## English

Thai (`th`) UI translation for [Orca](https://github.com/stablyai/orca), packaged as a data-only language-pack plugin.

- Tested with Orca **v1.4.309**; requires Orca 1.4.246 or newer.
- 100% of translatable strings are translated (25,203 / 25,203).
- Dates show in the Buddhist era (พ.ศ.), because Orca formats dates with `Intl` for the `th` locale.
- About 2,900 strings stay in English: Orca protects them from language-pack overrides or hardcodes them in its source. See [reports/not-translatable.md](https://github.com/ohthanasak/orca-thai-language-pack/blob/tools/reports/not-translatable.md).

**Install:** Settings → Plugins → community marketplace → *Thai Language Pack*, then Settings → Appearance → Language → **ไทย**. For a local checkout: `orca plugin dev load <folder>`.

**Contribute:** read [GLOSSARY.md](GLOSSARY.md), edit `locales/th.json` on the `tools` branch, and make sure `npm run check` and `npm test` pass there; open pull requests against `tools`. Issues and pull requests are welcome.

## Maintainer workflow

Agents and maintainers: start with [AGENTS.md](AGENTS.md) (branch layout, rules, runbook for a new Orca version); releases follow [RELEASING.md](RELEASING.md).

| Command | What it does |
| --- | --- |
| `npm run sync-en [-- --ref <sha\|tag>]` | Fetches Orca's `en.json` (default `main`) plus the protected-copy lists into `source/`, records the commit in `source/en.meta.json`, and keeps the previous snapshot as `source/en.prev.json` (local only, not committed). Uses `gh` if installed, else the GitHub API (`GITHUB_TOKEN` optional). |
| `npm run delta` | Compares `en.prev.json` with `en.json` and the pack: **missing**, **stale** (English changed after translation), **removed** keys. Writes `reports/delta.md`. |
| `npm run check` | Strict check of `locales/th.json` (exit 1 on errors): unknown keys, placeholders, Orca's string policy, protected copy, glossary and style rules, `_one`/`_other` pairs. Prints coverage with Orca's formula; `--untranslated` and `--identical` list gaps; runs `orca plugin validate .` when the CLI is installed (`--no-orca` skips it, `--json` for machine output). |
| `npm run shared-keys` | Temporary sparse checkout of stablyai/orca; writes `reports/shared-keys.md`, not committed (keys used from more than one place, and action/state words). |
| `npm run tm -- export\|apply` | Translation-memory batches for untranslated strings. |
| `npm run park -- park\|restore` | Moves translations for keys newer than the targeted Orca to `parked/th.json`, and restores them later. |
| `npm test` | Tests for the checker (`node:test`). |

Keys change between Orca releases. After every `sync-en`, run `delta` and `check`, then fix stale and removed keys.

```
orca-plugin.json          plugin manifest (locale th, displayName ไทย)
locales/th.json           the translation, keyed like Orca's en.json
assets/cover.webp         catalog cover image (1600x1000), referenced by the manifest
source/                   English snapshot + Orca's protected-copy lists (MIT, © Orca authors)
glossary/terms.json       machine-checked terms and style rules
GLOSSARY.md               style guide for translators
scripts/                  sync-en, check, delta, shared-keys, tm, park
parked/th.json            translations for keys newer than the targeted Orca
reports/                  generated reports; upstream-key-splits.md is maintained by hand
test/                     checker tests
```

## License

MIT, see [LICENSE](LICENSE). `source/` holds copies of files from [stablyai/orca](https://github.com/stablyai/orca) (MIT), recorded by commit in `source/en.meta.json`.
