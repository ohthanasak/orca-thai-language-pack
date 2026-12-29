# Thai (th) UI Glossary and Style

Catalog: `locales/th.json`, keyed exactly like Orca's English catalog (`source/en.json`). Missing keys fall back to English at runtime. Orca offers the pack as a UI language only at 80% coverage or more. `npm run check` enforces the machine-checkable rules below from `glossary/terms.json`; keep the two files in step.

All term choices below are decided (owner decision, phase 2). `npm run check` enforces the decided forms and rejects the listed variants.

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
- Thai has no letter case. English terms stay lowercase as common nouns (`worktree`, `branch`, `commit`) even at the start of a label (`worktree ใหม่`, not `Worktree ใหม่`); acronyms and product names stay as written (`PR`, `SSH`, `GitHub`). (check: warn on capitalized terms)
- Keep a leading or trailing space of the English: such strings are joined to other text. When the English starts with `, `, a plain space is enough (`, and ` → ` และ `). (check: `edge-space` error)
- Product names stay in English even when they are ordinary words: the agents and editors `Cursor` and `Continue`. The text cursor is `เคอร์เซอร์`, the button Continue `ดำเนินการต่อ`. (check: `product-name` error, by the key list `productNameKeys` in `glossary/terms.json`)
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
| branch / base branch         | branch / base branch                    | Never `แบรนช์`, `branch ฐาน`; likewise base ref, not `ref ฐาน`. (check: `style:old-base-ref` error)                                                      |
| commit                       | commit; verb `commit`                   | `commit การเปลี่ยนแปลง`. Never `คอมมิต`.                            |
| pull request / PR            | pull request / PR                       | `merge request` (GitLab) stays `merge request`.                      |
| merge, rebase, diff, stash   | merge, rebase, diff, stash              | Same word as verb: `merge แล้ว`, `rebase ไปยัง main`.                |
| checkout                     | checkout                                |                                                                      |
| push / pull / fetch          | push / pull / fetch                     | `push ไปยัง origin`.                                                |
| remote (Git) / remote host   | remote / remote host                    | Adjective "remote": `ระยะไกล` (`host ระยะไกล`). Never `รีโมต`.       |
| issue                        | issue                                   |                                                                      |
| review / code review / reviewer | review / code review / reviewer   | Git/PR sense stays English: `ขอ review`, `ผู้ review`. Plain verb "check over" may be `ตรวจทาน` (`ตรวจทานแล้วบันทึก`). Never `รีวิว`. |
| check (CI)                   | check                                   |                                                                      |
| label (issue/PR)             | label                                   | Never `ป้ายกำกับ`, `เลเบล`.                                            |
| approve / comment            | อนุมัติ / ความคิดเห็น                   | Never `คอมเมนต์`.                                                     |
| agent                        | agent                                   | Never `เอเจนต์`.                                                     |
| prompt / skill / hook        | prompt / skill / hook                   |                                                                      |
| plugin                       | plugin                                  | Never `ปลั๊กอิน`.                                                    |
| token (LLM or auth)          | token                                   |                                                                      |
| SSH / SSH host               | SSH / SSH host                          |                                                                      |
| terminal / shell             | terminal / shell                        |                                                                      |
| chat                         | แชต                                     | Royal Institute spelling, not `แชท`.                                 |
| bot / bots                   | บอต                                     | Never Latin `bot` in Thai text: `สร้างบอต`, `บอตของ {{host}}`. Latin stays only in search keywords, product names (`Orca Bots`, `OpenBot`), handles (`@BotFather`), quoted labels from another product's UI (the Lark/Feishu permission name), URLs and `{{bot}}` placeholders. (check: `style:latin-bot` error) |
| session                      | เซสชัน                                  | Never `เซสชั่น`.                                                      |
| tab                          | แท็บ                                    | The keyboard key stays `Tab`.                                        |
| pane / panel                 | บานหน้าต่าง / แผง                        | Keep the two distinct. Split pane: `แยกบานหน้าต่าง`. Never `พาเนล`. |
| sidebar / status bar         | แถบด้านข้าง / แถบสถานะ                  |                                                                      |
| editor / browser             | ตัวแก้ไข / เบราว์เซอร์                    | Never `เอดิเตอร์`.                                                    |
| command palette / quick open | แผงคำสั่ง / เปิดด่วน                      |                                                                      |
| file / folder / directory    | ไฟล์ / โฟลเดอร์ / ไดเรกทอรี              | Never `แฟ้ม`.                                                        |
| project                      | โปรเจกต์                                 | Never `โครงการ`, `โปรเจค`, `โปรเจ็กต์`.                                |
| host / server                | host / เซิร์ฟเวอร์                       | Never `โฮสต์`; space around `host` (`บน host นี้`). Verb and "self-hosted": `host เอง`. `โฮสต์` stays only in search keywords. (check: `style:thai-host` error) Word order follows the English of the same string: `SSH host`, `WSL host`, `Orca host`, `{{distro}} host`, not `host SSH`. (check: `style:host-order` error for SSH, WSL and `{{distro}}`) |
| automation / task            | ระบบอัตโนมัติ / งาน                      | Never `ออโตเมชัน`.                                                    |
| dashboard                    | แดชบอร์ด                                 |                                                                      |
| settings                     | การตั้งค่า                               | Short label or verb: `ตั้งค่า`.                                       |
| shortcut / keybinding        | ปุ่มลัด / การกำหนดปุ่ม                   | Never `คีย์ลัด`, `ช็อตคัต`.                                            |
| sign in / sign out           | ลงชื่อเข้าใช้ / ออกจากระบบ               | Never `เข้าสู่ระบบ`, `ล็อกอิน`; sign out is never `ลงชื่อออก`. (check: `style:old-sign-out` error)                                        |
| account / provider / model   | บัญชี / ผู้ให้บริการ / โมเดล               |                                                                      |
| usage / quota / rate limit   | การใช้งาน / โควตา / ขีดจำกัดอัตรา        |                                                                      |
| credits / balance            | เครดิต / ยอดคงเหลือ                       |                                                                      |
| notification                 | การแจ้งเตือน                             |                                                                      |
| delete / remove              | ลบ / นำออก                               | Keep distinct. `ลบ` destroys data; `นำออก` takes something out of a list or out of Orca and keeps it on disk. check warns when `ลบ` translates "remove". |
| enable / disable / default   | เปิดใช้ / ปิดใช้ / ค่าเริ่มต้น              | Not `เปิดใช้งาน` / `ปิดใช้งาน`. "Enable agents to …" may be `ให้ agent …`. (check: `style:old-enable` error) |
| pin / unread / archive       | ปักหมุด / ยังไม่อ่าน / เก็บถาวร            |                                                                      |
| environment / sandbox        | สภาพแวดล้อม / sandbox                    |                                                                      |
| dictation                    | การพิมพ์ด้วยเสียง                         | Never `ดิกเทชัน`.                                                    |
| path / cookie                | path / cookie                           | Never `พาธ`, `คุกกี้`; they stay only in search keywords. Space around both: `คัดลอก path`, `path ไฟล์`. (check: `style:thai-path`, `style:thai-cookie` error) |
| note (on code, pages, images) | โน้ต                                    | `เพิ่มโน้ต`, `โน้ต review`. `บันทึก` is the button Save, and stays for release notes (`บันทึกประจำรุ่น`) and a bot's own records. |
| input / output (token usage) | อินพุต / เอาต์พุต                       | Cached input: `อินพุตที่ cache ไว้`. Output of a command, tool or check stays `ผลลัพธ์`. |
| sync / snapshot              | ซิงก์ / snapshot                        | Never `ซิงค์`, `สแนปช็อต`. (check: `style:old-sync`, `style:old-snapshot` error) |
| app rail / Activity Center   | แถบแอป / ศูนย์กิจกรรม                   |  |
| Quick Commands               | คำสั่งด่วน                              |  |
| emulator                     | emulator                                | `mobile emulator` keeps the English order. Never `อีมูเลเตอร์`. (check: `style:thai-emulator` error) |
| Explorer (sidebar panel)     | ไฟล์ / แผงไฟล์                          | `ไฟล์` as a label, `แผงไฟล์` inside a sentence or beside another `ไฟล์` label. Windows File Explorer stays English. (check: `style:old-file-explorer` error) |
| source (file view)           | ซอร์ส                                   | The view toggle beside `ตัวอย่าง`: `โหมดซอร์ส`. |
| Source Control               | Source Control                          | The panel name, always with capitals. (check: `style:source-control-case` error) |
| System Settings (macOS)      | System Settings                         |  |
| recipe                       | recipe                                  | Everywhere: VM, Source Control AI and chat-name recipes. Never `สูตร`. (check: `style:old-recipe` error) |
| client / web client          | client / web client                     | `Orca client`, `client เดสก์ท็อป`. Never `ไคลเอนต์`. (check: `style:thai-client` error) |
| workflow / job (CI)          | workflow / job                          | Never `เวิร์กโฟลว์`. (check: `style:thai-workflow` error) |
| cache / cached               | cache / ที่ cache ไว้                   | Never `แคช`. (check: `style:thai-cache` error) |
| telemetry                    | telemetry                               |  |
| channel                      | channel                                 | Slack and Discord. A release channel is `ช่องทาง`. |
| ticket (Linear)              | ticket                                  |  |
| roadmap (GitHub view)        | แผนงาน                                  |  |
| WSL distro                   | WSL distro                              | `WSL 2 distro`, not `distro WSL`. (check: `style:wsl-distro-order` error) |
| AI agent                     | AI agent                                | Not `agent AI`. (check: `style:ai-agent-order` error) |
| effort / reasoning effort    | ระดับการคิด                             |  |
| run                          | รัน                                     | Buttons say `รัน`. Older sentences with `เรียกใช้` may stay. |
| floating workspace / terminal | workspace แบบลอย / terminal แบบลอย      | (check: `style:old-floating` error) |
| task sources                 | แหล่งที่มาของงาน                        | (check: `style:old-task-sources` error) |
| needs you                    | รอการตอบกลับ                            | "Needs attention" is a different state. |
| conflict (Git)               | conflict                                | `แก้ conflict`, `ไฟล์ที่มี conflict`. Shortcuts and options that clash are `ขัดแย้ง`. |
| disconnect                   | ตัดการเชื่อมต่อ                         | Not `ยกเลิกการเชื่อมต่อ`. (check: `style:old-disconnect` error) |
| asleep / sleeping            | พักอยู่                                 | (check: `style:old-asleep` error) |
| suspended (VM)               | หยุดชั่วคราว                            | `หยุด VM ชั่วคราว`. `ระงับ` is for a plugin panel that Orca blocked. |
| keep computer awake          | ป้องกันการพักเครื่อง                    |  |
| annotation / annotate        | โน้ต / เพิ่มโน้ต                        | On web pages. A CI check annotation is `annotation`. |
| local network                | เครือข่ายภายใน                          | The macOS setting name stays `Local Network`. (check: `style:old-local-network` error) |
| memory (bot or agent)        | ความจำ                                  | RAM is `หน่วยความจำ`. |
| unlink                       | ยกเลิกลิงก์                             | Accounts, pull requests, issues, workspaces. Not `ยกเลิกการลิงก์`. (check: `style:old-unlink` error) The SSH button is `เลิกใช้ SSH`. |
| hosted review                | PR หรือ MR                              | Orca's internal name for a PR or MR. **Exception to the review rule:** the Thai does not contain `review`. (check: `glossary:hosted-review`, `style:old-hosted-review` error) |
| cleanup (VM)                 | ลบ VM                                   | It destroys the VM, so never `ล้างข้อมูล`. Workspace cleanup is `การล้าง workspace`; dictation cleanup is `การเกลา`. |
| Space (disk space view)      | พื้นที่ดิสก์                             | The `Space` key on the keyboard stays `Space`. |
| side chat                    | แชตแยก                                  | Not `แชตข้างเคียง`. (check: `style:old-side-chat` error) |
| steer                        | ส่งระหว่างทำงาน                         | Send a message to an agent while it works. (check: `style:latin-steer` error) |
| inline / unified diff        | คอลัมน์เดียว                            | `diff แบบคอลัมน์เดียว`. (check: `style:old-inline-diff` error) |
| split / side-by-side diff    | เคียงข้างกัน                            | `diff แบบเคียงข้างกัน`. A split pane or tab is `แยก`. |
| modifier key                 | ปุ่ม modifier                           | Not `ปุ่มปรับ`. (check: `style:old-modifier` error) |
| open / close + page name     | เปิดหน้า… / ปิดหน้า…                    | `เปิดหน้า skill`; `เปิด skill` reads as turning it on. |
| kill / end (session, process) | ยุติ                                   | `ปิด` only closes a view. |
| owner (of a workspace, worktree, file) | host                          | `เจ้าของ` is only a person. |
| unlisted (link)              | ไม่แสดงในรายการ                         | Not `ไม่เปิดเผย`, which reads as private. |
| orchestration                | การประสานงาน                            | `การประสานงานระหว่าง agent` only when English says agent orchestration. The skill name stays `Orchestration`. |
| schedule (noun)              | กำหนดเวลา                               |  |
| review file (diagnostics)    | ไฟล์สำหรับตรวจทาน                       |  |
| Session ID                   | Session ID                              | (check: `style:old-session-id` error) |
| clipboard                    | คลิปบอร์ด                                 |                                                                      |
| port forwarding              | การส่งต่อพอร์ต                            |                                                                      |

