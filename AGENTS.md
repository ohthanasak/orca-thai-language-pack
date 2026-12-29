# AGENTS.md

Guide for AI agents and human maintainers of the Thai (`th`) language pack for [Orca](https://github.com/stablyai/orca).

## Branch layout

| Branch / ref | Holds | Who reads it |
| --- | --- | --- |
| `tools` | Everything: plugin files plus `source/`, `scripts/`, `test/`, `reports/`, `parked/`, `package.json`, these docs. **All work happens here.** | Maintainers, agents, contributors (PRs target `tools`) |
| `main` | Only the shipped plugin files: `orca-plugin.json`, `locales/th.json`, `assets/cover.webp`, `README.md`, `LICENSE`, `GLOSSARY.md`, `glossary/terms.json`, `.gitattributes`, `.gitignore` | The Orca community catalog |
| `vX.Y.Z` tags | Release commits on `main` | The catalog pins each release to its tag's commit |

Flow: edit and check on `tools` → copy the plugin files to `main` at release time ([RELEASING.md](RELEASING.md)) → tag → merge `main` back into `tools`.

Tags are immutable. Never move, delete or re-push a published tag; a fix is always a new version.

## Rules

- **Identity.** Every commit's author and committer is `ohthanasak <52706046+ohthanasak@users.noreply.github.com>`. Never use or push any other email. Check with `git log --format='%an <%ae> | %cn <%ce>'` before pushing.
- **Keys and placeholders.** `locales/th.json` keys must match Orca's `source/en.json` 100% (no unknown keys), and every placeholder and markup tag (`{{x}}`, `<0>…</0>`, …) must survive translation. `npm run check` enforces this.
- **Translate everything translatable.** Every translatable string is in Thai; coverage must stay at 100%.
- **Leave protected and hardcoded strings alone.** Protected-copy keys (legal, security, trust, destructive actions) and strings hardcoded in Orca's source stay English. Do not open upstream PRs about them. The full list and reasons: [reports/not-translatable.md](reports/not-translatable.md).
- **Dates stay Buddhist era (พ.ศ.).** Orca formats dates with `Intl` for `th`; do not try to force the Gregorian calendar.
- **Glossary.** Follow [GLOSSARY.md](GLOSSARY.md) and [glossary/terms.json](glossary/terms.json):
  - use the first-listed form in a term's `required` list;
  - developer terms are transliterated or kept as the glossary says (e.g. worktree, workspace, pull request);
  - "host" stays in Latin and keeps the word order of the English in the same string (`SSH host`, `WSL host`, `{{distro}} host`, not `host SSH`); a string that quotes such a label uses the label's exact wording;
  - each term has one wording across the pack (the Terms table); a string that quotes a label must match that label exactly;
  - "run" is รัน and a Done button is เสร็จสิ้น (the status is เสร็จแล้ว);
  - "review" as a noun stays English (`review`); as a verb it is ตรวจทาน. Exception: "hosted review" is PR หรือ MR;
  - "recipe" is recipe everywhere, VM cleanup is ลบ VM, the disk Space view is พื้นที่ดิสก์, a side chat is แชตแยก, "steer" is ส่งระหว่างทำงาน;
  - "unlink" is ยกเลิกลิงก์; an inline or unified diff is คอลัมน์เดียว and a side-by-side or split diff is เคียงข้างกัน; a modifier key is ปุ่ม modifier;
  - a button that opens or closes a page is เปิดหน้า… / ปิดหน้า…, and ending a session or process is ยุติ, not ปิด.
- **Shared keys.** When one key is used both as a button (action) and as a status (state), check the wording on the real screens before choosing; `npm run shared-keys` lists such keys.

## Runbook: when Orca ships a new version

1. `npm run sync-en -- --ref <tag>` — fetch the new `en.json` and protected-copy lists into `source/`.
2. `npm run delta` — list **missing**, **stale** and **removed** keys (`reports/delta.md`).
3. Translate missing keys, retranslate stale ones, drop removed ones from `locales/th.json`.
4. `npm run check` — must report 100% coverage and 0 errors (remaining warnings are documented false positives).
5. `npm test` — must pass.
6. `orca plugin validate .`
7. Load it with `orca plugin dev load <folder>` and check the changed strings on real screens (overflowing buttons, button vs status wording).
8. Release by following [RELEASING.md](RELEASING.md).

Manifest upkeep:

- Update the "at Orca x.y.z" part of `description` in `orca-plugin.json` to the version you tested.
- Raise `engines.orca` only when the pack needs a feature from a newer Orca.
