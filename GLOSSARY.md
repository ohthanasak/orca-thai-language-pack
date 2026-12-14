# Thai (th) UI Glossary and Style

Catalog: `locales/th.json`, keyed exactly like Orca's English catalog (`source/en.json`). Missing keys fall back to English at runtime. Orca offers the pack as a UI language only at 80% coverage or more. `npm run check` enforces the machine-checkable rules below from `glossary/terms.json`; keep the two files in step.

Open choices are marked **TBD — owner decides**. Until decided, use the first form listed.

## Voice

- Neutral, impersonal phrasing. Do not address the user. Avoid `คุณ`: `ไม่พบ worktree`, not `คุณยังไม่มี worktree`. (`คุณภาพ`, `คุณสมบัติ` are fine.)
- No polite particles: never `ครับ`, `ค่ะ`, `นะคะ`. UI text speaks for Orca, not for a person. (check: error)
- Use `โปรด` / `กรุณา` sparingly, only where English says "please". Never in buttons.
- Buttons, menu items and commands are short verbs: `เปิด`, `บันทึก`, `ลบ`, `นำออก`, `ลองอีกครั้ง`, `ยกเลิก`, `คัดลอก`, `ปิด`. No object unless English has one: `Create worktree` → `สร้าง worktree`.
- Failures: `… ไม่สำเร็จ` in short labels (`บันทึกไม่สำเร็จ`), `ไม่สามารถ… ได้` in sentences (`ไม่สามารถบันทึกไฟล์ได้`).
- Confirmations are neutral questions ending in `หรือไม่`: `ลบ worktree นี้หรือไม่`, `ปิดหน้าต่างหรือไม่`. Keep the `?` only if English has one.
- Status words describe state, not action: `เปิดอยู่`, `merge แล้ว`, `กำลังทำงาน`, `หยุดแล้ว`. See [Button vs status](#button-vs-status).
- Loanword spelling follows the Royal Institute (ราชบัณฑิตยสภา) list: `ไฟล์`, `โฟลเดอร์`, `ลิงก์`, `คลิก`, `อีเมล`, `เบราว์เซอร์`, `แท็บ`, `ซอฟต์แวร์`. Not `ลิ้งค์`, `คลิ๊ก`, `อีเมล์`.

## Typography

- Space between Thai and English words or numbers: `สร้าง worktree`, `push ไปยัง origin`, `3 ไฟล์`. No space between Thai words inside a phrase. (check: warn)
- Space between Thai text and placeholders: `ลบ {{count}} รายการ`, not `ลบ{{count}}รายการ`. (check: warn)
- Use `…` (U+2026), never `...`, unless the English text has `...`. No space before `…`: `กำลังโหลด…`. (check: error)
- Thai sentences do not end with a period. Drop the English final `.`; keep `?` / `!` only when needed. (check: warn)
- Arabic digits only (`1 2 3`), never Thai digits (`๑ ๒ ๓`).
- Thai has no letter case. English terms stay lowercase as common nouns (`worktree`, `branch`, `commit`) even at the start of a label; acronyms and product names stay as written (`PR`, `SSH`, `GitHub`). **TBD — owner decides:** capitalize an English term that starts a label (`Worktree ใหม่` vs `worktree ใหม่`).
- Quotes in prose: `“…”`. Keep backticks and code quoting as in the source.
- Thai strings are often shorter than English but wrap badly (no spaces to break on). Prefer short wording in buttons, tabs and badges. Orca rejects any translation longer than max(64, 4× English).
- Plurals: Thai has only the `other` category, but Orca counts `_one` keys toward coverage. Always fill both `_one` and `_other`, with the same text. Keep `{{count}}` and add a classifier when it reads better: `{{count}} รายการ`, `{{count}} ไฟล์`. (check: error when one of the pair is missing)

## Terms

Keep Git and developer terms that Thai developers use in English, in lowercase Latin letters. Do not transliterate them; `npm run check` rejects the transliterations listed in `glossary/terms.json`.

| English                      | Thai                                    | Note                                                                 |
| ---------------------------- | --------------------------------------- | -------------------------------------------------------------------- |
| worktree                     | worktree                                | Never `เวิร์กทรี`. Distinct from workspace.                          |
| workspace                    | workspace                               | Never `เวิร์กสเปซ`. A workspace may be a worktree or a plain folder. |
| repository / repo            | repository / repo                       | Never `รีโพ`, `ที่เก็บโค้ด`.                                          |
| branch / base branch         | branch / base branch                    | Never `แบรนช์`.                                                      |
| commit                       | commit; verb `commit`                   | `commit การเปลี่ยนแปลง`. Never `คอมมิต`.                            |
| pull request / PR            | pull request / PR                       | `merge request` (GitLab) stays `merge request`.                      |
| merge, rebase, diff, stash   | merge, rebase, diff, stash              | Same word as verb: `merge แล้ว`, `rebase ไปยัง main`.                |
| checkout                     | checkout                                |                                                                      |
| push / pull / fetch          | push / pull / fetch                     | `push ไปยัง origin`.                                                |
| remote (Git) / remote host   | remote / remote host                    | **TBD — owner decides:** adjective "remote" (`ระยะไกล`?).           |
| issue                        | issue                                   |                                                                      |
| review / code review         | review / code review                    | `ขอ review`.                                                         |
| check (CI)                   | check                                   |                                                                      |
| label (issue/PR)             | label                                   | **TBD — owner decides:** `label` vs `ป้ายกำกับ`.                     |
| approve / comment            | อนุมัติ / ความคิดเห็น                   | **TBD — owner decides:** `comment` vs `ความคิดเห็น`.                 |
| agent                        | agent                                   | Never `เอเจนต์`.                                                     |
| prompt / skill / hook        | prompt / skill / hook                   |                                                                      |
| plugin                       | plugin                                  | Never `ปลั๊กอิน`.                                                    |
| token (LLM or auth)          | token                                   |                                                                      |
| SSH / SSH host               | SSH / SSH host                          |                                                                      |
| terminal / shell             | terminal / shell                        |                                                                      |
| chat                         | แชต                                     | Royal Institute spelling, not `แชท`.                                 |
| session                      | เซสชัน                                  | **TBD — owner decides:** `เซสชัน` vs `session`.                      |
| tab                          | แท็บ                                    | The keyboard key stays `Tab`.                                        |
| pane / panel                 | บานหน้าต่าง / แผง                        | **TBD — owner decides.** Keep the two distinct. Split pane: `แยกบานหน้าต่าง`. |
| sidebar / status bar         | แถบด้านข้าง / แถบสถานะ                  |                                                                      |
| editor / browser             | ตัวแก้ไข / เบราว์เซอร์                    | **TBD — owner decides:** `ตัวแก้ไข` vs `editor`.                     |
| command palette / quick open | แผงคำสั่ง / เปิดด่วน                      | **TBD — owner decides.**                                             |
| file / folder / directory    | ไฟล์ / โฟลเดอร์ / ไดเรกทอรี              | Never `แฟ้ม`.                                                        |
| project                      | โปรเจกต์                                 | **TBD — owner decides:** `โปรเจกต์` vs `โครงการ`.                     |
| host / server                | host / เซิร์ฟเวอร์                       |                                                                      |
| automation / task            | ระบบอัตโนมัติ / งาน                      | **TBD — owner decides:** `automation` vs `ระบบอัตโนมัติ`.             |
| dashboard                    | แดชบอร์ด                                 |                                                                      |
| settings                     | การตั้งค่า                               | Short label or verb: `ตั้งค่า`.                                       |
| shortcut / keybinding        | ปุ่มลัด / การกำหนดปุ่ม                   | **TBD — owner decides:** `ปุ่มลัด` vs `คีย์ลัด`.                      |
| sign in / sign out           | ลงชื่อเข้าใช้ / ออกจากระบบ               | **TBD — owner decides:** `ลงชื่อเข้าใช้` vs `เข้าสู่ระบบ`.             |
| account / provider / model   | บัญชี / ผู้ให้บริการ / โมเดล               |                                                                      |
| usage / quota / rate limit   | การใช้งาน / โควตา / ขีดจำกัดอัตรา        |                                                                      |
| credits / balance            | เครดิต / ยอดคงเหลือ                       |                                                                      |
| notification                 | การแจ้งเตือน                             |                                                                      |
| delete / remove              | ลบ / นำออก                               | Keep distinct. `ลบ` destroys data; `นำออก` takes something out of a list or out of Orca and keeps it on disk. check warns when `ลบ` translates "remove". |
| enable / disable / default   | เปิดใช้ / ปิดใช้ / ค่าเริ่มต้น              |                                                                      |
| pin / unread / archive       | ปักหมุด / ยังไม่อ่าน / เก็บถาวร            |                                                                      |
| environment / sandbox        | สภาพแวดล้อม / sandbox                    |                                                                      |
| dictation                    | การพิมพ์ด้วยเสียง                         | **TBD — owner decides.**                                             |
| clipboard                    | คลิปบอร์ด                                 |                                                                      |
| port forwarding              | การส่งต่อพอร์ต                            |                                                                      |

Do not translate placeholders (`{{value0}}`, `{{count, number}}`, `{host}`), nesting (`$t(...)`), markup (`<0>…</0>`, `<code>`), commands, paths, keyboard keys, or labels that belong to another product's UI. `npm run check` fails when the placeholder multiset differs from English; reordering is fine.

## Button vs status

English reuses one word for an action and a state. Thai needs different words:

| English             | Button (action) | Status / badge (state) |
| ------------------- | --------------- | ---------------------- |
| Open                | เปิด             | เปิดอยู่                 |
| Close / Closed      | ปิด              | ปิดแล้ว                  |
| Archive / Archived  | เก็บถาวร         | เก็บถาวรแล้ว             |
| Draft               | บันทึกร่าง       | ฉบับร่าง                 |
| Merge / Merged      | merge           | merge แล้ว               |
| Run / Running       | เรียกใช้          | กำลังทำงาน               |
| Stop / Stopped      | หยุด             | หยุดแล้ว                 |
| Connect / Connected | เชื่อมต่อ          | เชื่อมต่อแล้ว             |
| Pending             | —               | รอดำเนินการ              |
| Done                | เสร็จสิ้น          | เสร็จแล้ว                |
| Active              | เปิดใช้งาน        | ใช้งานอยู่               |
| Failed              | —               | ล้มเหลว                  |

Rules:

1. Find the usage before translating a short word. `reports/shared-keys.md` (`npm run shared-keys`) lists every key whose English is an action/state word and every key used from more than one place, with each `file:line`.
2. A language pack cannot split a key. When one key serves both a button and a status, choose wording that reads correctly in every usage (often the state form, or a neutral noun), and log the key in `reports/upstream-key-splits.md` so the split can be proposed to Orca upstream.
3. When the key has a single usage, translate for that usage only.

## Protected copy

Security dialogs, destructive confirmations and plugin trust copy are protected: Orca always shows its own English there, and `npm run check` rejects translations of them. This includes everyday words such as `common.cancel` and `common.delete`. Do not add those keys to `locales/th.json`.