Do not translate placeholders (`{{value0}}`, `{{count, number}}`, `{host}`), nesting (`$t(...)`), markup (`<0>…</0>`, `<code>`), commands, paths, keyboard keys, or labels that belong to another product's UI. `npm run check` fails when the placeholder multiset differs from English; reordering is fine.

## Known false-positive warnings

`npm run check` matches English words without knowing their sense, so some warnings are expected and need no change. Keep the translation as is when the warning falls in one of these cases:

| Rule | Expected when the English means… | Example |
| ---- | -------------------------------- | ------- |
| `glossary:automation` | a generic "automation tool" or the macOS Automation permission, not Orca automations | `เครื่องมืออัตโนมัติ` |
| `glossary:delete` | a quoted UI label or telemetry event name kept in English (`Force Delete`) | `คลิก Force Delete แล้ว` |
| `glossary:fetch` | load or download data (issues, usage, a web page, a secret), not `git fetch` | `โหลดเพิ่ม`, `ดึง schema` |
| `glossary:file` | the verb "file a request", or a product name | `ส่งคำขอฟีเจอร์` |
| `glossary:folder` | the product name `Task Folder` | `Task Folder` |
| `glossary:issue` | a problem, not a GitHub/Linear issue | `ปัญหาเครือข่าย` |
| `glossary:label` | a UI text label or a display name, not an issue/PR label | `ป้ายเมนู`, `ชื่อที่แสดง` |
| `glossary:project` | a placeholder value (`my-project`) or an English UI path | `my-project` |
| `glossary:prompt` | a permission dialog, a notice or an input field, not an LLM prompt | `ข้อความถามจาก macOS` |
| `glossary:remove` | remove words from dictated text (`ตัด`) or undo a state (unpin), not take an item out of a list | `ตัดคำเติม`, `เลิกปักหมุด` |
| `glossary:session` | an English UI path or identifier (`Manage Sessions`) | `Manage Sessions` |
| `glossary:settings` | another product's UI name (`System Settings`), or wording that reads better without it | `System Settings` |
| `glossary:shortcut` | a launcher or entry point (`ทางลัด`), not a keyboard shortcut (`ปุ่มลัด`) | `ทางลัด Orca Mobile` |
| `style:lowercase-terms` | a product name, sentence start or another app's UI (`Terminal`, `Issue Type`) | `เรียกใช้ใน Terminal` |

Any other warning is a real finding: fix the translation or the glossary.

## Button vs status

English reuses one word for an action and a state. Thai needs different words:

| English             | Button (action) | Status / badge (state) |
| ------------------- | --------------- | ---------------------- |
| Open                | เปิด             | เปิดอยู่                 |
| Close / Closed      | ปิด              | ปิดแล้ว                  |
| Archive / Archived  | เก็บถาวร         | เก็บถาวรแล้ว             |
| Draft               | บันทึกร่าง       | ฉบับร่าง                 |
| Merge / Merged      | merge           | merge แล้ว               |
| Run / Running       | รัน              | กำลังทำงาน               |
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
