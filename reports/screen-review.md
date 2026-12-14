# Screen review checklist (Thai pack on the real UI)

Maintained by hand. These are the screens and keys that a catalog check cannot judge: the same key shown as a button and as a status, settings paths that must match the label on screen, words for "you", sentences that Orca builds from several keys, and dates. Use this list for the first GUI pass, then tick the boxes and move real problems to `reports/upstream-key-splits.md` (key needs splitting) or fix them in `locales/th.json`.

- Pack state: 81.08% coverage (20,662 / 25,484) on branch `ohthanasak/orca-thai-pack-phase2`.
- Source checked: stablyai/orca `b08a362` (same commit as `reports/shared-keys.md`).
- "How to reach" comes from the Orca source layout and has not been driven yet. Correct it on the first pass if a path is wrong.
- Set up first: install the pack and switch the UI language to Thai. Keep a second Orca window in English to compare.

Size: **50 checklist items** in sections 1–5, plus **777 per-key action/state words** (Appendix A, grouped by screen area) and **133 date-bearing keys** (Appendix B).

## 1. Shared button/status keys

One English word can be an action or a state (Open = เปิด or เปิดอยู่). A language pack cannot split a key, so one Thai wording must fit every place the key is used.

### 1a. Translated action/state words: confirm on screen

| # | check | keys (Thai now) | how to reach |
|---|---|---|---|
| [ ] 1.1 | `common.new` is used in 3 places as **สร้างใหม่**. It must read as a button in every place, not as a "new" badge. | `common.new`, `auto.components.sidebar.SidebarNav.c86d83b5c3` | Left sidebar "New" button; new-workspace menus |
| [ ] 1.2 | **Done** has two renderings: เสร็จสิ้น (button in the Linear skill prompt) and เสร็จแล้ว (status). Check the button really is a button. | `auto.components.sidebar.LinearAgentSkillSetupPrompt.done` vs `auto.components.sidebar.workspaceBoardStatus.done` | Sidebar → Linear skill setup prompt; workspace board status column |
| [ ] 1.3 | Workspace board status **Review** = รอ review, but the toast action **Review** = review. Check that the toast reads as an action. | `auto.components.sidebar.workspace.status.409528031f`, `auto.components.sidebar.preserved.branch.batch.toast.review` | Workspace board columns; delete several workspaces with preserved branches → toast |
| [ ] 1.4 | Dashboard filters: **Open** = เปิดอยู่, **Merged** = merge แล้ว, **Draft** = ฉบับร่าง. They are filter chips, so they must read as states. | `dashboardPopout.filters.review.*` | Dashboard pop-out → review filters |
| [ ] 1.5 | **Close** = ปิด (button) next to **Closed** = ปิดแล้ว (group header). Check they are not mixed up in the worktree list groups. | `common.close`, `auto.components.sidebar.worktree.list.groups.682ed5d551` | Sidebar worktree list grouped by PR state |
| [ ] 1.6 | **Pin** / **Unpin** / **Pinned** (ปักหมุด / เลิกปักหมุด / ปักหมุดแล้ว) in the context menu, the kanban card and the drop target. | `auto.components.sidebar.WorktreeContextMenu.*`, `WorkspaceKanbanCard.cefae8983e`, `WorkspaceKanbanPinDropTarget.8fae2d0862` | Right-click a worktree; kanban view |
| [ ] 1.7 | **Connect** / **Disconnect** / **Disconnected** for hosts (เชื่อมต่อ / ตัดการเชื่อมต่อ / ตัดการเชื่อมต่อแล้ว). | `auto.components.sidebar.SshTargetRow.75ad429b5d`, `HostSectionHeaderMenu.59b553e2aa`, `WorktreeList.hostDisconnected` | Sidebar host header ⋯ menu with an SSH host |
| [ ] 1.8 | **Idle** / **Running** / **Waiting** / **Blocked** agent states (ว่าง / กำลังทำงาน / รออยู่ / ถูกบล็อก). Check they fit the small agent rows. | `sidebar.agentSummary.state.*`, `auto.components.sidebar.titleDerivedAgentRows.*` | Sidebar worktree card with agents running |
| [ ] 1.9 | Search keywords keep the English word for matching: `hidden ซ่อนอยู่`, `hide ซ่อน`, `show แสดง`. Check they never appear as visible labels. | `sidebar.hiddenProjects.keyword*` | Sidebar → hidden projects search |

### 1b. Untranslated action/state words: translate per key on screen

`node scripts/tm.mjs export --ambiguous --limit 5000` lists **777** keys whose English is a short action/state word. The tool never spreads these by English text, so each one needs its own Thai after it has been seen on screen. Appendix A groups them by screen and says how to reach each one.

- [ ] 1.10 Go through Appendix A area by area (A1 Settings 208, A2 Bots 84, A3 Chat UI 67 …). For each key decide button or state, then add it to `work/keys.th.txt` (`<key>\t<Thai>`) and run `node scripts/tm.mjs apply`.
- [ ] 1.11 Where one key is shown as both a button and a state, log it in `reports/upstream-key-splits.md` (empty so far).

## 2. UI path names

A path in a message must match the label on screen word for word, or the reader cannot follow it.

| # | check | Thai now | how to reach |
|---|---|---|---|
| [ ] 2.1 | **Remote Orca Servers.** Fixed in the pack: the nav label `auto.hooks.useSettingsNavigationMetadata.de0c2907a1`, the pane heading and all 17 messages that quote the name now say เซิร์ฟเวอร์ Orca ระยะไกล. Check that the nav, the heading and one message match. 6 keys (`runtime.remoteServerPairingErrors.*`) are still untranslated. | mixed | Settings → Remote Orca Servers; status bar host row → "server replaced" explanation |
| [ ] 2.2 | **Home = แชตหลัก.** The bot tab title, the item tab, the skills source kind and the emulator toolbar are all แชตหลัก, and 13 keys contain the word. Check that the bot tab reads แชตหลัก. Also check `settings.bots.agentModelDescription` and `settings.bots.permissionsDescription`, which still contain the English word Home. | แชตหลัก | Bots → open a bot → first tab |
| [ ] 2.3 | **Who can ask = ผู้ที่ถามได้.** All translatable keys are done. `bots.github.setup.whoCanAsk` and `bots.access.whoCanAsk` are Orca protected copy (`source/protected-copy-keys.json`), so Orca shows its own English there and the pack cannot change it. Check the mix of ผู้ที่ถามได้ and "Who can ask" in bot setup. | ผู้ที่ถามได้ | Bots → bot settings → access; Bots → GitHub setup |
| [ ] 2.4 | **Session History = ประวัติเซสชัน.** All 17 keys are translated. Check that the right-sidebar tab label reads ประวัติเซสชัน and that the scan-issue and drag-and-drop messages match it. | ประวัติเซสชัน | Worktree → right sidebar → Session History tab |
| [ ] 2.5 | **Agent Session Search** pane = การค้นหาเซสชันของ agent (pane title `sessionHistory.settings.title`, plus the link in the feature tip). Check the nav label matches. | การค้นหาเซสชันของ agent | Settings → Agent Session Search; feature tip after enabling search |
| [ ] 2.6 | **AI Provider Accounts.** The settings nav label is untranslated, so `accounts.claude.switchSessions.dontAskAgainHint` keeps "การตั้งค่า → AI Provider Accounts". If the nav label gets translated, update this hint too. Other messages say การตั้งค่า → บัญชี: check whether that is the same pane. | mixed | Settings → AI Provider Accounts; switch Claude account with running sessions → dialog |
| [ ] 2.7 | Settings → agent (lowercase, glossary) appears in 6 messages. Check the nav label is "agent" too. | การตั้งค่า → agent | Settings nav |
| [ ] 2.8 | Other paths written this round: การตั้งค่า → เสียง, → มือถือ, → บัญชี Orca, → ขั้นสูง → เครือข่าย, → ปุ่มลัด, → Chat UI, › git, and ความช่วยเหลือ > สำรวจ Orca. Check each against its nav label. "Runtime Environments → แชร์เซิร์ฟเวอร์ Orca นี้" (mobile-scope pairing message in `auto.store`) uses an older pane name: check it still exists. | as listed | Settings nav; Help menu |
| [ ] 2.9 | Button names quoted inside messages: “จากไฟล์…” (cookie import), Full Disk Access, Pair Desktop (Orca Mobile app, stays English), "Share this computer", "Forget…", "Stop…". Check each quote matches the real button label. | as listed | Browser → import cookies; Settings → มือถือ; Remote Orca Servers ⋯ menu |

## 3. "You" as ผู้ใช้

The glossary forbids คุณ. A bare "You" (author or actor) becomes ผู้ใช้, and sentences addressed to the reader use neutral wording (61 sentences say ผู้ใช้).

| # | check | keys | how to reach |
|---|---|---|---|
| [ ] 3.1 | Author label "You" = ผู้ใช้ in comments and session rows. Check that a list such as "ผู้ใช้ · Claude · ผู้ใช้" still reads naturally. | `auto.components.issueComments.you`, `auto.components.right.sidebar.AiVaultSessionRow.userRole`, `AiVaultSessionDetails.userRole` | Tasks → GitHub issue with own comment; Session History row |
| [ ] 3.2 | Bot activity and filters: ผู้ใช้ as actor ("ผู้ใช้ ย้ายรายการนี้ไปที่ …"). | `bots.items.activity.you`, `bots.items.assignee.you`, `bots.chats.filter.you`, `bots.groups.you`, `automations.botEvents.you` | Bots → items → activity log; chats filter |
| [ ] 3.3 | Chat and dashboard: `components.native-chat.connectorAsker.you`, `dashboardPopout.card.you`, `bots.googleSetup.progress.you`, `bots.discord.whoCanAsk.you`. | as listed | Chat UI connector prompt; dashboard card; bot Google/Discord setup |
| [ ] 3.4 | Protected copy (Orca always shows English): `bots.slack.setup.preview.you`, `bots.discord.setup.preview.you`, `bots.whoCanAsk.you`. "You" will appear next to ผู้ใช้ elsewhere; it cannot be fixed in the pack. | as listed | Bots → Slack / Discord setup preview |
| [ ] 3.5 | Sentences with "your" rewritten neutrally (for example "commit ของผู้ใช้ยังอยู่บน {{value0}}" in local base sync). Check they do not sound like they talk about a third person. | `auto.store.slices.worktrees.*` sync messages | Create a workspace when local main has local-only commits → sync toast |

## 4. Sentences built from split fragments

Orca puts these keys side by side in code, so the Thai must work in Orca's English word order.

| # | check | keys (Thai now) | how to reach |
|---|---|---|---|
| [ ] 4.1 | ExternalAutomationManagers empty state: `No` + `{provider}` + `automations found.` → "ไม่พบรายการจาก OpenClaw ในระบบอัตโนมัติ". Check the reading and the spaces around the provider name. | `auto.components.automations.ExternalAutomationManagers.3d58d5b67d` (ไม่พบรายการจาก), `.5524365227` (OpenClaw), `.6da3bfba4b` (ในระบบอัตโนมัติ) | Automations → External automations, with an OpenClaw manager connected that has no jobs |
| [ ] 4.2 | Job row `next` + date: "ถัดไป {date} · provider / target". | `...ExternalAutomationManagers.20fd7a3a15` (ถัดไป) | Same screen, a manager with jobs |
| [ ] 4.3 | Job row `Last` + date: Orca adds **no space** between the key and the date, and the English "Last" has none either, so "ล่าสุด14 ธ.ค. 2569" appears glued in every language. Logged as an upstream fix in `reports/upstream-key-splits.md`; confirm on screen. | `...ExternalAutomationManagers.5820648765` (ล่าสุด) | Same screen, wide window (column hidden below the md breakpoint) |
| [ ] 4.4 | Feature wall demo fragments: "เพิ่มกรณีทดสอบ coverage สำหรับ" + code + "ที่ถูกตัดทอนก่อน merge"; "“เมื่อ agent ใน" + chip + "X ทำงานเสร็จ ให้ส่งงานตรวจทานไปให้”"; "บานหน้าต่างเดิม:" + keys + "แบ่งไปทางขวา ·" + "แบ่งลงล่าง"; markdown hints "พิมพ์" … "ตัวหนา ·" … "สำหรับบล็อก ·". | `auto.components.feature.wall.*` | ความช่วยเหลือ → สำรวจ Orca → each workflow card animation |
| [ ] 4.5 | Antigravity sign-in: `Sign in with` + account-type picker → "ลงชื่อเข้าใช้ด้วย [บัญชี Google ▾]". | `accounts.antigravity.*` | Settings → AI Provider Accounts → Antigravity → sign in |
| [ ] 4.6 | Usage meters in the feature wall: "ใช้ไป 29% (5 ชั่วโมง)", "รีเซ็ตใน 4 วัน 3 ชั่วโมง". Check they fit the narrow meter. | `auto.components.feature.wall.*` usage card | ความช่วยเหลือ → สำรวจ Orca → accounts card |

## 5. Dates (พ.ศ. check)

**How Orca formats dates.** Orca passes the pack's declared tag to `Intl` (`getIntlLocale()` → `orca-plugin.json` `"locale": "th"`). With `th`, `Intl` uses the **Buddhist calendar**. Measured with Node 24:

| tag | `dateStyle: medium` | `toLocaleString` | relative |
|---|---|---|---|
| `th` (current) | 14 ธ.ค. 2569 | 14/12/2569 16:05:00 | 3 วันที่ผ่านมา |
| `th-TH-u-ca-gregory` | 14 ธ.ค. 2026 | 14/12/2026 16:05:00 | 3 วันที่ผ่านมา |

- [ ] 5.1 **Owner decision:** keep พ.ศ. (`th`, the Thai default). A ค.ศ. tag is **not** possible today: Orca's manifest schema rejects `th-TH-u-ca-gregory`, because its locale regex needs every subtag to be 2–8 characters and `u` is 1 (`src/shared/plugins/contributions/plugin-content-pack-contributions.ts:44`). If it were accepted, the full tag would reach `Intl`: the registry keeps `contribution.locale` unchanged (`src/main/plugins/contributions/plugin-language-pack-registry.ts:121`) and `getIntlLocale()` formats with `pack.locale` (`src/renderer/src/i18n/i18n.ts:185-189`). `pluginPackBaseLocale` drops the `-u-` extension (`src/shared/plugins/artifacts/plugin-language-pack-artifact.ts:67-75`), but only for the internal i18next resource ID and plural rules. So ค.ศ. needs an upstream change. `th-TH` passes but still gives 2569.
- [ ] 5.2 `Intl` month abbreviations end in a dot (ธ.ค.). The no-final-period rule applies to the pack's own text, not to `Intl` output. Check a date at the end of a sentence still looks right.
- [ ] 5.3 Mixed calendars: `getIntlLocaleForCopy` falls back to English when a key is untranslated, and some places hard-code `en-US` (Skills catalog, skill install risk, skill share names and shared links). So "ติดตั้งเมื่อ Dec 14, 2026" can sit next to a พ.ศ. date. Note every mix you see.

Where to look. These areas format dates with the UI locale:

| # | area | how to reach |
|---|---|---|
| [ ] 5.4 | Automations run history and next/last run | Left sidebar → Automations → open an automation → runs; External automations rows |
| [ ] 5.5 | Bots: closed on, snoozed until, waits until, next look, last tidied, ran at | Bots → open a bot → items, chats (closed), settings page |
| [ ] 5.6 | Bots Slack / Discord setup timestamps | Bots → add Slack / Discord |
| [ ] 5.7 | Stats & Usage: daily chart axis, "ติดตามตั้งแต่ {{value0}}", share card | Stats & Usage page (สถิติและการใช้งาน) |
| [ ] 5.8 | Status bar usage and accounts: "รีเซ็ตใน …", "อ่านล่าสุด {{time}}", resource monitor | Bottom status bar → usage popover; accounts popover |
| [ ] 5.9 | AI Provider Accounts: last signed in, expired {{date}} (Antigravity) | Settings → AI Provider Accounts |
| [ ] 5.10 | Right sidebar: source control history, checks panel, Session History dates | Worktree → right sidebar tabs |
| [ ] 5.11 | Task page: Linear, GitLab, Jira, GitHub item dates | Left sidebar → Tasks → each provider |
| [ ] 5.12 | Pull request page and GitHub / GitLab item dialogs | Open a PR page; Tasks → open an issue |
| [ ] 5.13 | GitHub Projects roadmap (date columns) | Tasks → GitHub Projects → roadmap view |
| [ ] 5.14 | Editor: CSV date cells, conflict review "snapshot captured at", check details | Open a CSV; open a file with conflicts |
| [ ] 5.15 | Browser history and cookie refresh rows ("refreshed / imported {{date}}") | Browser tab → history; Settings → Browser → profiles |
| [ ] 5.16 | Settings: Updates, About status, Terminal, Repository, Mobile paired devices, Remote servers, Developer permissions, Workspace cleanup | Settings → each pane |
| [ ] 5.17 | Crash report dialog, update card, plugins page | Crash report dialog (after a crash); update-available card; plugins page |
| [ ] 5.18 | Chat UI: message time ("เมื่อวาน"), automation run cards, usage-limit auto-continue time | Chat UI conversation; a chat started by an automation; hit a usage limit |
| [ ] 5.19 | Terminal tab titles and quick commands (time stamps) | Terminal pane title; quick commands panel |

Appendix B lists the 133 keys that carry a date or time placeholder, with the current Thai.

---

## Appendix A: action/state keys by screen

Generated from `node scripts/tm.mjs export --ambiguous --limit 5000` (777 keys). "Used in" paths are relative to `src/renderer/src/` in stablyai/orca `b08a362`.

| # | area | how to reach | keys | words |
|---|---|---|---|---|
| A1 | `components/settings` | Settings → the pane named in the file path | 208 | Active, Approve, Approved, Archive, Archived, Block, Blocked, Cancel, Close, Connect, Connected, Default, Disabled, Disconnect, Disconnected, Done, Enable, Error, Failed, Hidden, Hide, Inactive, Install, Installed, Merged, Offline, Open, Paused, Pinned, Queued, Read, Ready, Resume, Review, Running, Running…, Save, Saved, Show, Skip, Star, Starred, Stop, Stop…, Update, Updated, Update…, Waiting, active, approve, archive, block, close, complete, connect, connected, default, disable, disabled, disconnect, done, draft, enable, enabled, error, hide, idle, install, installed, merged, mute, new, offline, open, pin, pinned, publish, queue, review, run, running, save, show, skip, star, stop, unread, update, waiting |
| A2 | `components/bots` | Bots → open a bot (tabs: แชตหลัก, items, settings) | 84 | Active, Cancel, Canceled:, Cancelled, Close, Completed, Connected, Default, Disconnect, Disconnected, Done, Done:, Enabled, Failed, Hide, Idle, New, Offline, Open, Pause, Paused, Queued, Ready, Resume, Review, Review…, Running, Save, Show, Skip, Skipped, Stop, Stopped, Unread, Update, Waiting, Waiting… |
| A3 | `components/native-chat` | Open any agent in Chat UI (Settings → Chat UI on) and run a turn | 67 | Approved, Cancel, Cancelled, Close, Closed, Completed, Connected, Disabled, Done, Error, Failed, Hide, Idle, Install, Merged, New, Open, Pause, Paused, Pending, Queue, Queued, Read, Resolved, Resume, Review, Running, Save, Show, Skipped, Stop, Stopped, Update, Waiting, blocked, completed, done, failed, idle, paused, stopped, waiting |
| A4 | `components/right-sidebar` | Open a worktree → right sidebar (source control, checks, Session History) | 35 | Blocked, Cancel, Close, Closed, Completed, Draft, Enable, Error, Hide, Merge, Merged, Open, Pending, Published, Queue, Resolve, Resolved, Save, Stop, Sync, approved, closed, draft, merged, open |
| A5 | `components/browser-pane` | Open a browser tab in a worktree | 33 | Cancel, Canceled, Cancelled, Close, Closed, Default, Done, Draft, Failed, Merged, New, Open, Save, Show, Stop, Update |
| A6 | `components/skills` | Left sidebar → Skills | 25 | Cancel, Close, Done, Install, Installed, New, Show, Skipped, Update, Updated |
| A7 | `components/automations` | Left sidebar → Automations (incl. External automations) | 22 | Active, Cancel, Connected, Done, Enabled, Failed, Pause, Paused, Queued, Resume, Run, Save, Skipped |
| A8 | `components/status-bar` | Bottom status bar (usage, accounts, resources, host status) | 21 | Active, Busy, Cancel, Connect, Connected, Disconnect, Disconnected, Failed, Inactive, Open, Resume, Review, Show, Updated |
| A9 | `components/feature-wall` | Help → Explore Orca (ความช่วยเหลือ → สำรวจ Orca) | 18 | Cancel, Close, Completed, Done, Installed, OPEN, Open, Read, Running, Save, Updated, open |
| A10 | `components/task-page` | Left sidebar → Tasks (Linear / Jira / GitHub / GitLab) | 17 | Cancel, Close, Closed, Done, Draft, Merge, Merged, Open, Resume, Save, Updated, connected, disconnected, save |
| A11 | `components/editor` | Open a file in a worktree (diff, conflicts, CSV, notebook) | 15 | Cancel, Close, Completed, Failed, Merge, Pending, Resolved, Save, Skipped |
| A12 | `components/integrations` | Settings → Integrations | 13 | Cancel, Close, Connect, Connected, Disconnect, Save |
| A13 | `components/activity` | Left sidebar → Activity / inbox | 13 | Blocked, Cancel, Done, Failed, Idle, Offline, Open, Read, Unread |
| A14 | `components/github` | Worktree with a GitHub PR → PR checks and status | 12 | Blocked, Cancel, Closed, Draft, Merge, Merged, Open, Queued, Show |
| A15 | `components/github-project` | Tasks → GitHub Projects view | 10 | Cancel, Close, Completed, Draft, Pin, Pinned, Save |
| A16 | `components/tab-bar` | Tab bar at the top of a worktree (right-click a tab) | 10 | Close, Hidden, Hide, Mute, Pin, Run, Show, Unpin |
| A17 | `components/new-workspace` | Sidebar → New workspace dialog | 8 | Cancel, Closed, Connect, Connected, Default, Merged, Open |
| A18 | `components/gitlab-item-dialog` | Tasks → GitLab → open an issue or MR | 8 | Approved, Cancel, Close, Hide, Merge, Resolve, Save, resolved |
| A19 | `components/pull-request-page` | Open a pull request page from Tasks or the right sidebar | 8 | Cancel, Close, Closed, Completed, Open, Review, Save, resolved |
| A20 | `components/agent` | Agent launch menus (new agent, agent settings previews) | 7 | Blocked, Default, Done, Failed, Idle, Install |
| A21 | `components/github-item-dialog` | Tasks → GitHub → open an issue or PR | 7 | Cancel, Close, Closed, Completed, Open, Save, resolved |
| A22 | `components/workspace-cleanup` | Settings → Workspace cleanup | 7 | Done, Idle, Merged, Pinned, Review, Show, Waiting |
| A23 | `components/feature-tips` | Feature tip cards (shown after updates; Settings → Chat UI / Session search) | 7 | Closed, Done, Idle, New, Open, Running |
| A24 | `components/emulator-pane` | Mobile Emulator pane in a worktree | 7 | Connect, Connected, Done, Hide, Running, Stopped |
| A25 | `src/main` | Open the component named in the file path | 7 | Cancel, Connect, Disabled, Disconnect, Enabled, failed, stopped |
| A26 | `components/mobile` | Settings → มือถือ (pair a phone) | 6 | Active, Cancel, Disconnected, Done, Pinned, Ready |
| A27 | `components/sidebar` | Left sidebar (worktree list, host rows) | 4 | Cancel, Failed, Open, Pending |
| A28 | `components/terminal-pane` | A terminal pane in a worktree | 4 | Close, Connect, Resume |
| A29 | `components/diff-comments` | Open the component named in the file path | 4 | Cancel, Open, Save |
| A30 | `components/native-chat-recovery` | Open the component named in the file path | 4 | Close, Open, Resume, Stopped |
| A31 | `components/dashboard` | Dashboard pop-out | 4 | Close, Closed, Done, Idle |
| A32 | `lib/workspace` | Open the component named in the file path | 4 | Active, Done, Failed, Inactive |
| A33 | `src/shared` | Open the component named in the file path | 4 | Canceled, Closed, Done, Waiting |
| A34 | `components/agent-cli-update` | Open the component named in the file path | 4 | Close, Open, Queued, Update |
| A35 | `store/slices` | Open the component named in the file path | 3 | Close, Disable, Sync |
| A36 | `components/onboarding` | First-run onboarding (fresh profile) | 3 | Connected, Hide, Skip |
| A37 | `components/worktree-creation` | Open the component named in the file path | 3 | Cancel, fail |
| A38 | `components/ssh-authentication` | Open the component named in the file path | 3 | Cancel, Connect, Unlock |
| A39 | `components/provider-accounts` | Open the component named in the file path | 3 | Cancel, Idle, Save |
| A40 | `components/wsl-move` | Open the component named in the file path | 3 | Cancel, Close, Done |
| A41 | `components/languages` | Open the component named in the file path | 3 | Close, Done, Install |
| A42 | `web/pairing` | Open the component named in the file path | 2 | Connect, Hide |
| A43 | `components/file-actions` | Open the component named in the file path | 2 | Close, Open |
| A44 | `components/maintenance` | Open the component named in the file path | 2 | New:, Update |
| A45 | `components/worktree-jump` | Open the component named in the file path | 2 | Close, Open |
| A46 | `components/ui` | Open the component named in the file path | 2 | Cancel, Close |
| A47 | `components/terminal-quick-commands` | Open the component named in the file path | 2 | Cancel, Save |
| A48 | `components/stats` | Open the component named in the file path | 2 | Enable, Enabled |
| A49 | `components/shared` | Open the component named in the file path | 2 | Cancel, Done |
| A50 | `components/floating-terminal` | Open the component named in the file path | 2 | Enable, Installed |
| A51 | `components/dictation` | Open the component named in the file path | 2 | Cancel, Install |
| A52 | `components/artifacts` | Open the component named in the file path | 2 | Close, Updated |
| A53 | `components/managed-runtime` | Open the component named in the file path | 2 | Cancel, Update |
| A54 | `components/wsl-drive-project` | Open the component named in the file path | 2 | Cancel |
| A55 | `runtime/hosts` | Open the component named in the file path | 2 | Connected, Disconnected |
| A56 | `runtime/window-ownership` | Open the component named in the file path | 2 | Show |
| A57 | `lib/browser` | Open the component named in the file path | 1 | Cancel |
| A58 | `app-shell/chrome` | Open the component named in the file path | 1 | Close |
| A59 | `components/macos-permissions` | Open the component named in the file path | 1 | Close |
| A60 | `(no static usage)` | Open the component named in the file path | 1 | Connected |
| A61 | `components/runtime-access` | Open the component named in the file path | 1 | Cancel |
| A62 | `components/ssh-host-recovery` | Open the component named in the file path | 1 | Cancel |
| A63 | `lib/files` | Open the component named in the file path | 1 | Open |
| A64 | `components/dismiss` | Open the component named in the file path | 1 | Cancel |
| A65 | `components/orca-profiles` | Open the component named in the file path | 1 | Cancel |
| A66 | `components/plugins` | Open the component named in the file path | 1 | Installed |
| A67 | `ssh/ssh-connect-verb.ts:23` | Open the component named in the file path | 1 | Connect |
| A68 | `components/agent-session-continuation` | Open the component named in the file path | 1 | Cancel |
| A69 | `components/contextual-tours` | Open the component named in the file path | 1 | New |
| A70 | `components/tab-group` | Open the component named in the file path | 1 | New |
| A71 | `lib/agent-session` | Open the component named in the file path | 1 | active |
| A72 | `components/sparse` | Open the component named in the file path | 1 | Cancel |
| A73 | `lib/provider-accounts` | Open the component named in the file path | 1 | Review |
| A74 | `lib/orchestration-session-worker-status.ts:119` | Open the component named in the file path | 1 | Idle |
| A75 | `src/cli` | Open the component named in the file path | 1 | Open |

<details><summary>A1 <code>components/settings</code> (208)</summary>

| key | English | used in |
|---|---|---|
| `browser.profileCookieClear.cancel` | Cancel | `components/settings/browser/profiles/use-profile-cookie-clear.ts:139` |
| `settings.browser.memorySaver.searchKeywords.idle` | idle | `components/settings/browser/browser-memory-saver-search.ts:16` |
| `settings.agents.cliUpdateCheck.keywordUpdate` | update | `components/settings/agents/behavior/agent-cli-update-check-copy.ts:26` |
| `settings.agents.save` | Save | `components/settings/agents/launch/HostAgentEnvironmentEditor.tsx:106` |
| `settings.ssh.status.disconnected` | Disconnected | `components/settings/ssh/targets/SshTargetCard.tsx:35` |
| `settings.ssh.status.connected` | Connected | `components/settings/ssh/targets/SshTargetCard.tsx:47` |
| `settings.general.search.keywords.star` | star | `components/settings/general/general-search.ts:290` |
| `settings.general.search.keywords.update` | update | `components/settings/general/general-search.ts:279` |
| `settings.editor.remoteJsonSchemasKeywordOffline` | offline | `components/settings/editor/EditorJsonSchemasSetting.tsx:30` |
| `settings.bots.cancel` | Cancel | `components/settings/bots/BotMemoryList.tsx:165` |
| `settings.bots.tidyUp.review` | Review | `components/settings/bots/BotTidyUpSection.tsx:174` |
| `settings.bots.saved` | Saved | `components/settings/bots/BotSoulEditor.tsx:162` |
| `settings.bots.soulRead` | Read | `components/settings/bots/BotSoulEditor.tsx:187` |
| `settings.editorKeybindings.default` | Default | `components/settings/editor/EditorKeybindingsSetting.tsx:45` |
| `settings.uninstall.host.connected` | Connected | `components/settings/advanced/uninstall/OrcaUninstallHostRows.tsx:82` |
| `settings.uninstall.status.done` | Done | `components/settings/advanced/uninstall/OrcaUninstallStatus.tsx:54` |
| `settings.notifications.dockUnreadBadge.search.unread` | unread | `components/settings/notifications/notifications-search.ts:284` |
| `settings.automaticUpdates.modeAuto` | Install | `components/settings/updates/automatic-updates-copy.ts:25`<br>`components/settings/updates/updates-search.ts:61` |
| `settings.mcpServers.found.open` | Open | `components/settings/mcp-servers/McpServerRows.tsx:283` |
| `settings.about.star.starred` | Starred | `components/settings/general/GeneralSupportSection.tsx:82` |
| `settings.about.servers.failed` | Failed | `components/settings/updates/RemoteServerAboutRow.tsx:135` |
| `settings.about.action.update` | Update | `components/settings/updates/GeneralRemoteServerUpdates.tsx:294`<br>`components/settings/updates/RemoteServerAboutRow.tsx:187`<br>`components/settings/updates/UpdateStatusRow.tsx:370` |
| `settings.about.channel.running` | Running | `components/settings/updates/ReleaseBuildPicker.tsx:204`<br>`components/settings/updates/ReleaseChannelSection.tsx:369` |
| `settings.about.status.blocked` | Blocked | `components/settings/updates/UpdateStatusRow.tsx:94` |
| `settings.about.status.failed` | Failed | `components/settings/updates/UpdateStatusRow.tsx:103` |
| `settings.about.status.hide` | Hide | `components/settings/updates/UpdateStatusRow.tsx:234` |
| `settings.linkedAccounts.cancel` | Cancel | `components/settings/accounts/orca/LinkedAccountsList.tsx:157`<br>`components/settings/accounts/orca/LinkedAccountsList.tsx:99` |
| `settings.project.connectors.awsProfilePlaceholder` | default | `components/settings/repository/project/ProjectAwsProviderDialog.tsx:135` |
| `settings.project.connectors.disconnect` | Disconnect | `components/settings/repository/project/ProjectAwsProviderDialog.tsx:174`<br>`components/settings/repository/project/ProjectOnePasswordProviderDialog.tsx:174` |
| `settings.project.secrets.statusReady` | Ready | `components/settings/repository/project/ProjectSecretRow.tsx:149` |
| `settings.project.secrets.statusFailed` | Failed | `components/settings/repository/project/ProjectSecretRow.tsx:156` |
| `settings.project.secrets.providerDisconnected` | Disconnected | `components/settings/repository/project/ProjectSecretRow.tsx:119` |
| `auto.hooks.useSettingsNavigationMetadata.devSearchKeywordError` | error | `components/settings/navigation/settings-navigation-remote-sections.ts:264` |
| `auto.components.settings.AccountsPane.73ea15f24b` | Saved | `components/settings/accounts/usage/accounts-pane-minimax-credentials.tsx:168`<br>`components/settings/accounts/usage/accounts-pane-minimax-credentials.tsx:297`<br>`components/settings/accounts/usage/accounts-pane-opencode-credentials.tsx:88` |
| `auto.components.settings.AccountsPane.590a3130f9` | Save | `components/settings/accounts/usage/accounts-pane-minimax-credentials.tsx:219`<br>`components/settings/accounts/usage/accounts-pane-minimax-credentials.tsx:330`<br>`components/settings/accounts/usage/accounts-pane-opencode-credentials.tsx:113` |
| `auto.components.settings.AccountsPane.codexLoginLinkOpen` | Open | `components/settings/accounts/codex/CodexLoginLinkNotice.tsx:35` |
| `auto.components.settings.AgentsPane.02e0143be5` | Installed | `components/settings/agents/launch/AgentDetectionCatalog.tsx:105` |
| `auto.components.settings.AgentsPane.f95b5c79b8` | Install | `components/settings/agents/launch/AgentCatalogRow.tsx:273` |
| `auto.components.settings.AppearancePane.leftSidebarAppearance.default` | Default | `components/settings/appearance/LeftSidebarAppearanceSetting.tsx:52` |
| `auto.components.settings.AutoRenameBranchFromWorkSetting.ec3e0c388e` | Save | `components/settings/source-control/AutoRenameBranchFromWorkSetting.tsx:281` |
| `auto.components.settings.AutoRenameBranchFromWorkSetting.40e7be7850` | Saved | `components/settings/source-control/AutoRenameBranchFromWorkSetting.tsx:249` |
| `auto.components.settings.BrowserHomePageSetting.d4ddcd0056` | Save | `components/settings/browser/BrowserHomePageSetting.tsx:77` |
| `auto.components.settings.BrowserPane.81ff774667` | Cancel | `components/settings/browser/profiles/BrowserNewProfileDialog.tsx:92` |
| `auto.components.settings.BrowserPane.4399c77caa` | Default | `components/settings/browser/profiles/BrowserSessionCookiesSection.tsx:169`<br>`lib/browser/profiles/browser-session-profile-label.ts:13` |
| `auto.components.settings.BrowserProfileRow.c29648fe5b` | Active | `components/settings/browser/profiles/BrowserProfileRow.tsx:125` |
| `auto.components.settings.CliSection.8671e406f0` | Cancel | `components/settings/cli/install/CliRegistrationDialog.tsx:78` |
| `auto.components.settings.ComputerUsePane.45f8e22c2e` | Open | `components/settings/computer-use/ComputerUsePane.tsx:388` |
| `auto.components.settings.ComputerUsePane.0c29da5805` | Ready | `components/settings/computer-use/ComputerUsePane.tsx:326` |
| `auto.components.settings.GeneralEditorSettingsSection.5a1ea6eaa2` | Hidden | `components/settings/editor/GeneralEditorSettingsSection.tsx:361` |
| `auto.components.settings.GeneralSupportSection.964acc6bb4` | Star | `components/settings/general/GeneralSupportSection.tsx:106` |
| `auto.components.settings.GhosttyImportModal.f96688b6bc` | Cancel | `components/settings/terminal/configuration/TerminalConfigImportModal.tsx:241` |
| `auto.components.settings.GhosttyImportModal.b7ddae600c` | Done | `components/settings/terminal/configuration/TerminalConfigImportModal.tsx:236` |
| `auto.components.settings.WarpThemeImportModal.cancel` | Cancel | `components/settings/terminal/themes/WarpThemeImportModal.tsx:293` |
| `auto.components.settings.KagiSessionLinkForm.d5c8b94c5b` | Save | `components/settings/browser/KagiSessionLinkForm.tsx:110` |
| `auto.components.settings.McpConfigFileRow.e720c139cd` | Open | `components/settings/repository/mcp/McpConfigFileRow.tsx:92` |
| `auto.components.settings.MobileEmulatorSettingsPane.a4f1c82d90` | Disabled | `components/settings/mobile/emulator/MobileEmulatorSettingsPane.tsx:54` |
| `auto.components.settings.MobileEmulatorSettingsPane.c6f3ea4f12` | Ready | `components/settings/mobile/emulator/MobileEmulatorSettingsPane.tsx:60` |
| `auto.components.settings.OpenAiTranscriptionSettingsRow.3b0ab3fc0b` | Connected | `components/settings/voice/OpenAiTranscriptionSettingsRow.tsx:87` |
| `auto.components.settings.OrchestrationPane.workerAutoReleaseKeywordClose` | close | `components/settings/orchestration/worker-auto-release-copy.ts:23` |
| `auto.components.settings.OrchestrationPane.coordinatorApprovalsKeywordApprove` | approve | `components/settings/orchestration/coordinator-approvals-copy.ts:36` |
| `auto.components.settings.OrchestrationSkillAgentCoverage.1e8f8d8fae` | Ready | `components/settings/orchestration/OrchestrationSkillAgentCoverage.tsx:104` |
| `auto.components.settings.PrivacyDiagnosticBundleControls.2ae9a6b63e` | Done | `components/settings/privacy/PrivacyDiagnosticBundleControls.tsx:77` |
| `auto.components.settings.RepositoryHooksSection.2b6356e744` | Saved | `components/settings/repository/hooks/RepositoryHookScriptSetting.tsx:82` |
| `auto.components.settings.RepositoryIconPicker.defaultIcon` | Default | `components/settings/repository/identity/RepositoryIconPicker.tsx:48` |
| `auto.components.settings.RepositoryPane.show` | Show | `components/settings/repository/worktrees/RepositoryWorktreeDefaultsSection.tsx:114`<br>`components/settings/repository/worktrees/RepositoryWorktreeDefaultsSection.tsx:86`<br>`components/settings/repository/worktrees/RepositoryWorktreeDefaultsSection.tsx:96` |
| `auto.components.settings.RepositoryPane.hide` | Hide | `components/settings/repository/worktrees/RepositoryWorktreeDefaultsSection.tsx:117`<br>`components/settings/repository/worktrees/RepositoryWorktreeDefaultsSection.tsx:87`<br>`components/settings/repository/worktrees/RepositoryWorktreeDefaultsSection.tsx:97` |
| `auto.components.settings.RepositorySourceControlAiEnablement.show` | Show | `components/settings/repository/source-control/RepositorySourceControlAiEnablement.tsx:26`<br>`components/settings/repository/source-control/RepositorySourceControlAiEnablement.tsx:73` |
| `auto.components.settings.RepositorySourceControlAiEnablement.hide` | Hide | `components/settings/repository/source-control/RepositorySourceControlAiEnablement.tsx:27`<br>`components/settings/repository/source-control/RepositorySourceControlAiEnablement.tsx:76` |
| `auto.components.settings.RuntimeEnvironmentsPane.serverConnected` | Connected | `components/settings/runtime-environments/catalog/runtime-environment-host-details.ts:204`<br>`components/settings/wsl/hosts/WslHostRow.tsx:57` |
| `auto.components.settings.RuntimeEnvironmentsPane.serverDisconnected` | Disconnected | `components/settings/runtime-environments/catalog/runtime-environment-host-details.ts:224` |
| `auto.components.settings.RuntimeEnvironmentsPane.disconnect` | Disconnect | `components/settings/runtime-environments/server-rows/runtime-server-row-menu.tsx:81` |
| `auto.components.settings.RuntimeEnvironmentsPane.connect` | Connect | `components/settings/runtime-environments/server-rows/runtime-server-row-menu.tsx:87`<br>`components/settings/runtime-environments/server-rows/runtime-server-row.tsx:288` |
| `auto.components.settings.RuntimeEnvironmentsPane.updateServer` | Update | `components/settings/runtime-environments/server-rows/runtime-server-list-header.tsx:81` |
| `auto.components.settings.RuntimePairingUrlGenerator.custom-cancel` | Cancel | `components/settings/runtime-environments/pairing/RuntimePairingGeneratorForm.tsx:260` |
| `auto.components.settings.SourceControlAiActionRecipeDefaults.d18d665e12` | Save | `components/settings/repository/source-control/RepositorySourceControlAiActionSaveControls.tsx:55`<br>`components/settings/source-control/SourceControlActionRecipeRow.tsx:295` |
| `auto.components.settings.SourceControlAiActionRecipeDefaults.9d3cc627f8` | Saved | `components/settings/repository/source-control/RepositorySourceControlAiActionSaveControls.tsx:26`<br>`components/settings/source-control/SourceControlActionRecipeRow.tsx:260` |
| `auto.components.settings.SshTargetCard.ec6543cee9` | Connect | `components/settings/ssh/targets/SshTargetCard.tsx:188` |
| `auto.components.settings.SshTargetCard.4c86f30877` | Disconnect | `components/settings/ssh/targets/SshTargetCard.tsx:174` |
| `auto.components.settings.SshTargetCard.18968ede9e` | Error | `components/settings/ssh/targets/SshTargetCard.tsx:56` |
| `auto.components.settings.SshTargetForm.fea9cb402e` | Cancel | `components/settings/ssh/targets/SshTargetForm.tsx:238` |
| `auto.components.settings.TerminalAppearanceSection.52854a5608` | Block | `components/settings/terminal/appearance/TerminalCursorAppearanceSection.tsx:62` |
| `auto.components.settings.TerminalAppearanceSection.4415beb958` | disabled | `components/settings/terminal/appearance/TerminalAdvancedTypographyControls.tsx:183` |
| `auto.components.settings.TerminalAppearanceSection.4e7d41a9f0` | enabled | `components/settings/terminal/appearance/TerminalAdvancedTypographyControls.tsx:182` |
| `auto.components.settings.TerminalPane.ddc72a4860` | default | `components/settings/terminal/terminal-default-shell-search.ts:21` |
| `auto.components.settings.WslCliRegistration.c6f6f89d7c` | Cancel | `components/settings/cli/install/WslCliRegistration.tsx:272` |
| `auto.components.settings.accounts.search.8b06729e0f` | active | `components/settings/accounts/accounts-claude-search.ts:17`<br>`components/settings/accounts/accounts-search.ts:103` |
| `auto.components.settings.agents.search.2814401339` | installed | `components/settings/agents/agents-search.ts:163` |
| `auto.components.settings.agents.search.d8f3a8b8a0` | default | `components/settings/agents/agents-search.ts:63`<br>`components/settings/agents/launch/default-agent-search.ts:15` |
| `auto.components.settings.agents.search.a6d594c17d` | install | `components/settings/agents/agents-search.ts:66` |
| `auto.components.settings.agents.search.2afd3b5858` | enable | `components/settings/agents/agents-search.ts:68` |
| `auto.components.settings.agents.search.60393e1b17` | disable | `components/settings/agents/agents-search.ts:69`<br>`components/settings/updates/updates-search.ts:57` |
| `auto.components.settings.agents.search.2e188c771c` | hide | `components/settings/agents/agents-search.ts:70`<br>`components/settings/general/general-search.ts:60` |
| `auto.components.settings.agents.search.87fffe6c20` | show | `components/settings/agents/agents-search.ts:71`<br>`components/settings/general/general-search.ts:59` |
| `auto.components.settings.agents.search.48f84d10f1` | running | `components/settings/agents/behavior/agent-awake-copy.ts:84` |
| `auto.components.settings.agents.search.13b20636a6` | waiting | `components/settings/agents/behavior/agent-status-hooks-copy.ts:25` |
| `auto.components.settings.agents.search.8599603496` | done | `components/settings/agents/behavior/agent-status-hooks-copy.ts:26` |
| `auto.components.settings.agents.search.skip` | skip | `components/settings/agents/agents-search.ts:270` |
| `auto.components.settings.appearance.search.ac79fe4a04` | show | `components/settings/appearance/appearance-sidebar-search.ts:134`<br>`components/settings/appearance/appearance-sidebar-search.ts:164`<br>`components/settings/appearance/appearance-sidebar-search.ts:182` |
| `auto.components.settings.appearance.search.648eeada79` | hide | `components/settings/appearance/appearance-search.ts:202`<br>`components/settings/appearance/appearance-sidebar-search.ts:133`<br>`components/settings/appearance/appearance-sidebar-search.ts:163`<br>`components/settings/appearance/appearance-sidebar-search.ts:181` |
| `auto.components.settings.appearance.search.showPinnedWorktreesInGroups.pinned` | pinned | `components/settings/appearance/appearance-sidebar-search.ts:86` |
| `auto.components.settings.appearance.search.tray.close` | close | `components/settings/appearance/appearance-system-presence-search.ts:28` |
| `auto.components.settings.browser.search.terminalLinkActions.disable` | disable | `components/settings/browser/routing/browser-terminal-link-action-search.ts:41` |
| `auto.components.settings.browser.search.5448f4097b` | default | `components/settings/browser/browser-search.ts:45`<br>`components/settings/browser/browser-search.ts:86`<br>`components/settings/editor/general-editor-search.ts:169` |
| `auto.components.settings.browser.use.search.e5a784bc54` | install | `components/settings/browser/use/browser-use-search.ts:27` |
| `auto.components.settings.commit.message.ai.search.181cdb0637` | open | `components/settings/source-control/commit-message-ai-search.ts:174` |
| `auto.components.settings.commit.message.ai.search.7e264b926b` | draft | `components/settings/source-control/commit-message-ai-search.ts:162` |
| `auto.components.settings.commit.message.ai.search.ee14a9e9f7` | enabled | `components/settings/source-control/commit-message-ai-search.ts:52` |
| `auto.components.settings.general.search.e4fb4516d0` | star | `components/settings/general/general-support-search.ts:13` |
| `auto.components.settings.general.search.f89a94773c` | update | `components/settings/updates/updates-search.ts:41`<br>`components/settings/updates/updates-search.ts:54`<br>`components/settings/updates/updates-search.ts:69` |
| `auto.components.settings.general.search.4dd5684836` | review | `components/settings/editor/general-editor-search.ts:211` |
| `auto.components.settings.general.search.4469b6fa4e` | save | `components/settings/editor/GeneralAutoSaveSetting.tsx:18` |
| `auto.components.settings.general.search.7e9b556873` | skip | `components/settings/general/general-confirmations-search.ts:101`<br>`components/settings/general/general-confirmations-search.ts:121`<br>`components/settings/general/general-confirmations-search.ts:61`<br>`components/settings/general/general-confirmations-search.ts:83` |
| `auto.components.settings.general.search.867dddea41` | pinned | `components/settings/general/general-confirmations-search.ts:10` |
| `auto.components.settings.general.search.5250cf0e48` | pin | `components/settings/general/general-confirmations-search.ts:11` |
| `auto.components.settings.general.search.afa37a34e1` | close | `components/settings/general/general-confirmations-search.ts:14` |
| `auto.components.settings.general.search.running_terminal` | running | `components/settings/general/general-confirmations-search.ts:36` |
| `auto.components.settings.general.search.close` | close | `components/settings/general/general-confirmations-search.ts:42` |
| `auto.components.settings.integrations.search.a626990bd2` | disconnect | `components/settings/integrations/integrations-search.ts:102`<br>`components/settings/integrations/integrations-search.ts:209`<br>`components/settings/integrations/integrations-search.ts:242` |
| `auto.components.settings.integrations.search.3c3d3d8ffa` | connect | `components/settings/accounts/accounts-search.ts:174`<br>`components/settings/integrations/integrations-search.ts:205`<br>`components/settings/integrations/integrations-search.ts:238`<br>`components/settings/integrations/integrations-search.ts:98` |
| `auto.components.settings.mobile.pane.search.dbccde3a60` | close | `components/settings/mobile/mobile-pane-search.ts:130` |
| `auto.components.settings.mobile.pane.search.7d01f93ec0` | connected | `components/settings/mobile/mobile-pane-search.ts:95` |
| `auto.components.settings.mobile.settings.search.648eeada79` | hide | `components/settings/mobile/mobile-settings-search.ts:76` |
| `auto.components.settings.mobile.settings.search.ac79fe4a04` | show | `components/settings/mobile/mobile-settings-search.ts:80` |
| `auto.components.settings.notifications.search.dd9d3e5f0f` | idle | `components/settings/notifications/notifications-search.ts:58` |
| `auto.components.settings.notifications.search.5f7472d3fb` | complete | `components/settings/notifications/notifications-search.ts:55` |
| `auto.components.settings.notifications.search.mute` | mute | `components/settings/notifications/notifications-search.ts:127` |
| `auto.components.settings.privacy.search.e8bc614a18` | disable | `components/settings/privacy/privacy-search.ts:98` |
| `auto.components.settings.quick.commands.search.2d8aff42be` | run | `components/settings/quick-commands/quick-commands-search.ts:56` |
| `auto.components.settings.repository.search.4c17787d7b` | archive | `components/settings/repository/hooks/repository-git-hooks-search-entries.ts:116` |
| `auto.components.settings.ssh.search.00d1fda01a` | new | `components/settings/ssh/ssh-search.ts:30` |
| `auto.components.settings.tasks.search.58cda6f9c0` | hide | `components/settings/tasks/tasks-search.ts:15` |
| `auto.components.settings.tasks.search.connect` | connect | `components/settings/tasks/tasks-search.ts:19` |
| `auto.components.settings.terminal.search.ee611ae238` | hide | `components/settings/terminal/appearance/TerminalWindowSection.tsx:203`<br>`components/settings/terminal/appearance/terminal-window-search.ts:86` |
| `auto.components.settings.terminal.search.f036794286` | active | `components/settings/terminal/TerminalInteractionSection.tsx:242`<br>`components/settings/terminal/appearance/terminal-pane-appearance-search.ts:123` |
| `auto.components.settings.terminal.search.015c82349f` | block | `components/settings/terminal/appearance/TerminalCursorAppearanceSection.tsx:39`<br>`components/settings/terminal/appearance/terminal-typography-search.ts:218` |
| `auto.components.settings.terminal.search.close_terminal` | close | `components/settings/terminal/appearance/terminal-pane-appearance-search.ts:98` |
| `auto.components.settings.terminal.search.running` | running | `components/settings/terminal/appearance/terminal-pane-appearance-search.ts:100` |
| `auto.components.settings.terminal.search.stop` | stop | `components/settings/terminal/appearance/terminal-pane-appearance-search.ts:105` |
| `auto.components.settings.ProjectWindowsRuntimeSetting.cancel` | Cancel | `components/settings/general/project-runtime/RuntimeChangeConfirm.tsx:20` |
| `auto.components.settings.ShortcutCommandBlock.3c83cd7d1c` | Disabled | `components/settings/shortcuts/ShortcutCommandBlock.tsx:215` |
| `auto.components.settings.ShortcutCommandBlock.6287677c37` | Enable | `components/settings/shortcuts/ShortcutCommandBlock.tsx:287` |
| `auto.components.settings.MobileEmulatorSdkStatus.c6f3ea4f12` | Ready | `components/settings/mobile/emulator/MobileEmulatorAvailabilityDetails.tsx:192` |
| `auto.components.settings.EphemeralVmRuntimesSection.running` | Running | `components/settings/virtual-machines/runtimes/EphemeralVmRuntimesSection.tsx:73` |
| `auto.components.settings.EphemeralVmRuntimesSection.failed` | Failed | `components/settings/virtual-machines/runtimes/EphemeralVmRuntimesSection.tsx:76` |
| `auto.components.settings.SourceControlActionRepoOverrideNote.review` | Review | `components/settings/source-control/SourceControlActionRepoOverrideNote.tsx:133` |
| `auto.components.settings.RemoteServerUpdateStatus.offline` | Offline | `components/settings/runtime-environments/updates/RemoteServerUpdateStatus.tsx:26` |
| `auto.components.settings.RemoteServerUpdateStatus.queued` | Queued | `components/settings/runtime-environments/updates/RemoteServerUpdateStatus.tsx:28` |
| `auto.components.settings.RemoteServerUpdateStatus.updated` | Updated | `components/settings/runtime-environments/updates/RemoteServerUpdateStatus.tsx:40` |
| `auto.components.settings.TaskSourceProviderCard.statusReady` | Ready | `components/settings/tasks/TaskSourceProviderCard.tsx:36` |
| `auto.components.settings.TaskSourceShowInTasksStep.show` | Show | `components/settings/tasks/TaskSourceShowInTasksStep.tsx:22` |
| `auto.components.settings.TaskSourceShowInTasksStep.hide` | Hide | `components/settings/tasks/TaskSourceShowInTasksStep.tsx:25` |
| `auto.components.settings.artifacts.keywordPublish` | publish | `components/settings/artifacts/artifacts-settings-search.ts:18` |
| `auto.components.settings.orcaAccount.connected` | Connected | `components/settings/accounts/orca/OrcaAccountSettingsPane.tsx:100`<br>`components/settings/accounts/orca/OrcaAccountSettingsPane.tsx:29` |
| `auto.components.settings.managedServers.row.update` | Update | `components/settings/wsl/hosts/WslHostDeferredUpdateButton.tsx:33`<br>`components/settings/wsl/hosts/WslHostDeferredUpdateButton.tsx:54` |
| `auto.components.settings.managedServers.row.stop` | Stop… | `components/settings/runtime-environments/managed-servers/managed-server-row-content.tsx:332` |
| `auto.components.settings.managedServers.pending.resume` | Resume | `components/settings/runtime-environments/server-rows/runtime-server-list.tsx:159` |
| `auto.components.settings.managedServers.access.cancelLink` | Cancel | `components/settings/runtime-environments/ssh-access/RuntimeSshAccessControl.tsx:90` |
| `auto.components.settings.managedServers.access.connect` | Connect | `components/settings/runtime-environments/ssh-access/RuntimeSshAccessControl.tsx:192` |
| `auto.components.settings.ZcodePlanAccountsSection.saved` | Saved | `components/settings/accounts/usage/ZcodePlanAccountsSection.tsx:302` |
| `auto.components.settings.ZcodePlanAccountsSection.save` | Save | `components/settings/accounts/usage/ZcodePlanAccountsSection.tsx:341` |
| `auto.components.settings.deltaMove.cancel` | Cancel | `components/settings/ssh/server-actions/SshHostDeltaMoveDialog.tsx:152` |
| `auto.components.settings.keepServer.cancel` | Cancel | `components/settings/ssh/server-actions/SshHostKeepServerVersionDialog.tsx:81` |
| `auto.components.settings.wslHosts.connect` | Connect | `components/settings/wsl/hosts/WslHostRow.tsx:226`<br>`components/settings/wsl/hosts/WslHostRow.tsx:254` |
| `auto.components.settings.restartServer.cancel` | Cancel | `components/settings/ssh/server-actions/SshHostRestartServerAction.tsx:89` |
| `auto.components.settings.serverList.cancel` | Cancel | `components/settings/runtime-environments/managed-servers/runtime-install-server-dialog.tsx:213`<br>`components/settings/runtime-environments/ssh-access/runtime-ssh-access-dialog.tsx:59` |
| `auto.components.settings.serverList.updateMenu` | Update… | `components/settings/runtime-environments/server-rows/runtime-server-row-menu.tsx:75` |
| `auto.components.settings.serverList.defaultChip` | Default | `components/settings/runtime-environments/pairing/runtime-share-computer-section.tsx:114`<br>`components/settings/runtime-environments/server-rows/runtime-server-row.tsx:340` |
| `auto.components.settings.serverList.done` | Done | `components/settings/runtime-environments/pairing/runtime-share-computer-section.tsx:209` |
| `auto.components.settings.serverList.close` | Close | `components/settings/runtime-environments/managed-servers/runtime-install-server-dialog.tsx:212` |
| `auto.components.settings.OrchestrationSkillPromptDialog.35550f3b3b` | Done | `components/settings/orchestration/OrchestrationSkillPromptDialog.tsx:87` |
| `auto.components.settings.DeepSeekAccountsSection.saved` | Saved | `components/settings/accounts/usage/DeepSeekAccountsSection.tsx:247` |
| `auto.components.settings.DeepSeekAccountsSection.save` | Save | `components/settings/accounts/usage/DeepSeekAccountsSection.tsx:286` |
| `components.settings.nativeChat.markNewMessagesSearchUnread` | unread | `components/settings/chat/chat-behavior-search.ts:153` |
| `components.settings.nativeChat.resumeSearchUpdate` | update | `components/settings/chat/chat-behavior-search.ts:24` |
| `components.settings.nativeChat.queueSearchQueue` | queue | `components/settings/chat/chat-behavior-search.ts:120` |
| `components.settings.nativeChat.idleStopSearchIdle` | idle | `components/settings/chat/chat-behavior-search.ts:57` |
| `components.settings.nativeChat.claudeArtifactToolSearchPublish` | publish | `components/settings/chat/chat-behavior-search.ts:103` |
| `components.settings.voice.openAiCompatible.save` | Save | `components/settings/voice/OpenAiCompatibleProviderDialog.tsx:163` |
| `components.settings.voice.micTest.stop` | Stop | `components/settings/voice/VoiceMicrophoneTestPanel.tsx:72` |
| `components.settings.voice.micTest.skip` | Skip | `components/settings/voice/VoiceMicrophoneTestPanel.tsx:97` |
| `components.settings.voice.cleanup.instructions.cancel` | Cancel | `components/settings/voice/VoiceCleanupInstructionsSetting.tsx:78` |
| `components.settings.voice.cleanup.instructions.save` | Save | `components/settings/voice/VoiceCleanupInstructionsSetting.tsx:81` |
| `components.settings.RepositoryHooksSection.orcaYamlApproved` | Approved | `components/settings/repository/hooks/OrcaYamlApprovalRow.tsx:155` |
| `components.settings.RepositoryHooksSection.approveOrcaYaml` | Approve | `components/settings/repository/hooks/OrcaYamlApprovalRow.tsx:193` |
| `components.settings.RepositoryHooksSection.keywordApprove` | approve | `components/settings/repository/hooks/OrcaYamlApprovalRow.tsx:131`<br>`components/settings/repository/hooks/repository-git-hooks-search-entries.ts:58` |
| `components.settings.workspaceCleanup.rules.archive` | Archive | `components/settings/workspace-cleanup/workspace-cleanup-rule-rows.tsx:303` |
| `components.settings.workspaceCleanup.activity.archived` | Archived | `components/settings/workspace-cleanup/workspace-cleanup-activity-list.tsx:285` |
| `components.settings.workspaceCleanup.reason.merged` | Merged | `components/settings/workspace-cleanup/workspace-cleanup-run-labels.ts:23` |
| `components.settings.workspaceCleanup.reason.inactive` | Inactive | `components/settings/workspace-cleanup/workspace-cleanup-run-labels.ts:27` |
| `components.settings.workspaceCleanup.keep.pinned` | Pinned | `components/settings/workspace-cleanup/workspace-cleanup-run-labels.ts:46` |
| `components.settings.workspaceCleanup.keep.waiting` | Waiting | `components/settings/workspace-cleanup/workspace-cleanup-run-labels.ts:110` |
| `components.settings.workspaceCleanup.automatic.runningButton` | Running… | `components/settings/workspace-cleanup/workspace-cleanup-automatic-section.tsx:210` |
| `components.settings.repository.workspaceCleanup.keywordMerged` | merged | `components/settings/repository/workspace-cleanup/repository-workspace-cleanup-search.ts:49` |
| `sessionHistory.settings.serverOffline` | Offline | `components/settings/session-history/SessionHistoryServerRow.tsx:137` |
| `sessionHistory.settings.open` | Open | `components/settings/session-history/SessionHistorySettingsPane.tsx:254` |
| `accounts.directory.active` | Active | `components/settings/accounts/account-card.tsx:85` |
| `accounts.directory.done` | Done | `components/settings/accounts/account-switching-behavior.tsx:212` |
| `accounts.antigravity.saveShort` | Save | `components/settings/accounts/providers/AntigravityAgyAccountRows.tsx:85` |
| `accounts.claude.switchSessions.keyword.running` | running | `components/settings/accounts/running-session-switch-search.ts:10` |
| `accounts.hostSignIn.open` | Open | `components/settings/accounts/sign-in/HostAccountSignInPrompt.tsx:149` |
| `accounts.hostSignIn.cancel` | Cancel | `components/settings/accounts/sign-in/HostAccountSignInPrompt.tsx:138` |
| `bots.settingsPage.paused` | Paused | `components/settings/bots/BotSettingsGroups.tsx:225` |
| `bots.settingsPage.active` | Active | `components/settings/bots/BotSettingsGroups.tsx:226` |
| `speechModelUpdate.update` | Update | `components/settings/voice/VoiceSpeechModelRow.tsx:108` |
| `speechModelUpdate.cancel` | Cancel | `components/settings/voice/VoiceSpeechModelRow.tsx:106` |
| `agentCliUpdate.offline` | Offline | `components/settings/agents/AgentsPane.tsx:212`<br>`components/settings/agents/BulkCliConsent.tsx:34` |
| `agentCliUpdate.saved` | Saved | `components/settings/agents/BulkCliConsent.tsx:39` |
| `agentCliUpdate.failedStatus` | Failed | `components/settings/agents/BulkCliConsent.tsx:37`<br>`components/status-bar/updates/AgentCliUpdateList.tsx:97` |

</details>

<details><summary>A2 <code>components/bots</code> (84)</summary>

| key | English | used in |
|---|---|---|
| `settings.bots.active` | Active | `components/bots/settings-view/BotSettingsRoot.tsx:359`<br>`components/bots/settings-view/BotSettingsRoot.tsx:363` |
| `settings.bots.save` | Save | `components/bots/BotToolKeyEntry.tsx:106`<br>`components/settings/bots/BotMemoryList.tsx:173`<br>`components/settings/bots/BotMemoryList.tsx:211` |
| `settings.bots.slackConnected` | Connected | `components/bots/bot-connectors.ts:148`<br>`components/settings/bots/BotSettingsGroups.tsx:153` |
| `settings.bots.tidyUp.done` | Done | `components/bots/BotTidyUpReview.tsx:351` |
| `components.native-chat.question.skip` | Skip | `components/bots/BotNeedsYouSection.tsx:110`<br>`components/native-chat/prompts/NativeChatQuestionConfirmButton.tsx:7` |
| `components.native-chat.queuedMessages.queued` | Queued | `components/bots/BotGroupTurn.tsx:282`<br>`components/bots/BotGroupTurn.tsx:286`<br>`components/native-chat/queue/NativeChatQueueHeader.tsx:48`<br>`components/worktree-creation/PendingCreationQueuedMessages.tsx:62` |
| `components.native-chat.workerDock.idle` | Idle | `components/bots/BotChatTreeWorkerRow.tsx:98`<br>`components/native-chat/tools/tasks/dock/worker-dock-labels.ts:15`<br>`src/shared/orchestration/workers/worker-activity-badge.ts:19` |
| `bots.row.paused` | Paused | `components/bots/BotCollapsedPreview.tsx:104`<br>`components/bots/BotHoverDetails.tsx:87`<br>`components/bots/BotSearchResultRow.tsx:168`<br>`components/bots/bot-avatar-status-badge.tsx:131`<br>`src/shared/bots/bot-row-line.ts:246` |
| `bots.row.idle` | Idle | `components/bots/BotCollapsedPreview.tsx:105`<br>`components/bots/BotHoverDetails.tsx:89` |
| `bots.row.disconnected` | Disconnected | `components/bots/BotRowActivityLine.tsx:353` |
| `bots.new.hostUpdateAction` | Update | `components/bots/BotComputerPicker.tsx:36` |
| `bots.new.cancel` | Cancel | `components/bots/ImportBotDialog.tsx:351`<br>`components/bots/sharing/BotShareReceiveFlow.tsx:73` |
| `bots.new.validation.computerOffline` | Offline | `components/bots/BotRunsOnPicker.tsx:31` |
| `bots.new.wslSetup.cancel` | Cancel | `components/bots/BotWslSetupCard.tsx:173` |
| `bots.section.emptySkip` | Skip | `components/bots/SidebarBotsEmptyState.tsx:54` |
| `bots.activity.completed` | Completed | `components/bots/ChatWorkersActivity.tsx:57` |
| `bots.activity.stop` | Stop | `components/bots/WorkerActivityRow.tsx:216`<br>`components/bots/items/BotItemLinkChips.tsx:203` |
| `bots.paused.resume` | Resume | `components/bots/BotPausedBanner.tsx:35` |
| `bots.chat.mentionPaused` | Paused | `components/bots/use-bot-chat-composer-room.tsx:115`<br>`components/native-chat/composer/editor/NativeChatBotMentionPill.tsx:46` |
| `bots.avatar.generate.cancel` | Cancel | `components/bots/AvatarGenerateFace.tsx:123` |
| `bots.automations.paused` | Paused | `components/bots/bot-automation-row-controls.tsx:20`<br>`components/bots/bot-upcoming-copy.ts:106` |
| `bots.automations.failed` | Failed | `components/bots/BotLookAroundRow.tsx:73`<br>`components/bots/bot-automation-row-membership.ts:68` |
| `bots.automations.running` | Running | `components/bots/bot-automation-row-membership.ts:71` |
| `bots.automations.pauseShort` | Pause | `components/bots/bot-automation-row-controls.tsx:47` |
| `bots.automations.resumeShort` | Resume | `components/bots/bot-automation-row-controls.tsx:53` |
| `bots.accessRequest.review` | Review | `components/bots/BotNeedsYouSection.tsx:276`<br>`lib/bot-access-requests.ts:83`<br>`lib/bot-access-requests.ts:97` |
| `bots.accessRequest.reviewButton` | Review… | `components/bots/BotWhoCanAskInsetList.tsx:84`<br>`components/bots/BotWhoCanAskList.tsx:107` |
| `bots.webhooks.status.paused` | Paused | `components/bots/webhooks/BotWebhooksCard.tsx:39`<br>`components/bots/webhooks/webhook-copy.ts:75` |
| `bots.webhooks.resume` | Resume | `components/bots/webhooks/WebhookHookRow.tsx:205` |
| `bots.webhooks.pause` | Pause | `components/bots/webhooks/WebhookHookRow.tsx:206` |
| `bots.webhooks.cancel` | Cancel | `components/bots/webhooks/WebhookRotateDialog.tsx:129`<br>`components/bots/webhooks/WebhookSecretDialog.tsx:251` |
| `bots.webhooks.secret.done` | Done | `components/bots/webhooks/WebhookSecretDialog.tsx:133` |
| `bots.webhooks.secret.save` | Save | `components/bots/webhooks/WebhookSecretDialog.tsx:256` |
| `bots.webhooks.calls.queued` | Queued | `components/bots/webhooks/webhook-call-copy.ts:62` |
| `bots.webhooks.calls.paused` | Paused | `components/bots/webhooks/webhook-call-copy.ts:86` |
| `bots.webhooks.calls.cancelled` | Cancelled | `components/bots/webhooks/webhook-call-copy.ts:91` |
| `bots.webhooks.calls.waiting` | Waiting | `components/bots/webhooks/webhook-call-copy.ts:99` |
| `bots.webhooks.calls.missed` | Skipped | `components/bots/webhooks/webhook-call-copy.ts:125` |
| `bots.webhooks.calls.completed` | Done | `components/bots/webhooks/webhook-call-copy.ts:137` |
| `bots.webhooks.calls.failed` | Failed | `components/bots/webhooks/webhook-call-copy.ts:140` |
| `bots.webhooks.hide` | Hide | `components/bots/webhooks/webhook-key-fields.tsx:88` |
| `bots.waits.cancel` | Cancel | `components/bots/BotUpcomingRows.tsx:304`<br>`components/bots/items/ItemAutomationChip.tsx:166` |
| `bots.groups.cancel` | Cancel | `components/bots/BotGroupMembersDialog.tsx:179` |
| `bots.groups.save` | Save | `components/bots/BotGroupMembersDialog.tsx:189` |
| `bots.google.disconnect.confirm` | Disconnect | `components/bots/google/GoogleAccountRow.tsx:132` |
| `bots.google.defaultBadge` | Default | `components/bots/google/GoogleAccountRow.tsx:155` |
| `bots.googleSetup.progress.done` | Done | `components/bots/google/setup-cards/GoogleSetupProgressCards.tsx:146` |
| `bots.googleSetup.progress.stopped` | Stopped | `components/bots/google/setup-cards/GoogleSetupProgressCards.tsx:152` |
| `bots.googleSetup.step.done` | Done | `components/bots/google/setup-cards/GoogleSetupProgressCards.tsx:342`<br>`components/bots/google/setup-cards/google-setup-blocker-copy.ts:46` |
| `bots.composio.connected` | Connected | `components/bots/composio/ComposioCatalog.tsx:174` |
| `bots.composio.key.cancel` | Cancel | `components/bots/composio/ComposioKeyForm.tsx:103` |
| `bots.composio.card.ready` | Ready | `components/bots/composio/ComposioSetupChatCard.tsx:267` |
| `bots.composio.cancel` | Cancel | `components/bots/composio/ComposioCatalog.tsx:160`<br>`components/bots/composio/ComposioConnectCardBody.tsx:85` |
| `bots.composio.byHand.done` | Done | `components/bots/composio/ComposioEventsByHandSteps.tsx:62` |
| `bots.templates.close` | Close | `components/bots/templates/BotTemplatesDialog.tsx:206` |
| `bots.share.done` | Done | `components/bots/sharing/BotShareFooter.tsx:160`<br>`components/bots/sharing/BotShareFooter.tsx:209`<br>`components/bots/sharing/BotShareFooter.tsx:215` |
| `bots.share.receive.open` | Open | `components/bots/sharing/BotShareReceiveFlow.tsx:127` |
| `bots.apps.close` | Close | `components/bots/apps/AppsCatalogFrame.tsx:53`<br>`components/bots/apps/BotAppStepParts.tsx:173`<br>`components/bots/apps/BotAppStepParts.tsx:33`<br>`components/bots/apps/BotAppToolSignIn.tsx:82`<br>`components/bots/apps/BotAppUrlStep.tsx:208`<br>`components/bots/composio/ComposioSignInWait.tsx:76`<br>`components/settings/mcp-servers/McpServerSignInDialog.tsx:292`<br>`components/settings/mcp-servers/McpServerSignInDialog.tsx:308` |
| `bots.apps.done` | Done | `components/bots/apps/BotAppUrlStep.tsx:300` |
| `bots.apps.startupFailedTag` | Failed | `components/bots/apps/BotAppsRows.tsx:148` |
| `bots.panel.idle` | Idle | `components/bots/BotPanelHeader.tsx:72` |
| `bots.panel.contextEnabled` | Enabled | `components/bots/BotProjectContextChip.tsx:228` |
| `bots.panel.disconnected` | Disconnected | `components/bots/BotPanelHostLine.tsx:41` |
| `bots.needs.open` | Open | `components/bots/BotNeedsYouSection.tsx:191`<br>`components/bots/BotNeedsYouSection.tsx:226`<br>`components/bots/BotNeedsYouSection.tsx:82`<br>`components/bots/BotPairedAskNeedRow.tsx:37` |
| `bots.upcoming.stopped` | Stopped | `components/bots/BotLookAroundRow.tsx:67` |
| `bots.host.signIn.cancel` | Cancel | `components/bots/BotConnectorsHostNotice.tsx:168`<br>`components/settings/wsl/hosts/WslHostOrcaAccountNotice.tsx:99` |
| `bots.chats.unread` | Unread | `components/bots/BotChatTreeGroup.tsx:265`<br>`components/bots/BotCollapsedPreview.tsx:106`<br>`components/bots/bot-preview-indicators.tsx:35` |
| `bots.chats.newTag` | New | `components/bots/BotChatTreeGroup.tsx:325` |
| `bots.cloudSignIn.cancel` | Cancel | `components/bots/orca-cloud-sign-in.tsx:143` |
| `bots.items.comment.hideReplyingTo` | Hide | `components/bots/items/BotItemReplyingTo.tsx:119` |
| `bots.items.menu.waiting` | Waiting… | `components/bots/items/bot-item-status-name.ts:15` |
| `bots.items.row.cancel` | Cancel | `components/bots/items/BotItemRow.tsx:148` |
| `bots.items.row.done` | Done | `components/bots/items/BotItemRow.tsx:146` |
| `bots.items.view.canceledNote` | Canceled: | `components/bots/items/BotItemCloseNote.tsx:13` |
| `bots.items.view.doneNote` | Done: | `components/bots/items/BotItemCloseNote.tsx:14` |
| `bots.items.ask.skip` | Skip | `components/bots/items/BotItemQuestionStep.tsx:319` |
| `bots.items.ask.skipped` | Skipped | `components/bots/items/BotItemFoldedAnswer.tsx:67`<br>`components/bots/items/BotItemQuestionLines.tsx:264` |
| `bots.items.wait.keep` | Cancel | `components/bots/items/BotItemStatusNoteDialog.tsx:104` |
| `bots.items.assignee.paused` | Paused | `components/bots/items/BotItemAssigneeMenu.tsx:99` |
| `bots.search.show` | Show | `components/bots/BotSidebarSearch.tsx:336` |
| `bots.hover.review` | Review | `components/bots/BotHoverNeedsYou.tsx:111` |
| `bots.discord.account.disconnect` | Disconnect | `components/bots/discord/DiscordAccountSettings.tsx:168`<br>`components/bots/discord/DiscordAccountSettings.tsx:67` |
| `bots.telegram.card.disconnected` | Disconnected | `components/bots/telegram/bot-telegram-card-face.ts:127`<br>`components/bots/telegram/bot-telegram-card-face.ts:77`<br>`components/bots/telegram/bot-telegram-card-face.ts:90` |
| `bots.lark.connection.disconnected` | Disconnected | `components/bots/lark/BotLarkCard.tsx:269`<br>`components/bots/lark/bot-lark-card-face.ts:115`<br>`components/bots/lark/bot-lark-card-face.ts:64`<br>`components/bots/lark/bot-lark-card-face.ts:76`<br>`components/bots/lark/bot-lark-card-face.ts:94` |

</details>

<details><summary>A3 <code>components/native-chat</code> (67)</summary>

| key | English | used in |
|---|---|---|
| `components.native-chat.install.cliInstall` | Install | `components/native-chat/host-access/native-chat-sign-in-notice.ts:108` |
| `components.native-chat.taskList.completed` | Completed | `components/native-chat/tools/tasks/NativeChatTaskList.tsx:27` |
| `components.native-chat.taskList.pending` | Pending | `components/native-chat/tools/tasks/NativeChatTaskList.tsx:38` |
| `components.native-chat.taskList.skipped` | Skipped | `components/native-chat/tools/tasks/NativeChatTaskList.tsx:33` |
| `components.native-chat.taskList.failed` | Failed | `components/native-chat/tools/tasks/NativeChatTaskList.tsx:36` |
| `components.native-chat.turnDiff.hide` | Hide | `components/native-chat/messages/disclosure/NativeChatCardHideButton.tsx:27` |
| `components.native-chat.receipt.cancelled` | Cancelled | `components/native-chat/prompts/NativeChatResolutionReceipt.tsx:133` |
| `components.native-chat.receipt.resolved` | Resolved | `components/native-chat/prompts/NativeChatResolutionReceipt.tsx:134` |
| `components.native-chat.notices.autoReviewApproved` | Approved | `components/native-chat/messages/notices/NativeChatAutoReviewDenialRow.tsx:85` |
| `components.native-chat.composer.previewQueue` | Queue | `components/native-chat/composer/controls/NativeChatComposerActions.tsx:162` |
| `components.native-chat.tool.row.running` | Running | `components/native-chat/tools/lines/native-chat-tool-line-label.ts:12` |
| `components.native-chat.tool.row.read` | Read | `components/native-chat/tools/lines/native-chat-tool-line-label.ts:18` |
| `components.native-chat.tool.showBrowserPage` | Show | `components/native-chat/tools/runs/NativeChatBrowserPageButton.tsx:179` |
| `components.native-chat.backgroundTasks.stop` | Stop | `components/native-chat/tools/tasks/background-task-words-text.ts:13` |
| `components.native-chat.backgroundTasks.stateWaiting` | waiting | `components/native-chat/tools/tasks/background-task-words-text.ts:84` |
| `components.native-chat.backgroundTasks.stateBlocked` | blocked | `components/native-chat/tools/tasks/background-task-words-text.ts:92` |
| `components.native-chat.backgroundTasks.stateDone` | done | `components/native-chat/tools/tasks/background-task-words-text.ts:99` |
| `components.native-chat.backgroundTasks.stateIdle` | stopped | `components/native-chat/tools/tasks/background-task-words-text.ts:106` |
| `components.native-chat.backgroundTasks.reasonBlocked` | failed | `components/native-chat/tools/tasks/background-task-words-text.ts:124` |
| `components.native-chat.newRowsMarker` | New | `components/native-chat/viewport/new-rows/NativeChatNewRowsMarker.tsx:19` |
| `components.native-chat.find.close` | Close | `components/native-chat/viewport/find/NativeChatFindBar.tsx:56` |
| `components.native-chat.approval.cancelWords` | Cancel | `components/native-chat/prompts/NativeChatApprovalReplyFooter.tsx:108` |
| `components.native-chat.subagents.state.completed` | completed | `components/native-chat/subagents/native-chat-subagent-group-words-text.ts:18` |
| `components.native-chat.subagents.state.idle` | idle | `components/native-chat/subagents/native-chat-subagent-group-words-text.ts:20` |
| `components.native-chat.subagents.state.failed` | failed | `components/native-chat/subagents/native-chat-subagent-group-words-text.ts:21` |
| `components.native-chat.subagents.state.stopped` | stopped | `components/native-chat/subagents/native-chat-subagent-group-words-text.ts:22` |
| `components.native-chat.subagents.stateHeading.completed` | Completed | `components/native-chat/subagents/native-chat-subagent-group-words-text.ts:83` |
| `components.native-chat.subagents.stateHeading.idle` | Idle | `components/native-chat/subagents/native-chat-subagent-group-words-text.ts:87` |
| `components.native-chat.subagents.stateHeading.failed` | Failed | `components/native-chat/subagents/NativeChatSubagentEndingRow.tsx:27`<br>`components/native-chat/subagents/native-chat-subagent-group-words-text.ts:89` |
| `components.native-chat.subagents.stateHeading.stopped` | Stopped | `components/native-chat/subagents/native-chat-subagent-group-words-text.ts:91` |
| `components.native-chat.subagents.close` | Close | `components/native-chat/subagents/NativeChatSubagentSheetHeader.tsx:196` |
| `components.native-chat.subagents.show` | Show | `components/native-chat/subagents/NativeChatSubagentSheetHeader.tsx:232` |
| `components.native-chat.rewind.cancel` | Cancel | `components/native-chat/messages/actions/NativeChatRewindDialog.tsx:203`<br>`components/native-chat/messages/actions/use-native-chat-rewind.ts:106` |
| `components.native-chat.agentMessage.event.update` | Update | `components/native-chat/messages/rows/agent-message-row-lead.ts:57` |
| `components.native-chat.queuedMessages.paused` | Paused | `components/native-chat/queue/NativeChatQueueHeader.tsx:47`<br>`components/native-chat/queue/NativeChatQueuedMessageCard.tsx:85` |
| `components.native-chat.queuedMessages.resume` | Resume | `components/native-chat/queue/NativeChatQueueHeader.tsx:136` |
| `components.native-chat.queuedMessages.save` | Save | `components/native-chat/composer/controls/NativeChatComposerActions.tsx:173`<br>`components/native-chat/composer/controls/NativeChatComposerActions.tsx:181` |
| `components.native-chat.automationSaved.paused` | paused | `components/native-chat/automation-run/NativeChatAutomationSavedRow.tsx:94` |
| `components.native-chat.connectorOffer.connected` | Connected | `components/native-chat/NativeChatConnectorOfferCard.tsx:159`<br>`components/native-chat/NativeChatGoogleOfferCard.tsx:172` |
| `components.native-chat.connectorOffer.pausedStatus` | Paused | `components/native-chat/NativeChatConnectorOfferCard.tsx:155` |
| `components.native-chat.importDone.open` | Open | `components/native-chat/NativeChatImportDoneCard.tsx:64` |
| `components.native-chat.botCreateOffer.open` | Open | `components/native-chat/bot-create-offer-copy.ts:47` |
| `components.native-chat.mcp.close` | Close | `components/native-chat/mcp/NativeChatMcpTray.tsx:181` |
| `components.native-chat.mcp.cancel` | Cancel | `components/native-chat/mcp/NativeChatMcpServerRow.tsx:97` |
| `components.native-chat.mcp.status.connected` | Connected | `components/native-chat/mcp/native-chat-mcp-server-text.ts:57` |
| `components.native-chat.mcp.status.failed` | Failed | `components/native-chat/mcp/native-chat-mcp-server-text.ts:82`<br>`components/native-chat/mcp/native-chat-mcp-server-text.ts:88` |
| `components.native-chat.mcp.status.disabled` | Disabled | `components/native-chat/mcp/native-chat-mcp-server-text.ts:90` |
| `components.native-chat.mcp.signIn.done` | Done | `components/native-chat/mcp/NativeChatMcpServerRow.tsx:111` |
| `components.native-chat.automationRun.startError` | Error | `components/native-chat/automation-run/automation-run-wording.ts:29` |
| `components.native-chat.automationRun.queued` | Queued | `components/native-chat/automation-run/automation-run-wording.ts:31` |
| `components.native-chat.automationRun.what.github.pr_merged` | Merged | `components/native-chat/automation-run/automation-run-wording.ts:92` |
| `components.native-chat.automationRun.what.github.review` | Review | `components/native-chat/automation-run/automation-run-wording.ts:95` |
| `components.native-chat.automationRun.what.github.pr_closed` | Closed | `components/native-chat/automation-run/automation-run-wording.ts:104` |
| `components.native-chat.automationRun.cancel` | Cancel | `components/native-chat/automation-run/automation-run-wording.ts:82` |
| `components.native-chat.automationRun.cancelled` | Cancelled | `components/native-chat/automation-run/automation-run-wording.ts:69` |
| `components.native-chat.automationRun.paused` | Paused | `components/native-chat/automation-run/automation-run-wording.ts:85` |
| `components.native-chat.automationRun.waiting` | Waiting | `components/native-chat/automation-run/automation-run-wording.ts:68` |
| `components.native-chat.eventRow.running` | Running | `components/native-chat/messages/events/NativeChatEventRow.tsx:237`<br>`components/native-chat/messages/rows/NativeChatAgentMessageRow.tsx:191` |
| `components.native-chat.eventRow.failed` | Failed | `components/native-chat/messages/events/NativeChatEventRow.tsx:239`<br>`components/native-chat/messages/rows/NativeChatAgentMessageRow.tsx:193` |
| `components.native-chat.workerDock.stop` | Stop | `components/native-chat/tools/tasks/dock/WorkerDockRowAction.tsx:236` |
| `components.native-chat.workerDock.running` | Running | `components/native-chat/tools/tasks/dock/worker-dock-labels.ts:13` |
| `components.native-chat.workerDock.failed` | Failed | `components/native-chat/tools/tasks/dock/worker-dock-labels.ts:19` |
| `components.native-chat.needsYou.open` | Open | `components/native-chat/bot-items/NativeChatBotNeedsYouCard.tsx:38` |
| `components.native-chat.notes.close` | Close | `components/native-chat/media/notes/NativeChatMediaViewerChrome.tsx:33` |
| `components.native-chat.notes.done` | Done | `components/native-chat/media/notes/NativeChatMediaViewerChrome.tsx:147` |
| `components.native-chat.notes.save` | Save | `components/native-chat/media/notes/NativeChatMediaNotesPanel.tsx:351`<br>`components/native-chat/media/notes/NativeChatMediaNotesPanel.tsx:400` |
| `components.native-chat.notes.pause` | Pause | `components/native-chat/media/notes/video/NativeChatVideoTransport.tsx:28` |

</details>

<details><summary>A4 <code>components/right-sidebar</code> (35)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.right.sidebar.ChecksPanel.058039787c` | Cancel | `components/right-sidebar/checks-panel/presentation/active-content.tsx:179` |
| `auto.components.right.sidebar.ChecksPanel.2ab7fd4b6d` | Save | `components/right-sidebar/checks-panel/presentation/active-content.tsx:167` |
| `auto.components.right.sidebar.CreateHostedReviewComposer.stopGeneratingDetails` | Stop | `components/right-sidebar/hosted-review/creation/CreateHostedReviewComposer.tsx:216` |
| `auto.components.right.sidebar.HostedReviewActions.closeConfirm` | Close | `components/right-sidebar/hosted-review/provider-actions/hosted-review-state-change-copy.ts:21` |
| `auto.components.right.sidebar.PortsPanel.3ea4a02a8f` | Cancel | `components/right-sidebar/ports/ssh-port-forward-dialog.tsx:302` |
| `auto.components.right.sidebar.PortsPanel.9079776663` | Save | `components/right-sidebar/ports/ssh-port-forward-dialog.tsx:310` |
| `auto.components.right.sidebar.SourceControl.pushRecovery.783a808870` | Close | `components/right-sidebar/source-control/commit/recovery-notice.tsx:328` |
| `auto.components.right.sidebar.SourceControl.operationResolve` | Resolve | `components/right-sidebar/source-control/panel/operation-row.tsx:151` |
| `auto.components.right.sidebar.SourceControlAgentActionDialogForm.ea4788705e` | Cancel | `components/right-sidebar/source-control/ai/SourceControlAgentActionDialogForm.tsx:395` |
| `auto.components.right.sidebar.checks.panel.content.8987d5a3dd` | Resolved | `components/right-sidebar/checks-panel/comments/comment-controls.tsx:364` |
| `auto.components.right.sidebar.checks.panel.content.f6a40263ff` | Save | `components/right-sidebar/checks-panel/comments/comment-row.tsx:332` |
| `auto.components.right.sidebar.checks.panel.content.b062f55f29` | Cancel | `components/right-sidebar/checks-panel/comments/comment-row.tsx:324` |
| `auto.components.right.sidebar.checks.panel.content.00e1c1658a` | Completed | `components/right-sidebar/checks-panel/presentation/check-run-details.tsx:143` |
| `auto.components.right.sidebar.checks.panel.content.0c96cd25e5` | Resolve | `components/right-sidebar/checks-panel/comments/comment-controls.tsx:148`<br>`components/right-sidebar/checks-panel/presentation/triage-strip.tsx:301` |
| `auto.components.right.sidebar.checks.panel.content.a7f0c7e8d1` | Queue | `components/right-sidebar/checks-panel/comments/comment-controls.tsx:339` |
| `auto.components.right.sidebar.gitlab.mr.merge.state.b2715092c6` | Draft | `components/right-sidebar/hosted-review/provider-actions/gitlab-mr-merge-state.ts:43` |
| `auto.components.right.sidebar.gitlab.mr.merge.state.88d044c42f` | Closed | `components/right-sidebar/hosted-review/provider-actions/gitlab-mr-merge-state.ts:35` |
| `auto.components.right.sidebar.gitlab.mr.merge.state.fae95ae20d` | Merged | `components/right-sidebar/hosted-review/provider-actions/gitlab-mr-merge-state.ts:27` |
| `auto.components.right.sidebar.gitlab.mr.merge.state.4ecc0d90ee` | Blocked | `components/right-sidebar/hosted-review/provider-actions/gitlab-mr-merge-state.ts:130` |
| `auto.components.right.sidebar.right.panel.comment.composer.9bca633dee` | Cancel | `components/right-sidebar/checks-panel/comments/right-panel-comment-composer.tsx:311` |
| `auto.components.right.sidebar.source.control.dropdown.items.statusPublished` | Published | `components/right-sidebar/source-control/panel/source-control-dropdown-remote-localized-copy.ts:238` |
| `auto.components.right.sidebar.source.control.primary.action.795f1509c5` | Sync | `components/right-sidebar/source-control/panel/source-control-dropdown-remote-localized-copy.ts:26`<br>`components/right-sidebar/source-control/review/source-control-primary-action.ts:117` |
| `auto.components.right.sidebar.pull.policy.notice.merge` | Merge | `components/right-sidebar/source-control/commit/pull-policy-error-notice.tsx:12` |
| `auto.components.right.sidebar.activityBar.error` | Error | `components/right-sidebar/activity-bar/activity-bar-buttons.tsx:147`<br>`components/right-sidebar/activity-bar/activity-bar-item-names.ts:33` |
| `auto.components.right.sidebar.GitHubPRStackMap.3511405914` | closed | `components/right-sidebar/hosted-review/provider-actions/GitHubPRStackMap.tsx:22` |
| `auto.components.right.sidebar.GitHubPRStackMap.8a9bdc36c0` | merged | `components/right-sidebar/hosted-review/provider-actions/GitHubPRStackMap.tsx:19` |
| `auto.components.right.sidebar.GitHubPRStackMap.568c647ccd` | draft | `components/right-sidebar/hosted-review/provider-actions/GitHubPRStackMap.tsx:25` |
| `auto.components.right.sidebar.GitHubPRStackMap.d3d97cf3f2` | approved | `components/right-sidebar/hosted-review/provider-actions/GitHubPRStackMap.tsx:43` |
| `auto.components.right.sidebar.GitHubPRStackMap.e6cb964305` | open | `components/right-sidebar/hosted-review/provider-actions/GitHubPRStackMap.tsx:45` |
| `auto.components.rightSidebar.parentPrChecks.rowSummary.merged` | Merged | `components/right-sidebar/hosted-review/folder-checks/parent-pr-checks-row-status.ts:168` |
| `auto.components.rightSidebar.parentPrChecks.groups.pending` | Pending | `components/right-sidebar/hosted-review/folder-checks/parent-pr-checks-row-types.ts:118` |
| `auto.components.rightSidebar.parentPrChecks.groups.merged` | Merged | `components/right-sidebar/hosted-review/folder-checks/parent-pr-checks-row-types.ts:121` |
| `sessionSearch.panel.enable` | Enable | `components/right-sidebar/ai-vault/search/AiVaultPanelSearch.tsx:194` |
| `sessionHistory.dialog.open` | Open | `components/right-sidebar/ai-vault/session-list/AiVaultSessionHistoryDialog.tsx:129` |
| `activityBar.hide` | Hide | `components/right-sidebar/activity-bar/activity-bar-position-menu.tsx:133` |

</details>

<details><summary>A5 <code>components/browser-pane</code> (33)</summary>

| key | English | used in |
|---|---|---|
| `browser.newTab.state.closed` | Closed | `components/browser-pane/new-tab/browser-new-tab-workspace-card.tsx:181`<br>`components/browser-pane/new-tab/browser-new-tab-workspace-card.tsx:220`<br>`components/right-sidebar/source-control/review/hosted-review-header-chrome.tsx:29` |
| `browser.newTab.state.draft` | Draft | `components/browser-pane/new-tab/browser-new-tab-workspace-card.tsx:175`<br>`components/right-sidebar/source-control/review/hosted-review-header-chrome.tsx:23` |
| `browser.newTab.state.merged` | Merged | `components/browser-pane/new-tab/browser-new-tab-workspace-card.tsx:178`<br>`components/right-sidebar/source-control/review/hosted-review-header-chrome.tsx:26` |
| `browser.newTab.state.open` | Open | `components/browser-pane/new-tab/browser-new-tab-workspace-card.tsx:183`<br>`components/browser-pane/new-tab/browser-new-tab-workspace-card.tsx:217`<br>`components/right-sidebar/source-control/review/hosted-review-header-chrome.tsx:46` |
| `browser.extensions.open` | Open | `components/browser-pane/assemble-chrome/extensions/browser-extension-toolbar.tsx:176` |
| `browser.history.close` | Close | `components/browser-pane/history/BrowserHistoryDialog.tsx:318` |
| `browser.history.open` | Open | `components/browser-pane/history/BrowserHistoryDialog.tsx:314` |
| `browser.passwords.savePrompt.update` | Update | `components/browser-pane/passwords/BrowserPasswordSaveButton.tsx:139` |
| `browser.passwords.savePrompt.save` | Save | `components/browser-pane/passwords/BrowserPasswordSaveButton.tsx:140` |
| `browser.annotatePalette.done` | Done | `components/browser-pane/annotate/palette/palette-controls.tsx:104` |
| `browser.import.done` | Done | `components/browser-pane/import/BrowserDataImportDialog.tsx:280` |
| `browser.import.cancel` | Cancel | `components/browser-pane/import/BrowserDataImportDialog.tsx:351` |
| `browser.import.status.error` | Failed | `components/browser-pane/import/BrowserDataImportResultsCard.tsx:43` |
| `auto.components.editor.CheckRunDetailsPanel.91a4c7e2b0` | Cancelled | `components/browser-pane/new-tab/browser-new-tab-workspace-card.tsx:191`<br>`components/editor/check-details/panel/CheckRunDetailsPanel.tsx:55`<br>`components/github/github-pr-merge-state.ts:166`<br>`components/github/github-pr-merge-state.ts:167`<br>`components/github/pr-check-counts.ts:146`<br>`components/github/pr-check-counts.ts:82`<br>`components/github/pr-check-presentation.ts:22`<br>`components/right-sidebar/activity-bar/activity-bar-buttons.tsx:149`<br>`components/right-sidebar/activity-bar/activity-bar-item-names.ts:36`<br>`components/right-sidebar/checks-panel/presentation/checks-list.tsx:101`<br>`components/right-sidebar/checks-panel/presentation/triage-strip.tsx:123`<br>`components/right-sidebar/hosted-review/folder-checks/parent-pr-checks-row-status.ts:146`<br>`components/sidebar/workspace-card/review/workspace-review-check-label.ts:18`<br>`components/sidebar/workspace-status/presentation/WorkspaceReviewChecksIndicator.tsx:16`<br>`components/task-page/task-page-checks-pill.ts:50` |
| `auto.components.browser.pane.BrowserFind.c9d5f63fdc` | Close | `components/browser-pane/assemble-chrome/find/BrowserFind.tsx:278` |
| `auto.components.browser.pane.BrowserPane.fa6ea61de3` | Cancel | `components/browser-pane/annotate/browser-guest-grab-banner.tsx:129`<br>`components/browser-pane/annotate/delivery/pending-browser-annotation-card.tsx:346`<br>`components/browser-pane/annotate/grab/grab-confirmation-menu.tsx:112`<br>`components/browser-pane/navigate/browser-client-hosted-download-notices.ts:24`<br>`components/browser-pane/navigate/browser-page-download-list.tsx:94`<br>`components/browser-pane/stream-remote/remote-browser-download-copy.ts:103` |
| `auto.components.browser.pane.BrowserPane.b7e4d9c1a2` | Stop | `components/browser-pane/navigate/use-browser-reload-control-labels.ts:21` |
| `auto.components.browser.pane.BrowserPane.4bb7424d6b` | Canceled | `components/browser-pane/navigate/browser-page-download-list.tsx:43` |
| `auto.components.browser.pane.BrowserPane.756bfc25c9` | Open | `components/browser-pane/navigate/browser-page-download-list.tsx:108` |
| `auto.components.browser.pane.BrowserPane.09a9489aa5` | Show | `components/browser-pane/navigate/browser-page-download-list.tsx:119` |
| `auto.components.browser.pane.BrowserToolbarMenu.429ef481f9` | Cancel | `components/browser-pane/assemble-chrome/profile-routing/browser-toolbar-profile-dialogs.tsx:103`<br>`components/browser-pane/assemble-chrome/profile-routing/browser-toolbar-profile-dialogs.tsx:67` |
| `auto.components.browser.pane.BrowserToolbarMenu.ed8f54509d` | Default | `components/browser-pane/assemble-chrome/toolbar/browser-toolbar-menu-dropdown.tsx:184` |
| `auto.components.browser.pane.GrabConfirmationSheet.87d97bdd6d` | Cancel | `components/browser-pane/annotate/grab/GrabConfirmationSheet.tsx:176` |
| `auto.components.browser.pane.annotate.browser.page.annotation.tray.c16f932cb3` | Save | `components/browser-pane/annotate/browser-page-annotation-tray.tsx:302` |
| `auto.components.browser.pane.annotate.browser.page.annotation.tray.024467ceac` | Cancel | `components/browser-pane/annotate/browser-page-annotation-tray.tsx:296` |
| `auto.components.browser.webauthn.account.cancel` | Cancel | `components/browser-pane/page-prompts/browser-webauthn-account-dialog-surface.tsx:116` |
| `auto.components.browser-pane.markup.cancel` | Cancel | `components/browser-pane/annotate/MarkupOverlay.tsx:146` |
| `auto.components.browser-pane.markup.drawHintBadge` | New | `components/browser-pane/annotate/markup-tools/markup-draw-hint-popover.tsx:73` |
| `auto.components.browserPane.workspaceDoc.externalLinkCancel` | Cancel | `components/browser-pane/workspace-doc/doc-preview-external-link-confirmation.tsx:66` |
| `auto.components.browserPane.externalApp.cancel` | Cancel | `components/browser-pane/page-prompts/browser-external-app-prompt.ts:72` |
| `auto.components.browserPane.httpAuth.cancel` | Cancel | `components/browser-pane/page-prompts/browser-http-auth-prompt.ts:37` |
| `auto.components.browserPane.javaScriptDialog.cancel` | Cancel | `components/browser-pane/page-prompts/browser-javascript-dialog-prompt.ts:26` |
| `remoteHostBrowserControl.stop` | Stop | `components/browser-pane/remote-host-control/remote-host-browser-control-notice.ts:57` |

</details>

<details><summary>A6 <code>components/skills</code> (25)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.skills.SkillsPage.viewSwitch` | Show | `components/skills/catalog/SkillsFilterToolbar.tsx:74` |
| `auto.components.skills.SkillFreshnessUpdateDialog.done` | Done | `components/skills/freshness/SkillFreshnessUpdateDialog.tsx:198` |
| `auto.components.skills.SkillFreshnessUpdateDialog.close` | Close | `components/skills/freshness/SkillFreshnessUpdateDialog.tsx:199` |
| `auto.components.skills.SkillFreshnessStatusPill.installed` | Installed | `components/skills/freshness/SkillFreshnessStatusPill.tsx:47` |
| `auto.components.skills.SkillShareDialog.30985d4fc0` | Cancel | `components/skills/sharing/SkillShareDialog.tsx:329` |
| `auto.components.skills.SkillShareDialog.3af85f6add` | Done | `components/skills/sharing/SkillShareDialog.tsx:328` |
| `auto.components.skills.SkillInstallDialog.d198ec91e5` | Close | `components/skills/installation/SkillInstallDialogFooter.tsx:46` |
| `auto.components.skills.SkillInstallManagementDialog.8095927ff3` | Close | `components/skills/installation/skill-install-management-copy.ts:25` |
| `auto.components.skills.SkillBundleInstallFlow.01c5a13e01` | Close | `components/skills/installation/SkillBundleInstallFlow.tsx:322` |
| `auto.components.skills.SkillBundleInstallOutcome.01c5a12e01` | Installed | `components/skills/installation/SkillBundleInstallOutcome.tsx:14` |
| `auto.components.skills.SkillBundleInstallOutcome.01c5a12e02` | Updated | `components/skills/installation/SkillBundleInstallOutcome.tsx:15` |
| `auto.components.skills.install.rowUpdate` | Update | `components/skills/installation/SkillBundleInstallReview.tsx:35` |
| `auto.components.skills.install.rowNew` | New | `components/skills/installation/SkillBundleInstallReview.tsx:36` |
| `auto.components.skills.SkillDetailDialog.updated` | Updated | `components/skills/catalog/SkillDetailDialog.tsx:130` |
| `auto.components.skills.managedInstall.cancel` | Cancel | `components/skills/installation/SkillManagedInstallRow.tsx:154` |
| `auto.components.skills.SkillDelete.statusSkipped` | Skipped | `components/skills/deletion/skill-delete-copy.ts:184` |
| `auto.components.skills.skillPlanOpCopy.install` | Install | `components/skills/freshness/skill-plan-op-copy.ts:236` |
| `auto.components.skills.skillPlanOpCopy.update` | Update | `components/skills/freshness/skill-plan-op-copy.ts:92` |
| `auto.components.skills.skillPlanOpCopy.updated` | Updated | `components/skills/freshness/skill-plan-op-copy.ts:148`<br>`components/skills/setup/bundled-skill-setup-copy.ts:116` |
| `auto.components.skills.skillPlanOpCopy.write` | Install | `components/skills/freshness/skill-plan-op-copy.ts:94` |
| `auto.components.settings.AgentSkillSetupPanel.9fcebceb2a` | Installed | `components/skills/setup/WslAgentSkillSetupPanel.tsx:223` |
| `auto.components.settings.AgentSkillSetupPanel.installLabel` | Install | `components/skills/setup/AgentSkillSetupPanel.tsx:61`<br>`components/skills/setup/WslAgentSkillSetupPanel.tsx:65`<br>`components/skills/setup/bundled-skill-setup-copy.ts:68`<br>`components/skills/setup/bundled-skill-setup-copy.ts:84` |
| `auto.components.settings.AgentSkillSetupPanel.updateLabel` | Update | `components/skills/setup/AgentSkillSetupPanel.tsx:64`<br>`components/skills/setup/WslAgentSkillSetupPanel.tsx:68`<br>`components/skills/setup/bundled-skill-setup-copy.ts:65`<br>`components/skills/setup/linear-agent-skill-install-cta.tsx:164` |
| `auto.components.settings.linear.agent.skill.install.cta.installed` | Installed | `components/skills/setup/WslLinearAgentSkillInstallCta.tsx:106`<br>`components/skills/setup/linear-agent-skill-install-cta.tsx:101` |
| `auto.components.settings.SkillUsageExampleDialog.done` | Done | `components/skills/examples/SkillUsageExampleDialog.tsx:115` |

</details>

<details><summary>A7 <code>components/automations</code> (22)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.automations.AutomationDetail.b09b2384fd` | Paused | `components/automations/listing/AutomationListFilterMenu.tsx:250`<br>`components/automations/listing/AutomationListFilterMenu.tsx:55`<br>`components/automations/listing/AutomationListNextRunCell.tsx:48` |
| `auto.components.automations.AutomationDetail.eaa02014f8` | Enabled | `components/automations/listing/AutomationListFilterMenu.tsx:247`<br>`components/automations/listing/AutomationListFilterMenu.tsx:53` |
| `auto.components.automations.AutomationDetail.active` | Active | `components/automations/details/AutomationDetail.tsx:186` |
| `auto.components.automations.AutomationEditorDialog.fb1896a5e7` | Cancel | `components/automations/authoring/AutomationEditorDialogFooter.tsx:42` |
| `auto.components.automations.AutomationEditorDialog.a9d9dccf77` | Save | `components/automations/authoring/AutomationEditorDialogFooter.tsx:26` |
| `auto.components.automations.AutomationRunHistory.8faaa00726` | Run | `components/automations/runs/AutomationRunTableCells.tsx:25` |
| `auto.components.automations.AutomationsPage.376631ef2b` | Resume | `components/automations/details/AutomationDetailActions.tsx:49`<br>`components/automations/listing/AutomationListExternalRow.tsx:215`<br>`components/automations/listing/AutomationListExternalRow.tsx:255`<br>`components/automations/listing/AutomationListLocalRow.tsx:234`<br>`components/automations/listing/AutomationListLocalRow.tsx:370` |
| `auto.components.automations.AutomationsPage.b457436d6a` | Pause | `components/automations/details/AutomationDetailActions.tsx:48`<br>`components/automations/listing/AutomationListExternalRow.tsx:214`<br>`components/automations/listing/AutomationListExternalRow.tsx:254`<br>`components/automations/listing/AutomationListLocalRow.tsx:233`<br>`components/automations/listing/AutomationListLocalRow.tsx:369` |
| `auto.components.automations.AutomationsPage.paused` | Paused | `components/automations/listing/AutomationListExternalRow.tsx:104`<br>`components/settings/accounts/account-card.tsx:100` |
| `auto.components.automations.ExternalAutomationManagers.2b0adbce21` | Paused | `components/automations/external/ExternalAutomationManagers.tsx:172` |
| `auto.components.automations.ExternalAutomationManagers.b3feba84c7` | Active | `components/automations/external/ExternalAutomationManagers.tsx:168` |
| `auto.components.automations.automation.list.last.run.done` | Done | `components/automations/listing/automation-list-last-run.ts:108` |
| `auto.components.automations.automation.list.last.run.failed` | Failed | `components/automations/listing/automation-list-last-run.ts:115` |
| `auto.components.automations.AutomationListFilterMenu.failed` | Failed | `components/automations/listing/AutomationListFilterMenu.tsx:269`<br>`components/automations/listing/AutomationListFilterMenu.tsx:59` |
| `auto.components.automations.hostStatus.execution.connected` | Connected | `components/automations/hosts/automation-host-status-descriptors.ts:115` |
| `auto.components.automations.enablement.paused` | Paused | `components/automations/details/AutomationDetail.tsx:183`<br>`components/automations/details/automation-when-label.ts:43` |
| `auto.components.automations.automationPageParts.runStatusPending` | Queued | `components/automations/automation-page-parts.tsx:93` |
| `auto.components.automations.automationPageParts.runStatusCompleted` | Done | `components/automations/automation-page-parts.tsx:99` |
| `auto.components.automations.automationPageParts.runStatusSkippedMissed` | Skipped | `components/automations/automation-page-parts.tsx:106` |
| `auto.components.automations.automationPageParts.runStatusDispatchFailed` | Failed | `components/automations/automation-page-parts.tsx:118` |
| `auto.components.automations.listGroups.active` | Active | `components/automations/listing/AutomationListGroupSection.tsx:11` |
| `auto.components.automations.listGroups.paused` | Paused | `components/automations/listing/AutomationListGroupSection.tsx:12` |

</details>

<details><summary>A8 <code>components/status-bar</code> (21)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.status.bar.SshStatusSegment.59b553e2aa` | Disconnect | `components/status-bar/host-connections/RuntimeHostStatusRow.tsx:82`<br>`components/status-bar/host-connections/SshTargetStatusRow.tsx:116` |
| `auto.components.status.bar.SshStatusSegment.63f36455cc` | Connect | `components/status-bar/host-connections/RuntimeHostStatusRow.tsx:84` |
| `auto.components.status.bar.SshStatusSegment.runtime_online` | Connected | `components/status-bar/host-connections/RuntimeHostStatusRow.tsx:28` |
| `auto.components.status.bar.SshStatusSegment.runtime_unavailable` | Disconnected | `components/status-bar/host-connections/RuntimeHostStatusRow.tsx:44` |
| `auto.components.status.bar.StatusBar.ff0fbe9311` | Active | `components/status-bar/accounts/AccountSwitchRowItem.tsx:45` |
| `auto.components.status.bar.StatusBar.c0e972d726` | Cancel | `components/status-bar/accounts/CodexResetCredits.tsx:282` |
| `auto.components.status.bar.WorkspaceSpaceCompactPanel.a471aa9c24` | Updated | `components/status-bar/workspace-storage/WorkspaceSpaceCompactPanel.tsx:129` |
| `auto.components.status.bar.WorkspaceSpaceCompactPanel.6a5dc3c61a` | Review | `components/status-bar/workspace-storage/WorkspaceSpaceCompactPanel.tsx:162` |
| `auto.components.status.bar.WorkspaceSpaceCompactPanel.2af2174d6d` | Cancel | `components/status-bar/workspace-storage/WorkspaceSpaceCompactPanel.tsx:149` |
| `auto.components.status.bar.WorkspaceSpaceManagerPanel.fb2069acb7` | Review | `components/status-bar/workspace-storage/decisions/workspace-space-decision-hover-card.tsx:150` |
| `auto.components.status.bar.WorkspaceSpaceManagerPanel.39801484e0` | Failed | `components/status-bar/workspace-storage/decisions/workspace-space-status-badge.tsx:30` |
| `auto.components.status.bar.WorkspaceSpaceManagerPanel.52b629eb84` | Updated | `components/status-bar/workspace-storage/overview/workspace-space-metrics.tsx:71` |
| `auto.components.status.bar.WorkspaceSpaceManagerPanel.8dc9ddac8a` | Cancel | `components/status-bar/workspace-storage/overview/workspace-space-manager-overview.tsx:110` |
| `auto.components.status.bar.CaffeinateStatusSegment.active` | Active | `components/status-bar/CaffeinateStatusSegment.tsx:39` |
| `auto.components.status.bar.CaffeinateStatusSegment.inactive` | Inactive | `components/status-bar/CaffeinateStatusSegment.tsx:40` |
| `auto.components.status.bar.workspaceSpaceFormat.status.failed` | Failed | `components/status-bar/workspace-storage/workspace-space-format.ts:101` |
| `auto.components.status.bar.UsageOptionsMenu.show` | Show | `components/status-bar/usage/UsageOptionsMenu.tsx:158` |
| `auto.components.status.bar.UsageMachineSwitcher.activeBadge` | Active | `components/status-bar/usage/UsageMachineSwitcher.tsx:258` |
| `statusBar.attention.resume` | Resume | `components/status-bar/attention/StatusBarAttentionPopover.tsx:210` |
| `statusBar.attention.open` | Open | `components/status-bar/attention/StatusBarAttentionPopover.tsx:159` |
| `statusBar.attention.busy` | Busy | `components/status-bar/attention/StatusBarAttentionPopover.tsx:205` |

</details>

<details><summary>A9 <code>components/feature-wall</code> (18)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.skills.skillPlanOpCopy.installed` | Installed | `components/feature-wall/setup/agent-capabilities/AgentCapabilitiesSetupAction.tsx:280`<br>`components/feature-wall/setup/browser/FeatureWallBrowserAction.tsx:233`<br>`components/skills/freshness/skill-plan-op-copy.ts:150`<br>`components/skills/setup/AgentSkillSetupPanel.tsx:287`<br>`components/skills/setup/bundled-skill-setup-copy.ts:121` |
| `auto.components.feature.wall.AgentCapabilitiesSetupAction.b8dc9dd8a2` | Installed | `components/feature-wall/setup/agent-capabilities/AgentCapabilityStatusBadges.tsx:24` |
| `auto.components.feature.wall.FeatureWallRail.69ea857689` | Completed | `components/feature-wall/tour/FeatureWallRail.tsx:133`<br>`components/feature-wall/tour/FeatureWallRail.tsx:181` |
| `auto.components.feature.wall.FeatureWallSetupChecklist.13294d3405` | Done | `components/feature-wall/setup/FeatureWallSetupChecklist.tsx:381` |
| `auto.components.feature.wall.FeatureWallSetupWorkflowActions.14327073cc` | Save | `components/feature-wall/setup/FeatureWallSetupWorkflowActions.tsx:205` |
| `auto.components.feature.wall.ReviewNotesAnimatedVisual.271ea0cbf3` | Cancel | `components/feature-wall/review-storyboard/ReviewNotesAnimatedVisual.tsx:380` |
| `auto.components.feature.wall.ReviewPRViewAnimatedVisual.fb1a856b6d` | open | `components/feature-wall/review-storyboard/ReviewPRViewAnimatedVisual.tsx:263` |
| `auto.components.feature.wall.ReviewPRViewAnimatedVisual.8ed213397c` | Running | `components/feature-wall/review-storyboard/ReviewPRViewAnimatedVisual.tsx:214`<br>`components/feature-wall/review-storyboard/review-pr-view-animation.ts:24` |
| `auto.components.feature.wall.ReviewPRViewAnimatedVisual.dfe313e0c9` | OPEN | `components/feature-wall/review-storyboard/ReviewPRViewAnimatedVisual.tsx:169` |
| `auto.components.feature.wall.ReviewShipAnimatedVisual.62544e0852` | Cancel | `components/feature-wall/review-storyboard/ReviewShipAnimatedVisual.tsx:375` |
| `auto.components.feature.wall.TasksAnimatedVisual.4331c4d0f8` | Open | `components/feature-wall/task-storyboard/TasksAnimatedVisual.tsx:245` |
| `auto.components.feature.wall.WorkbenchAnimatedVisual.9923847785` | Read | `components/feature-wall/workbench-storyboard/WorkbenchTerminalPanes.tsx:169` |
| `auto.components.feature.wall.agent.capability.setup.status.8eccfcb314` | Installed | `components/feature-wall/setup/agent-capabilities/agent-capability-setup-status.ts:190`<br>`components/feature-wall/setup/agent-capabilities/agent-capability-setup-status.ts:267` |
| `auto.components.feature.wall.agents.orchestration.StatusesPage.139e3d7458` | Updated | `components/feature-wall/agents-orchestration/StatusesPage.tsx:150` |
| `auto.components.feature.wall.connect.integration.step.5538eb6743` | Done | `components/feature-wall/setup/integrations/connect-integration-step.tsx:67` |
| `auto.components.feature.wall.connect.integration.step.open_step` | Open | `components/feature-wall/setup/integrations/connect-integration-step.tsx:71` |
| `auto.components.feature.wall.connect.integration.step.close_step` | Close | `components/feature-wall/setup/integrations/connect-integration-step.tsx:70` |
| `auto.components.feature.wall.FeatureWallTourSurface.done` | Done | `components/feature-wall/FeatureWallTourSurface.tsx:70` |

</details>

<details><summary>A10 <code>components/task-page</code> (17)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.JiraIssueWorkspace.7a96985ca0` | Close | `components/task-page/jira/issue-workspace/jira-issue-workspace-chrome.tsx:73` |
| `auto.components.LinearIssueMarkdownDescriptionEditor.a7301a11f3` | save | `components/task-page/linear/issue-workspace/LinearIssueMarkdownDescriptionEditor.tsx:196` |
| `auto.components.LinearIssueWorkspace.df4c86ed12` | Close | `components/task-page/linear/issue-workspace/linear-issue-workspace-header.tsx:180` |
| `auto.components.LinearItemDrawer.b5675b0694` | Save | `components/task-page/linear/item-drawer/linear-item-drawer-edit-chips-layout.tsx:207`<br>`components/task-page/linear/item-drawer/linear-item-drawer-edit-properties-layout.tsx:285` |
| `auto.components.TaskPage.ff69a30681` | Cancel | `components/task-page/github/issue-creation/IssueDialog.tsx:271`<br>`components/task-page/jira/creation/IssueDialog.tsx:371`<br>`components/task-page/linear/creation/IssueDialog.tsx:150`<br>`components/task-page/linear/creation/ProjectDialog.tsx:137` |
| `auto.components.TaskPage.b6795e65fd` | Close | `components/task-page/linear/creation/IssueDialog.tsx:99`<br>`components/task-page/linear/creation/ProjectDialog.tsx:123` |
| `auto.components.TaskPage.606a85c774` | Open | `components/task-page/github/issue-status/StatusCell.tsx:260`<br>`components/task-page/github/issue-status/StatusCell.tsx:298`<br>`components/task-page/github/listing/Rows.tsx:364`<br>`components/task-page/github/listing/task-page-github-work-item-status.ts:21`<br>`components/task-page/github/listing/task-page-github-work-item-status.ts:26`<br>`components/task-page/linear/issues/IssueBoardColumns.tsx:154`<br>`components/task-page/linear/issues/IssueTable.tsx:277`<br>`components/task-page/task-page-localized-options.tsx:105`<br>`components/task-page/task-page-localized-options.tsx:58`<br>`components/task-page/task-page-localized-options.tsx:82`<br>`components/task-page/task-page-localized-options.tsx:93` |
| `auto.components.TaskPage.f362667d55` | Updated | `components/task-page/github/listing/List.tsx:114`<br>`components/task-page/gitlab/ItemList.tsx:40`<br>`components/task-page/gitlab/TodoList.tsx:29`<br>`components/task-page/jira/listing/jira-list-columns.ts:67`<br>`components/task-page/linear/issues/IssueBoard.tsx:85`<br>`components/task-page/linear/views/CustomViewList.tsx:39`<br>`components/task-page/task-page-localized-options.tsx:206`<br>`components/task-page/task-page-localized-options.tsx:221` |
| `auto.components.TaskPage.054bf695cc` | Draft | `components/task-page/github/listing/Rows.tsx:158`<br>`components/task-page/github/listing/Rows.tsx:195`<br>`components/task-page/github/listing/task-page-github-work-item-status.ts:16` |
| `auto.components.TaskPage.443f7dd928` | Merge | `components/task-page/github/listing/List.tsx:109` |
| `auto.components.TaskPage.d09bf34db7` | Closed | `components/task-page/github/issue-status/StatusCell.tsx:259`<br>`components/task-page/github/listing/task-page-github-work-item-status.ts:19`<br>`components/task-page/github/listing/task-page-github-work-item-status.ts:25`<br>`components/task-page/task-page-localized-options.tsx:107`<br>`components/task-page/task-page-localized-options.tsx:60` |
| `auto.components.TaskPage.18451e99df` | Done | `components/task-page/task-page-localized-options.tsx:154` |
| `auto.components.TaskPage.37a82eaaf8` | Merged | `components/task-page/task-page-localized-options.tsx:106`<br>`components/task-page/task-page-localized-options.tsx:59` |
| `auto.components.TaskPage.7753652524` | Resume | `components/task-page/github/listing/Rows.tsx:309` |
| `auto.components.taskSourceContextSummary.statusConnected` | connected | `components/task-page/source-selection/task-source-host-status-labels.ts:73` |
| `auto.components.taskSourceContextSummary.statusDisconnected` | disconnected | `components/task-page/source-selection/task-source-host-status-labels.ts:97` |
| `jira.board.cancel` | Cancel | `components/task-page/jira/boards/task-page-jira-board-move-dialog.tsx:118` |

</details>

<details><summary>A11 <code>components/editor</code> (15)</summary>

| key | English | used in |
|---|---|---|
| `csv.save` | Save | `components/editor/csv/editing/CsvTableToolbar.tsx:184` |
| `auto.components.right.sidebar.checks.panel.content.operation.merge` | Merge | `components/editor/git-graph/git-graph-commit-action-copy.ts:49`<br>`components/right-sidebar/checks-panel/presentation/checks-panel-empty-state.ts:265` |
| `auto.components.editor.ConflictReviewFileTree.8528a5eaf5` | Resolved | `components/editor/conflict-review/ConflictReviewFileTree.tsx:204` |
| `auto.components.editor.DiffSectionBody.b5675b0694` | Save | `components/editor/diff/sections/DiffSectionBody.tsx:244` |
| `auto.components.editor.MarkdownPreview.e4683f70c4` | Cancel | `components/editor/markdown-preview/review/MarkdownPreviewAnnotationComposer.tsx:151` |
| `auto.components.editor.PanZoomImageDialog.close` | Close | `components/editor/document-images/PanZoomImageDialog.tsx:363` |
| `auto.components.editor.PdfFind.cd65b1d6b0` | Close | `components/editor/pdf/PdfFind.tsx:188` |
| `auto.components.editor.UntitledFileRenameDialog.a7dd27b0bc` | Save | `components/editor/panel/untitled-rename/UntitledFileRenameDialog.tsx:265` |
| `auto.components.editor.UntitledFileRenameDialog.949711deb4` | Cancel | `components/editor/panel/untitled-rename/UntitledFileRenameDialog.tsx:262` |
| `auto.components.editor.DiffViewer.b5675b0694` | Save | `components/editor/diff/large-files/diff-viewer-large-diff-save-action.ts:26` |
| `auto.components.editor.CheckRunDetailsPanel.4c8e1b2d73` | Failed | `components/editor/check-details/panel/CheckRunDetailsPanel.tsx:53`<br>`components/editor/check-details/panel/CheckRunDetailsPanel.tsx:68`<br>`components/github/pr-check-presentation.ts:19` |
| `auto.components.editor.CheckRunDetailsPanel.7b3e9d4f12` | Skipped | `components/editor/check-details/panel/CheckRunDetailsPanel.tsx:61`<br>`components/github/pr-check-presentation.ts:34` |
| `auto.components.editor.CheckRunDetailsPanel.3d9f2b8e14` | Pending | `components/editor/check-details/panel/CheckRunDetailsPanel.tsx:65`<br>`components/editor/check-details/panel/CheckRunDetailsPanel.tsx:69`<br>`components/github/pr-check-presentation.ts:42` |
| `auto.components.editor.CheckRunDetailsPanel.00e1c1658a` | Completed | `components/editor/check-details/panel/CheckRunDetailsPanel.tsx:267` |
| `gitGraph.cancelAction` | Cancel | `components/editor/git-graph/git-graph-commit-action-controls.tsx:127` |

</details>

<details><summary>A12 <code>components/integrations</code> (13)</summary>

| key | English | used in |
|---|---|---|
| `settings.integrations.gitea.saveServerUrl` | Save | `components/integrations/source-control/GiteaServerUrlForm.tsx:172` |
| `auto.components.linear.api.key.dialog.f8f704a019` | Cancel | `components/integrations/task-trackers/linear-api-key-dialog.tsx:274` |
| `auto.components.settings.jira.integration.card.statusConnected` | Connected | `components/integrations/task-trackers/jira-integration-card.tsx:217` |
| `auto.components.settings.cli.source.control.integration.cards.statusConnected` | Connected | `components/integrations/source-control/cli-source-control-integration-cards.tsx:28` |
| `auto.components.settings.task.tracker.integration.cards.disconnect_all` | Disconnect | `components/integrations/task-trackers/jira-integration-card.tsx:370` |
| `auto.components.settings.task.tracker.integration.cards.statusConnected` | Connected | `components/integrations/task-trackers/linear-integration-card.tsx:224` |
| `auto.components.settings.bitbucket.credentials.dialog.cancel` | Cancel | `components/integrations/source-control/bitbucket-credentials-dialog.tsx:381` |
| `auto.components.settings.bitbucket.credentials.dialog.connect` | Connect | `components/integrations/source-control/bitbucket-credentials-dialog.tsx:390` |
| `auto.components.settings.bitbucket.integration.card.connect` | Connect | `components/integrations/source-control/bitbucket-integration-card.tsx:195` |
| `auto.components.jira.connect.dialog.63ce735809` | Connect | `components/integrations/task-trackers/jira-connect-dialog.tsx:403` |
| `auto.components.jira.connect.dialog.79e7aaed39` | Cancel | `components/integrations/task-trackers/jira-connect-dialog.tsx:394` |
| `components.settings.bitbucket.credentials.dialog.close` | Close | `components/integrations/source-control/bitbucket-credentials-dialog.tsx:380` |
| `taskProviders.linear.connect` | Connect | `components/integrations/task-trackers/linear-api-key-dialog.tsx:84` |

</details>

<details><summary>A13 <code>components/activity</code> (13)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.settings.ExperimentalPane.activityCenter.confirmAppRailCancel` | Cancel | `components/activity/settings/ActivityCenterExperimentalSetting.tsx:96` |
| `auto.components.activity.ActivityPrototypePage.state.blocked` | Blocked | `components/activity/threads/activity-thread-presentation.ts:212` |
| `auto.components.activity.ActivityPrototypePage.state.failed` | Failed | `components/activity/threads/activity-thread-presentation.ts:218` |
| `auto.components.activity.ActivityPrototypePage.state.done` | Done | `components/activity/threads/activity-thread-presentation.ts:220` |
| `auto.components.activity.ActivityPrototypePage.state.idle` | Idle | `components/activity/threads/activity-thread-presentation.ts:222` |
| `auto.components.activity.ActivityThreadContextMenu.open` | Open | `components/activity/thread-list/activity-thread-context-menu.tsx:165` |
| `bots.offline` | Offline | `components/activity/inbox/ActivityInboxBotItemPopover.tsx:329`<br>`components/bots/BotGroupPanelHeader.tsx:257`<br>`components/bots/BotWindowOfflineRows.tsx:80` |
| `activityInbox.pickRead` | Read | `components/activity/inbox/ActivityInboxToolbar.tsx:148` |
| `activityInbox.pickUnread` | Unread | `components/activity/inbox/ActivityInboxToolbar.tsx:153` |
| `activityInbox.rowUnread` | Unread | `components/activity/inbox/ActivityInboxRowControls.tsx:48` |
| `activityInbox.rowRead` | Read | `components/activity/inbox/ActivityInboxRowControls.tsx:48` |
| `activityInbox.statusDone` | Done | `components/activity/inbox/ActivityInboxToolbar.tsx:89` |
| `activityInbox.statusFailed` | Failed | `components/activity/inbox/ActivityInboxToolbar.tsx:90` |

</details>

<details><summary>A14 <code>components/github</code> (12)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.github.pr.merge.state.bf5e4c6c92` | Blocked | `components/github/github-pr-merge-state.ts:158` |
| `auto.components.github.pr.merge.state.bd4f27b50e` | Merge | `components/github/github-pr-merge-state.ts:142`<br>`components/pull-request-page/actions/status-strip.tsx:183` |
| `auto.components.github.pr.merge.state.ec8e2cebaa` | Draft | `components/github/github-pr-merge-state.ts:98`<br>`components/pull-request-page/actions/status-strip.tsx:105` |
| `auto.components.github.pr.merge.state.4f976d3450` | Closed | `components/github/github-pr-merge-state.ts:90`<br>`components/pull-request-page/actions/status-strip.tsx:91` |
| `auto.components.github.pr.merge.state.83ecdbb4a6` | Merged | `components/github/github-pr-merge-state.ts:82`<br>`components/pull-request-page/actions/status-strip.tsx:89`<br>`components/task-page/github/listing/task-page-github-work-item-status.ts:13` |
| `auto.components.github.GitHubMarkdownComposer.015b4e607d` | Cancel | `components/github/github-markdown-image-input.tsx:64` |
| `auto.components.github.PRFilterDropdowns.show` | Show | `components/github/PRFilterValueMenu.tsx:121` |
| `auto.components.github.PRFilterSections.0fd3249e2e` | Closed | `components/github/PRFilterSections.tsx:34` |
| `auto.components.github.PRFilterSections.d78b60b5c2` | Open | `components/github/PRFilterSections.tsx:31` |
| `auto.components.github.PRFilterSections.bd162b7d5a` | Merged | `components/github/PRFilterSections.tsx:36` |
| `auto.components.github.PRFilterSections.draft` | Draft | `components/github/PRFilterSections.tsx:40` |
| `auto.components.right.sidebar.checks.panel.content.b4e8a1c902` | Queued | `components/github/pr-check-presentation.ts:37`<br>`components/right-sidebar/checks-panel/comments/comment-controls.tsx:357` |

</details>

<details><summary>A15 <code>components/github-project</code> (10)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.github.project.ProjectCell.e17bb96881` | Completed | `components/github-project/cells/ProjectCellSelectionEditors.tsx:132` |
| `auto.components.github.project.ProjectCell.6efdc0d920` | Draft | `components/github-project/cells/ProjectCellIdentity.tsx:88` |
| `auto.components.github.project.ProjectPicker.8ab5447c64` | Pin | `components/github-project/picker/ProjectPickerPanels.tsx:70` |
| `auto.components.github.project.ProjectPicker.707843206c` | Pinned | `components/github-project/picker/ProjectPickerBrowse.tsx:88` |
| `auto.components.github.project.ProjectViewWrapper.dffa899f36` | Cancel | `components/github-project/row-actions/ProjectMissingRepoDialog.tsx:48` |
| `auto.components.github.project.slug.dialog.Comments.c0e576e96b` | Cancel | `components/github-project/slug-dialog/Comments.tsx:157` |
| `auto.components.github.project.slug.dialog.Comments.c3e829b4d9` | Save | `components/github-project/slug-dialog/Comments.tsx:154` |
| `auto.components.github.project.slug.dialog.SlugDialogBody.a91735d19f` | Cancel | `components/github-project/slug-dialog/SlugDialogBody.tsx:331` |
| `auto.components.github.project.slug.dialog.SlugDialogBody.e64f6c3eff` | Save | `components/github-project/slug-dialog/SlugDialogBody.tsx:320` |
| `auto.components.github.project.slug.dialog.SlugDialogBody.ae98897edf` | Close | `components/github-project/slug-dialog/SlugDialogBody.tsx:244` |

</details>

<details><summary>A16 <code>components/tab-bar</code> (10)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.tab.bar.BrowserTab.1611a1324b` | Close | `components/tab-bar/browser-tabs/BrowserTabContextMenu.tsx:76` |
| `auto.components.tab.bar.BrowserTab.911542656f` | Pin | `components/tab-bar/browser-tabs/BrowserTabContextMenu.tsx:58` |
| `auto.components.tab.bar.BrowserTab.c5aaee8c39` | Unpin | `components/tab-bar/browser-tabs/BrowserTabContextMenu.tsx:57` |
| `auto.components.tab.bar.EditorFileTabContextMenu.1ba8492c5b` | Close | `components/tab-bar/editor-tabs/EditorFileTabContextMenu.tsx:144` |
| `auto.components.tab.bar.SortableTabContextMenu.89359a36f7` | Close | `components/tab-bar/terminal-tabs/SortableTabContextMenu.tsx:166` |
| `auto.components.tab.bar.TabBarQuickCommandsButton.7b1c9d6ae1` | Run | `components/tab-bar/quick-commands/TabBarQuickCommandsMenu.tsx:142` |
| `components.tab.bar.BrowserTab.muteTab` | Mute | `components/tab-bar/browser-tabs/BrowserTab.tsx:89` |
| `tabBar.createRow.hiddenLabel` | Hidden | `components/tab-bar/create-menu/TabBarCreateRowCustomizer.tsx:213` |
| `tabBar.createRow.hide` | Hide | `components/tab-bar/create-menu/TabBarCreateRowCustomizer.tsx:359` |
| `tabBar.createRow.show` | Show | `components/tab-bar/create-menu/TabBarCreateRowCustomizer.tsx:360` |

</details>

<details><summary>A17 <code>components/new-workspace</code> (8)</summary>

| key | English | used in |
|---|---|---|
| `settings.project.members.defaultBasePlaceholder` | Default | `components/new-workspace/branch-selection/ComposerMemberBaseBranchesSection.tsx:71`<br>`components/settings/repository/project/ProjectMemberCard.tsx:222` |
| `auto.components.NewWorkspaceComposerCard.connected` | Connected | `components/new-workspace/composer/new-workspace-composer-ssh-status.ts:27` |
| `auto.components.NewWorkspaceComposerCard.connectHost` | Connect | `components/new-workspace/run-target/RunTargetRowActions.tsx:60`<br>`store/projects/project-add-failure-toast.ts:18` |
| `auto.components.NewWorkspaceComposerCard.connect` | Connect | `components/new-workspace/composer/NewWorkspaceComposerCard.tsx:153` |
| `auto.components.new.workspace.SmartWorkspaceNameField.6859e2896c` | Cancel | `components/new-workspace/name-field/smart-workspace-cross-repo-dialog.tsx:48` |
| `auto.components.new.workspace.SmartWorkspaceNameField.6fad211c66` | Closed | `components/new-workspace/source-search/smart-workspace-localized-options.tsx:39` |
| `auto.components.new.workspace.SmartWorkspaceNameField.2319d87718` | Merged | `components/new-workspace/source-search/smart-workspace-localized-options.tsx:35` |
| `auto.components.new.workspace.SmartWorkspaceNameField.622864b52a` | Open | `components/new-workspace/source-search/smart-workspace-localized-options.tsx:31` |

</details>

<details><summary>A18 <code>components/gitlab-item-dialog</code> (8)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.GitLabItemDialog.a199eb364b` | Close | `components/gitlab-item-dialog/gitlab-item-dialog-view.tsx:139`<br>`components/gitlab-item-dialog/gitlab-item-dialog-view.tsx:276` |
| `auto.components.GitLabItemDialog.16b3412570` | Merge | `components/gitlab-item-dialog/gitlab-item-dialog-view.tsx:263` |
| `auto.components.GitLabItemDialog.93f79a3fc1` | Save | `components/gitlab-item-dialog/gitlab-description-tab.tsx:317` |
| `auto.components.GitLabItemDialog.f72fad3b16` | Cancel | `components/gitlab-item-dialog/gitlab-description-tab.tsx:304` |
| `auto.components.GitLabItemDialog.028bde664e` | Hide | `components/gitlab-item-dialog/gitlab-item-dialog-parts.tsx:275` |
| `auto.components.GitLabItemDialog.f23ea85341` | resolved | `components/gitlab-item-dialog/gitlab-item-dialog-parts.tsx:156` |
| `auto.components.GitLabItemDialog.22511537d2` | Approved | `components/gitlab-item-dialog/gitlab-description-tab.tsx:199`<br>`components/gitlab-item-dialog/gitlab-description-tab.tsx:35` |
| `auto.components.GitLabItemDialog.4168eb2c51` | Resolve | `components/gitlab-item-dialog/gitlab-item-dialog-parts.tsx:173` |

</details>

<details><summary>A19 <code>components/pull-request-page</code> (8)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.PullRequestPage.b936cc51a4` | Closed | `components/pull-request-page/edit/section.tsx:192` |
| `auto.components.PullRequestPage.7b8f6bf6d8` | Open | `components/pull-request-page/edit/section.tsx:167` |
| `auto.components.PullRequestPage.000f90afcf` | Completed | `components/pull-request-page/checks/details.tsx:76` |
| `auto.components.PullRequestPage.6591b1fa82` | Cancel | `components/pull-request-page/comments/reply-form.tsx:113`<br>`components/pull-request-page/conversation/description.tsx:85` |
| `auto.components.PullRequestPage.4a337ac05f` | Save | `components/pull-request-page/conversation/description.tsx:99` |
| `auto.components.PullRequestPage.76b2a0ac5b` | resolved | `components/pull-request-page/conversation/comment-card.tsx:102` |
| `auto.components.PullRequestPage.77482513f8` | Close | `components/pull-request-page/actions/merge-actions.ts:49` |
| `auto.components.PullRequestPage.review` | Review | `components/pull-request-page/page/header.tsx:130` |

</details>

<details><summary>A20 <code>components/agent</code> (7)</summary>

| key | English | used in |
|---|---|---|
| `settings.sourceControl.actionModel.effortDefault` | Default | `components/agent/agent-launch-setup-option-rows.ts:81`<br>`components/agent/launch-settings/AgentChoiceControls.tsx:167` |
| `auto.components.AgentStateDot.blocked` | Blocked | `components/agent/status/AgentStateDot.tsx:32` |
| `auto.components.AgentStateDot.failed` | Failed | `components/agent/status/AgentStateDot.tsx:38`<br>`components/terminal-pane/titles/PaneHeaderTitle.tsx:71` |
| `auto.components.AgentStateDot.done` | Done | `components/agent/status/AgentStateDot.tsx:40` |
| `auto.components.AgentStateDot.idle` | Idle | `components/agent/status/AgentStateDot.tsx:42` |
| `components.managed-runtime.installShort` | Install | `components/agent/AgentInstallOffers.tsx:187`<br>`components/managed-runtime/managed-runtime-install-card.ts:144`<br>`components/managed-runtime/managed-runtime-install-view.ts:129` |
| `agentPicker.effortDefault` | Default | `components/agent/agent-launch-setup-default-effort.ts:65`<br>`components/native-chat/session/options/controls/NativeChatEffortControl.tsx:27`<br>`components/native-chat/session/options/controls/native-chat-harness-switcher-options.ts:288` |

</details>

<details><summary>A21 <code>components/github-item-dialog</code> (7)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.GitHubItemDialog.ab050dffec` | Closed | `components/github-item-dialog/open-dialog/github-item-dialog-issue-header.tsx:249` |
| `auto.components.GitHubItemDialog.dc1ca081a8` | Open | `components/github-item-dialog/edit-item-fields/gh-edit-section-status-popover.tsx:194`<br>`components/github-item-dialog/open-dialog/github-item-dialog-issue-header.tsx:250` |
| `auto.components.GitHubItemDialog.0f478f5efa` | Completed | `components/github-item-dialog/inspect-pull-request/checks-tab-check-details.tsx:64` |
| `auto.components.GitHubItemDialog.675bc0d638` | Cancel | `components/github-item-dialog/discuss-item/comment-reply-form.tsx:80`<br>`components/github-item-dialog/discuss-item/conversation-tab-description.tsx:80` |
| `auto.components.GitHubItemDialog.9df4e74bdf` | Save | `components/github-item-dialog/discuss-item/conversation-tab-description.tsx:94` |
| `auto.components.GitHubItemDialog.68cb993d61` | resolved | `components/github-item-dialog/discuss-item/conversation-tab-comment-card.tsx:91` |
| `auto.components.GitHubItemDialog.4aecf121e7` | Close | `components/github-item-dialog/land-pull-request/pr-actions-panel.tsx:103` |

</details>

<details><summary>A22 <code>components/workspace-cleanup</code> (7)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.workspace.cleanup.WorkspaceCleanupDialog.4a35c08764` | Review | `components/workspace-cleanup/scanning/use-workspace-cleanup-scan-lifecycle.ts:66` |
| `auto.components.workspace.cleanup.WorkspaceCleanupDialog.mergedStatus` | Merged | `components/workspace-cleanup/dialog/workspace-cleanup-pick-step.tsx:116` |
| `auto.components.workspace.cleanup.candidateRow.pinnedBlocker` | Pinned | `components/workspace-cleanup/candidate-list/workspace-cleanup-candidate-labels.ts:20` |
| `components.workspace.cleanup.row.idle` | Idle | `components/workspace-cleanup/candidate-list/workspace-cleanup-candidate-row.tsx:75` |
| `components.workspace.cleanup.runCard.show` | Show | `components/workspace-cleanup/removal/run/WorkspaceCleanupRunCardContent.tsx:136` |
| `components.workspace.cleanup.done.button` | Done | `components/workspace-cleanup/removal/run/workspace-cleanup-run-step.tsx:148` |
| `components.workspace.cleanup.deleting.statusWaiting` | Waiting | `components/workspace-cleanup/removal/run/workspace-cleanup-run-step.tsx:194` |

</details>

<details><summary>A23 <code>components/feature-tips</code> (7)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.feature.tips.FeatureTipsModal.c169298e4d` | Done | `components/feature-tips/CliSetupTipDialog.tsx:113` |
| `featureTips.sessionSearch.readyToastOpen` | Open | `components/feature-tips/use-session-search-tip-setup.ts:68` |
| `featureTips.eyebrowNew` | New | `components/feature-tips/BotsTeammateTipDialog.tsx:137` |
| `featureTips.botsTeammate.idle` | Idle | `components/feature-tips/BotsTipItemsVisual.tsx:163` |
| `featureTips.botsTeammate.closed` | Closed | `components/feature-tips/BotsTipItemsVisual.tsx:347` |
| `featureTips.botsTeammate.agentDone` | Done | `components/feature-tips/BotsTipSlackVisual.tsx:133` |
| `featureTips.botsTeammate.agentRunning` | Running | `components/feature-tips/BotsTipSlackVisual.tsx:134` |

</details>

<details><summary>A24 <code>components/emulator-pane</code> (7)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.emulator.pane.emulator.pane.toolbar.81b3571a07` | Connect | `components/emulator-pane/devices/emulator-pane-toolbar.tsx:152` |
| `auto.components.emulator.pane.emulator.pane.toolbar.statusConnected` | Connected | `components/emulator-pane/devices/emulator-pane-toolbar.tsx:40` |
| `auto.components.emulator.pane.MobileEmulatorAgentSetupGuide.d10ae98046` | Done | `components/emulator-pane/agent-setup/MobileEmulatorAgentSetupGuide.tsx:76` |
| `auto.components.emulator.pane.MobileEmulatorAgentSetupGuide.6d950431d2` | Hide | `components/emulator-pane/agent-setup/MobileEmulatorAgentSetupGuide.tsx:102` |
| `auto.components.emulator.pane.MobileEmulatorTabIntroCallout.6e051a40b7` | Hide | `components/emulator-pane/tab-intro/MobileEmulatorTabIntroCallout.tsx:50` |
| `emulator.picker.running` | Running | `components/emulator-pane/devices/emulator-device-picker.tsx:51` |
| `emulator.picker.stopped` | Stopped | `components/emulator-pane/devices/emulator-device-picker.tsx:54` |

</details>

<details><summary>A25 <code>src/main</code> (7)</summary>

| key | English | used in |
|---|---|---|
| `notifications.agentStatus.stopped` | stopped | `src/main/ipc/notifications/notification-options.ts:145` |
| `notifications.agentStatus.failed` | failed | `src/main/ipc/notifications/notification-options.ts:140` |
| `native.about.gpu.enabled` | Enabled | `src/main/menu/gpu-acceleration-about-panel.ts:23` |
| `native.about.gpu.disabled` | Disabled | `src/main/menu/gpu-acceleration-about-panel.ts:29` |
| `bots.connect.cancel` | Cancel | `src/main/runtime/rpc/methods/bots-connect.ts:61`<br>`src/main/runtime/rpc/server/runtime-rpc-mobile-bot-methods.ts:38`<br>`components/bots/connector-connect-parts.tsx:50`<br>`lib/bot-connector-host-calls.ts:272`<br>`lib/bot-connector-host-calls.ts:273`<br>`src/shared/rpc-contract/rpc-params-catalog.generated.ts:1507` |
| `bots.composio.disconnect` | Disconnect | `src/main/runtime/rpc/methods/bots-composio.ts:254`<br>`src/main/runtime/rpc/server/runtime-rpc-mobile-bot-methods.ts:28`<br>`components/bots/composio/BotComposioAppRow.tsx:143`<br>`components/bots/composio/ComposioCatalog.tsx:192`<br>`components/bots/composio/composio-client.ts:203`<br>`src/shared/rpc-contract/rpc-params-catalog.generated.ts:1495` |
| `bots.composio.connect` | Connect | `src/main/runtime/rpc/methods/bots-composio.ts:235`<br>`src/main/runtime/rpc/server/runtime-rpc-mobile-bot-methods.ts:25`<br>`components/bots/bot-connectors-host-fixture.tsx:375`<br>`components/bots/composio/ComposioCatalog.tsx:140`<br>`components/bots/composio/composio-client.ts:170`<br>`src/shared/rpc-contract/rpc-params-catalog.generated.ts:1492` |

</details>

<details><summary>A26 <code>components/mobile</code> (6)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.settings.MobilePairingConnectionOptions.ready` | Ready | `components/mobile/pairing/MobilePairingConnectionOptions.tsx:19` |
| `auto.components.mobile.MobileHero.3f90dbd274` | Done | `components/mobile/MobileHero.tsx:237` |
| `auto.components.mobile.slides.HomeSlide.cf3f98fa3f` | Disconnected | `components/mobile/slides/HomeSlide.tsx:98` |
| `auto.components.mobile.slides.WorktreeListSlide.357a519567` | Active | `components/mobile/slides/WorktreeListSlide.tsx:116` |
| `auto.components.mobile.slides.WorktreeListSlide.79a24ff530` | Pinned | `components/mobile/slides/WorktreeListSlide.tsx:68` |
| `auto.components.mobile.CustomNetworkAddressDialog.cancel` | Cancel | `components/mobile/NetworkInterfacePicker.tsx:127` |

</details>

<details><summary>A27 <code>components/sidebar</code> (4)</summary>

| key | English | used in |
|---|---|---|
| `settings.general.worktrees.cancelAdd` | Cancel | `components/sidebar/workspace-visibility/sources/WorktreeVisibilitySourceAddForm.tsx:122`<br>`components/sidebar/workspace-visibility/sources/WorktreeVisibilitySourceAddForm.tsx:177` |
| `components.sidebar.agentRowMenu.open` | Open | `components/sidebar/workspace-actions/context-menu/AgentRowMenuItems.tsx:100` |
| `workspace.links.checksFailed` | Failed | `components/sidebar/workspace-status/presentation/WorkspaceReviewChecksIndicator.tsx:18` |
| `workspace.links.checksPending` | Pending | `components/sidebar/workspace-status/presentation/WorkspaceReviewChecksIndicator.tsx:20` |

</details>

<details><summary>A28 <code>components/terminal-pane</code> (4)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.TerminalSearch.db234b7519` | Close | `components/terminal-pane/search/TerminalSearch.tsx:227` |
| `auto.components.terminal.pane.TerminalErrorToast.connectHost` | Connect | `components/terminal-pane/errors/TerminalErrorToast.tsx:254` |
| `auto.components.terminal.pane.TerminalProcessExitOverlay.close` | Close | `components/terminal-pane/process-exit/TerminalProcessExitOverlay.tsx:46` |
| `auto.components.terminal.pane.TerminalSleepingPaneOverlay.resume` | Resume | `components/terminal-pane/session-restore/spawn-deferral/TerminalSleepingPaneOverlay.tsx:96` |

</details>

<details><summary>A29 <code>components/diff-comments</code> (4)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.diff.comments.DiffCommentCard.109a791e7b` | Save | `components/diff-comments/DiffCommentCard.tsx:316` |
| `auto.components.diff.comments.DiffCommentCard.0203bed775` | Cancel | `components/diff-comments/DiffCommentCard.tsx:304` |
| `auto.components.diff.comments.DiffCommentCard.6978871a3d` | Open | `components/diff-comments/DiffCommentCard.tsx:209` |
| `auto.components.diff.comments.DiffCommentPopover.2b3ce6d394` | Cancel | `components/diff-comments/DiffCommentDraftCard.tsx:262`<br>`components/diff-comments/DiffCommentPopover.tsx:237` |

</details>

<details><summary>A30 <code>components/native-chat-recovery</code> (4)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.NativeChatResumeToast.resume` | Resume | `components/native-chat-recovery/toast/NativeChatResumeToast.tsx:273`<br>`components/native-chat-recovery/toast/NativeChatResumeToastRow.tsx:50` |
| `auto.components.NativeChatResumeToast.close` | Close | `components/native-chat-recovery/toast/NativeChatResumeToast.tsx:207` |
| `auto.components.NativeChatResumeToast.open` | Open | `components/native-chat-recovery/toast/NativeChatResumeToastRow.tsx:43` |
| `auto.components.NativeChatResumeToast.stateStopped` | Stopped | `components/native-chat-recovery/toast/NativeChatResumeToastRow.tsx:60` |

</details>

<details><summary>A31 <code>components/dashboard</code> (4)</summary>

| key | English | used in |
|---|---|---|
| `dashboardPopout.bucket.idle` | Idle | `components/dashboard/board/AgentKanbanBoard.tsx:46`<br>`components/dashboard/sidebar/AgentDashboardSidebarEntry.tsx:31` |
| `dashboardPopout.bucket.done` | Done | `components/dashboard/board/AgentKanbanBoard.tsx:44`<br>`components/dashboard/sidebar/AgentDashboardSidebarEntry.tsx:29` |
| `dashboardPopout.terminal.close` | Close | `components/dashboard/terminal-preview/AgentTerminalDialog.tsx:73` |
| `dashboardPopout.filters.review.closed` | Closed | `components/dashboard/board/agent-dashboard-filter-options.ts:104` |

</details>

<details><summary>A32 <code>lib/workspace</code> (4)</summary>

| key | English | used in |
|---|---|---|
| `workspace.activity.active` | Active | `lib/workspace/activity/worktree-status.ts:50` |
| `workspace.activity.failed` | Failed | `lib/workspace/activity/worktree-status.ts:62` |
| `workspace.activity.done` | Done | `lib/workspace/activity/worktree-status.ts:71` |
| `workspace.activity.inactive` | Inactive | `lib/workspace/activity/worktree-status.ts:74` |

</details>

<details><summary>A33 <code>src/shared</code> (4)</summary>

| key | English | used in |
|---|---|---|
| `bots.items.group.closed` | Closed | `src/shared/bots/bot-item-status-name.ts:34` |
| `bots.items.status.canceled` | Canceled | `src/shared/bots/bot-item-status-name.ts:19` |
| `bots.items.status.done` | Done | `src/shared/bots/bot-item-status-name.ts:17` |
| `bots.items.status.waiting` | Waiting | `src/shared/bots/bot-item-status-name.ts:13` |

</details>

<details><summary>A34 <code>components/agent-cli-update</code> (4)</summary>

| key | English | used in |
|---|---|---|
| `agentCliUpdate.update` | Update | `components/agent-cli-update/AgentCliUpdateButton.tsx:70`<br>`components/native-chat/host-access/native-chat-cli-update.ts:91`<br>`components/native-chat/messages/notices/NativeChatHostStatusLine.tsx:109`<br>`components/native-chat/session/options/controls/NativeChatModelCliUpdatePrompt.tsx:138`<br>`components/sidebar/updates/SidebarUpdatePill.tsx:102`<br>`components/sidebar/updates/sidebar-update-pill-model.ts:104`<br>`components/status-bar/updates/AgentCliUpdateList.tsx:94` |
| `agentCliUpdate.toastClose` | Close | `components/agent-cli-update/AgentCliAutoUpdateOptInCard.tsx:126`<br>`components/agent-cli-update/AgentCliUpdateToast.tsx:77` |
| `agentCliUpdate.queued` | Queued | `components/agent-cli-update/AgentCliUpdateToastList.tsx:104`<br>`components/status-bar/updates/AgentCliUpdateList.tsx:146` |
| `agentCliUpdate.open` | Open | `components/agent-cli-update/AgentCliUpdateToastList.tsx:86`<br>`components/native-chat/session/options/controls/NativeChatModelCliUpdatePrompt.tsx:133`<br>`components/status-bar/updates/AgentCliUpdateList.tsx:205` |

</details>

<details><summary>A35 <code>store/slices</code> (3)</summary>

| key | English | used in |
|---|---|---|
| `auto.store.slices.worktrees.localBaseRefRefreshDisable` | Disable | `store/slices/worktrees/create/local-base-ref-refresh-toast.tsx:362` |
| `auto.store.slices.worktrees.localBaseRefClose` | Close | `store/slices/worktrees/create/local-base-ref-local-only-toast.tsx:144`<br>`store/slices/worktrees/create/local-base-ref-refresh-toast.tsx:371` |
| `auto.store.slices.worktrees.localBaseRefSync` | Sync | `store/slices/worktrees/create/local-base-ref-local-only-copy.ts:106` |

</details>

<details><summary>A36 <code>components/onboarding</code> (3)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.Landing.c1cf168479` | Hide | `components/onboarding/landing/Landing.tsx:136` |
| `auto.components.onboarding.IntegrationsStep.c91a5782f1` | Connected | `components/onboarding/IntegrationsStep.tsx:158`<br>`components/onboarding/IntegrationsStep.tsx:54` |
| `components.onboarding.skipConfirmation.skip` | Skip | `components/onboarding/OnboardingSkipConfirmationDialog.tsx:26` |

</details>

<details><summary>A37 <code>components/worktree-creation</code> (3)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.worktree.creation.WorktreeCreationPanel.532aea14ce` | Cancel | `components/worktree-creation/WorktreeCreationTabStrip.tsx:41` |
| `auto.components.worktree.creation.WorktreeCreationPanel.cancelProvisioning` | Cancel | `components/worktree-creation/VmBuildSheet.tsx:155` |
| `auto.components.worktree.creation.VmBuildSheet.checkStatusFail` | fail | `components/worktree-creation/VmBuildFailureCard.tsx:122` |

</details>

<details><summary>A38 <code>components/ssh-authentication</code> (3)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.settings.SshPassphraseDialog.d5a234456f` | Cancel | `components/ssh-authentication/SshPassphraseDialog.tsx:209` |
| `auto.components.settings.SshPassphraseDialog.405066423c` | Unlock | `components/ssh-authentication/SshPassphraseDialog.tsx:220` |
| `auto.components.settings.SshPassphraseDialog.bec2c1318f` | Connect | `components/ssh-authentication/SshPassphraseDialog.tsx:219` |

</details>

<details><summary>A39 <code>components/provider-accounts</code> (3)</summary>

| key | English | used in |
|---|---|---|
| `accounts.antigravity.chatCancel` | Cancel | `components/provider-accounts/AntigravityChatApiKeyField.tsx:109` |
| `accounts.antigravity.apiKeySave` | Save | `components/provider-accounts/AntigravityChatApiKeyField.tsx:105` |
| `accounts.claude.switchSessions.idle` | Idle | `components/provider-accounts/account-switch/AccountSwitchSessionTree.tsx:308` |

</details>

<details><summary>A40 <code>components/wsl-move</code> (3)</summary>

| key | English | used in |
|---|---|---|
| `wslMove.cancel` | Cancel | `components/wsl-move/WslMoveNotMovingList.tsx:80`<br>`components/wsl-move/WslMovePreviewBody.tsx:149` |
| `wslMove.result.close` | Close | `components/wsl-move/WslMoveResultBody.tsx:179` |
| `wslMove.step.done` | Done | `components/wsl-move/wsl-move-copy.ts:168` |

</details>

<details><summary>A41 <code>components/languages</code> (3)</summary>

| key | English | used in |
|---|---|---|
| `languages.done` | Done | `components/languages/LanguagePickerView.tsx:228`<br>`components/languages/LanguageRequestForm.tsx:102` |
| `languages.suggestionClose` | Close | `components/languages/LanguagePackSuggestionToast.tsx:36` |
| `languages.suggestionInstall` | Install | `components/languages/LanguagePackSuggestionToast.tsx:79` |

</details>

<details><summary>A42 <code>web/pairing</code> (2)</summary>

| key | English | used in |
|---|---|---|
| `auto.web.WebConnect.b411ec0069` | Connect | `web/pairing/WebConnect.tsx:237` |
| `auto.web.pairingSecurity.hide` | Hide | `web/pairing/WebPairingSecurityNotice.tsx:33` |

</details>

<details><summary>A43 <code>components/file-actions</code> (2)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.QuickOpen.73b2c581f1` | Close | `components/file-actions/quick-open/QuickOpen.tsx:360` |
| `auto.components.QuickOpen.61b1c871a6` | Open | `components/file-actions/quick-open/QuickOpen.tsx:358` |

</details>

<details><summary>A44 <code>components/maintenance</code> (2)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.UpdateCard.f58b5c57a6` | New: | `components/maintenance/update-card/UpdateAvailableCardContent.tsx:58`<br>`components/maintenance/update-card/UpdateDownloadCardContent.tsx:47` |
| `auto.components.UpdateCard.ec8fe71cfc` | Update | `components/maintenance/update-card/UpdateAvailableCardContent.tsx:108`<br>`components/maintenance/update-card/UpdateAvailableCardContent.tsx:173`<br>`components/sidebar/sidebar-feedback/FeedbackUpdatePromptDialog.tsx:56` |

</details>

<details><summary>A45 <code>components/worktree-jump</code> (2)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.WorktreeJumpPalette.75499e01d9` | Close | `components/worktree-jump/worktree-jump-palette-surface.tsx:273` |
| `auto.components.WorktreeJumpPalette.45def60329` | Open | `components/worktree-jump/worktree-jump-palette-surface.tsx:267` |

</details>

<details><summary>A46 <code>components/ui</code> (2)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.ui.sheet.1189e9fe0a` | Close | `components/ui/sheet.tsx:118` |
| `components.ui.dialog.cancel` | Cancel | `components/ui/dialog-parts.tsx:30` |

</details>

<details><summary>A47 <code>components/terminal-quick-commands</code> (2)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.terminal.quick.commands.TerminalQuickCommandDialogFooter.2e2b958dfc` | Save | `components/terminal-quick-commands/TerminalQuickCommandDialogFooter.tsx:40` |
| `auto.components.terminal.quick.commands.TerminalQuickCommandDialogFooter.28370f16b9` | Cancel | `components/terminal-quick-commands/TerminalQuickCommandDialogFooter.tsx:25` |

</details>

<details><summary>A48 <code>components/stats</code> (2)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.stats.usage.overview.sections.57d1448ef8` | Enable | `components/stats/usage-overview-sections.tsx:278` |
| `auto.components.stats.usage.overview.sections.statusEnabled` | Enabled | `components/stats/usage-overview-sections.tsx:258` |

</details>

<details><summary>A49 <code>components/shared</code> (2)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.shared.MacFolderAccessFixDialog.done` | Done | `components/shared/MacFolderAccessFixDialog.tsx:178` |
| `auto.components.shared.MacFolderAccessFixDialog.cancel` | Cancel | `components/shared/MacFolderAccessFixDialog.tsx:194`<br>`components/shared/MacFolderAccessFixDialog.tsx:211`<br>`components/shared/MacFolderAccessFixDialog.tsx:227` |

</details>

<details><summary>A50 <code>components/floating-terminal</code> (2)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.floating.terminal.FloatingTerminalOrchestrationDialog.630c0ac8c8` | Installed | `components/floating-terminal/orchestration/FloatingTerminalOrchestrationDialog.tsx:86` |
| `auto.components.floating.terminal.FloatingTerminalPanel.bbc177f98f` | Enable | `components/floating-terminal/orchestration/FloatingTerminalOrchestrationCard.tsx:43` |

</details>

<details><summary>A51 <code>components/dictation</code> (2)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.dictation.DictationIndicator.cancel` | Cancel | `components/dictation/DictationIndicator.tsx:290`<br>`components/feature-tips/VoiceDictationFeatureTipVisual.tsx:37` |
| `speechModelUpdate.pill.install` | Install | `components/dictation/DictationSetupPill.tsx:148` |

</details>

<details><summary>A52 <code>components/artifacts</code> (2)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.artifacts.ArtifactDetailHeader.close` | Close | `components/artifacts/ArtifactDetailHeader.tsx:72` |
| `auto.components.artifacts.ArtifactListTableHeader.updated` | Updated | `components/artifacts/ArtifactListFilterMenu.tsx:63`<br>`components/artifacts/ArtifactListTableHeader.tsx:37` |

</details>

<details><summary>A53 <code>components/managed-runtime</code> (2)</summary>

| key | English | used in |
|---|---|---|
| `components.managed-runtime.update` | Update | `components/managed-runtime/managed-runtime-install-view.ts:165` |
| `components.managed-runtime.cancelShort` | Cancel | `components/managed-runtime/managed-runtime-install-card.ts:88`<br>`components/managed-runtime/managed-runtime-install-view.ts:84` |

</details>

<details><summary>A54 <code>components/wsl-drive-project</code> (2)</summary>

| key | English | used in |
|---|---|---|
| `wslDriveProject.cancel` | Cancel | `components/wsl-drive-project/WslDriveHostFolderChoice.tsx:112`<br>`components/wsl-drive-project/WslDriveProjectGitRow.tsx:193`<br>`components/wsl-drive-project/WslDriveRuntimeProjectAsk.tsx:269` |
| `wslDriveUnc.cancel` | Cancel | `components/wsl-drive-project/WslDriveUncConversionRow.tsx:97` |

</details>

<details><summary>A55 <code>runtime/hosts</code> (2)</summary>

| key | English | used in |
|---|---|---|
| `runtime.health.available` | Connected | `runtime/hosts/display/runtime-host-copy.ts:20` |
| `runtime.health.disconnected` | Disconnected | `runtime/hosts/display/runtime-host-copy.ts:24` |

</details>

<details><summary>A56 <code>runtime/window-ownership</code> (2)</summary>

| key | English | used in |
|---|---|---|
| `window.ownership.showAction` | Show | `runtime/window-ownership/window-ownership-moved-toast.ts:111` |
| `ownership.createdElsewhere.show` | Show | `runtime/window-ownership/window-ownership-created-elsewhere-toast.ts:106` |

</details>

<details><summary>A57 <code>lib/browser</code> (1)</summary>

| key | English | used in |
|---|---|---|
| `browser.googleCookieClear.cancel` | Cancel | `lib/browser/cookies/browser-google-cookie-clear.ts:120` |

</details>

<details><summary>A58 <code>app-shell/chrome</code> (1)</summary>

| key | English | used in |
|---|---|---|
| `auto.App.e960d18540` | Close | `app-shell/chrome/WindowControls.tsx:61` |

</details>

<details><summary>A59 <code>components/macos-permissions</code> (1)</summary>

| key | English | used in |
|---|---|---|
| `auto.hooks.useMacosTccPromptNotice.close` | Close | `components/macos-permissions/FullDiskAccessNudgeToast.tsx:46` |

</details>

<details><summary>A60 <code>(no static usage)</code> (1)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.settings.token.source.control.integration.cards.statusConnected` | Connected | - |

</details>

<details><summary>A61 <code>components/runtime-access</code> (1)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.settings.RuntimeHostAccessForm.cancel` | Cancel | `components/runtime-access/RuntimeHostAccessForm.tsx:219`<br>`components/runtime-access/RuntimeRepairDialog.tsx:182` |

</details>

<details><summary>A62 <code>components/ssh-host-recovery</code> (1)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.settings.moveAnyway.cancel` | Cancel | `components/ssh-host-recovery/SshHostMoveAnywayAction.tsx:107` |

</details>

<details><summary>A63 <code>lib/files</code> (1)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.right.sidebar.FileExplorerRow.1a3df04ae1` | Open | `lib/files/download/downloaded-file-toast.ts:27` |

</details>

<details><summary>A64 <code>components/dismiss</code> (1)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.confirmation.dialog.56f5c60e0c` | Cancel | `components/dismiss/confirmation/ConfirmationDialogSurface.tsx:234` |

</details>

<details><summary>A65 <code>components/orca-profiles</code> (1)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.orca.profiles.signout.confirm.cancel` | Cancel | `components/orca-profiles/OrcaProfileSignOutConfirmDialog.tsx:73` |

</details>

<details><summary>A66 <code>components/plugins</code> (1)</summary>

| key | English | used in |
|---|---|---|
| `auto.components.pluginCatalog.PluginCatalogLayout.installed` | Installed | `components/plugins/list/PluginCatalogLayout.tsx:63` |

</details>

<details><summary>A67 <code>ssh/ssh-connect-verb.ts:23</code> (1)</summary>

| key | English | used in |
|---|---|---|
| `auto.ssh.sshConnectVerb.connect` | Connect | `ssh/ssh-connect-verb.ts:23` |

</details>

<details><summary>A68 <code>components/agent-session-continuation</code> (1)</summary>

| key | English | used in |
|---|---|---|
| `components.native-chat.question.cancel` | Cancel | `components/agent-session-continuation/AgentSessionContinuationDialog.tsx:384`<br>`components/native-chat/prompts/NativeChatQuestionCardHeader.tsx:114` |

</details>

<details><summary>A69 <code>components/contextual-tours</code> (1)</summary>

| key | English | used in |
|---|---|---|
| `components.contextualTours.badgeNew` | New | `components/contextual-tours/ContextualTourOverlaySurface.tsx:217` |

</details>

<details><summary>A70 <code>components/tab-group</code> (1)</summary>

| key | English | used in |
|---|---|---|
| `components.tabGroup.splitPaneLanding.new` | New | `components/tab-group/landing/SplitPaneLanding.tsx:275` |

</details>

<details><summary>A71 <code>lib/agent-session</code> (1)</summary>

| key | English | used in |
|---|---|---|
| `components.agentNotes.targetActive` | active | `lib/agent-session/messaging/terminal/active-agent-note-send-result.ts:65` |

</details>

<details><summary>A72 <code>components/sparse</code> (1)</summary>

| key | English | used in |
|---|---|---|
| `sparsePreset.cancel` | Cancel | `components/sparse/SparseCheckoutPresetDraftForm.tsx:147` |

</details>

<details><summary>A73 <code>lib/provider-accounts</code> (1)</summary>

| key | English | used in |
|---|---|---|
| `accounts.claude.switchSessions.review` | Review | `lib/provider-accounts/account-switch-toasts.ts:112`<br>`lib/provider-accounts/account-switch-toasts.ts:218` |

</details>

<details><summary>A74 <code>lib/orchestration-session-worker-status.ts:119</code> (1)</summary>

| key | English | used in |
|---|---|---|
| `bots.activity.idle` | Idle | `lib/orchestration-session-worker-status.ts:119` |

</details>

<details><summary>A75 <code>src/cli</code> (1)</summary>

| key | English | used in |
|---|---|---|
| `bots.chats.open` | Open | `src/cli/bots/bot.ts:144`<br>`src/main/runtime/rpc/methods/bots-chat-reach.ts:82`<br>`src/main/runtime/rpc/methods/bots-chats.ts:112`<br>`components/bots/BotChatRowMenu.tsx:54`<br>`src/shared/rpc-contract/rpc-params-catalog.generated.ts:1482` |

</details>

## Appendix B: keys with a date or time placeholder

| key | English | Thai now |
|---|---|---|
| `browser.cookieRefresh.rowRefreshed` | refreshed {{time}} | _(not translated)_ |
| `browser.cookieRefresh.rowImported` | imported {{time}} | _(not translated)_ |
| `browser.cookieRefresh.rowSummary` | {{source}} · {{scope}} · {{when}} | _(not translated)_ |
| `settings.browser.passwords.lastUsed` | Used {{when}} | ใช้เมื่อ {{when}} |
| `settings.bots.lookAround.firstLook` | First look: {{time}} | ตรวจดูครั้งแรก: {{time}} |
| `settings.bots.tidyUp.everyDayAfterLine` | Every day after {{time}} | ทุกวันหลัง {{time}} |
| `settings.bots.tidyUp.everySevenDaysAfterLine` | Every 7 days after {{time}} | ทุก 7 วันหลัง {{time}} |
| `settings.about.status.heldUntil` | {{version}} on hold until {{date}} | พัก {{version}} ไว้จนถึง {{date}} |
| `settings.about.status.heldNarrow` | {{version}} held · {{date}} | พัก {{version}} ไว้ · {{date}} |
| `auto.components.GitHubItemDialog.updatedRelativeTime` | updated {{time}} | อัปเดต {{time}} |
| `auto.components.GitHubItemDialog.middotUpdatedRelativeTime` | · updated {{time}} | · อัปเดต {{time}} |
| `auto.components.LinearIssueWorkspace.issueUpdated` | Updated {{time}} | อัปเดตเมื่อ {{time}} |
| `auto.components.PullRequestPage.updatedRelativeTime` | updated {{time}} | อัปเดต {{time}} |
| `auto.components.status.bar.StatusBar.claudeResetOptionLeftUntil` | {{count}} left · use by {{date}} | เหลือ {{count}} · ใช้ภายใน {{date}} |
| `auto.components.status.bar.tooltip.updatedAgo` | Updated {{time}} | อัปเดตเมื่อ {{time}} |
| `auto.components.stats.usageFormatters.updatedAt` | Updated {{time}} | อัปเดตเมื่อ {{time}} |
| `auto.components.skills.managedInstall.installedOn` | Installed {{date}} | ติดตั้งเมื่อ {{date}} |
| `auto.components.skills.managedInstall.versionCurrent` | {{date}} (installed) | {{date}} (ติดตั้งแล้ว) |
| `auto.components.sidebar.AutoRenameFailedDialog.errorDetailsAt` | Error details · {{time}} | รายละเอียดข้อผิดพลาด · {{time}} |
| `auto.components.sidebar.CacheTimer.expiresIn` | Prompt cache expires in {{time}} | แคช prompt จะหมดอายุใน {{time}} |
| `auto.components.settings.RuntimePairingUrlGenerator.unusedLinkExpires` | Unused link expires at {{time}} | ลิงก์ที่ยังไม่ใช้จะหมดอายุเวลา {{time}} |
| `auto.components.settings.GrokAccountsSection.c6d1a8f4e2` | Resets {{when}} | รีเซ็ต {{when}} |
| `auto.components.settings.CursorAccountsSection.resets` | Resets {{when}} | รีเซ็ต {{when}} |
| `auto.components.settings.serverList.lastSeen` | Last seen {{when}} | เห็นล่าสุด {{when}} |
| `auto.components.settings.CopilotAccountsSection.resets` | Resets {{when}} | รีเซ็ต {{when}} |
| `auto.components.right.sidebar.ChecksPanel.review.auto_retry` | Orca will retry at {{time}}. | Orca จะลองใหม่เวลา {{time}} |
| `auto.components.right.sidebar.ChecksPanel.reviewUpdatedAt` | {{review}} updated {{time}} | {{review}} อัปเดตเมื่อ {{time}} |
| `auto.components.right.sidebar.checks.panel.runTime.started` | Started {{time}} | เริ่ม {{time}} |
| `auto.components.right.sidebar.checks.panel.runTime.finished` | Finished {{time}} | เสร็จ {{time}} |
| `auto.components.dashboard.DashboardAgentRow.startedAgo` | started {{time}} | _(not translated)_ |
| `auto.components.dashboard.DashboardAgentRow.doneAgo` | done {{time}} | _(not translated)_ |
| `auto.components.automations.automation.list.last.run.statusWithRelative` | {{status}} {{relative}} | {{status}} {{relative}} |
| `auto.components.automations.automation.schedule.label.280ccd2701` | Daily at {{time}} | ทุกวันเวลา {{time}} |
| `auto.components.automations.automation.schedule.label.3f1422adc1` | Weekdays at {{time}} | วันธรรมดาเวลา {{time}} |
| `auto.components.automations.automation.schedule.label.cc71e252ba` | {{day}}s at {{time}} | ทุกวัน {{day}} เวลา {{time}} |
| `auto.components.automations.runHistory.occurrencesWithLatestCount_other` | {{count}} times, most recently {{date}} | {{count}} ครั้ง ล่าสุดเมื่อ {{date}} |
| `auto.components.automations.runIdentity.scheduledAt` | Scheduled {{time}} | กำหนดไว้ {{time}} |
| `auto.components.automations.runIdentity.startedAt` | Started {{time}} | เริ่ม {{time}} |
| `auto.components.artifacts.updatedAt` | Updated {{when}} | _(not translated)_ |
| `auto.components.artifacts.expires` | Link expires {{when}} | _(not translated)_ |
| `components.native-chat.failureWords.usageLimitResetsAt` | It resets at {{when}}. | จะรีเซ็ตเวลา {{when}} |
| `components.native-chat.approval.countdown` | Claude denies it on its own in {{time}} if nobody answers. | _(not translated)_ |
| `components.native-chat.githubPeek.updated` | updated {{time}} | อัปเดต {{time}} |
| `components.native-chat.usageLimitActions.cancelAt` | Don't continue at {{time}} | ไม่ต้องทำต่อเวลา {{time}} |
| `components.native-chat.usageLimitActions.statusCanContinueAtAuto` | You can continue at {{time}}. Orca will continue this chat at {{autoTime}}. | ทำต่อได้เวลา {{time}} Orca จะทำแชตนี้ต่อเวลา {{autoTime}} |
| `components.native-chat.usageLimitActions.statusCanContinueAtNoAuto` | You can continue at {{time}}. Orca won't continue this chat automatically. | ทำต่อได้เวลา {{time}} Orca จะไม่ทำแชตนี้ต่ออัตโนมัติ |
| `components.native-chat.usageLimitActions.statusCanContinueAt` | You can continue at {{time}}. | ทำต่อได้เวลา {{time}} |
| `components.native-chat.usageLimitActions.accountOutOfQuota` | {{account}} is out of quota until {{time}} | {{account}} หมดโควตาจนถึง {{time}} |
| `components.native-chat.usageLimitActions.statusAccountOutOfQuota` | {{account}} is out of quota until {{time}}. | {{account}} หมดโควตาจนถึง {{time}} |
| `components.native-chat.usageLimitActions.unnamedAccountOutOfQuota` | That account is out of quota until {{time}} | บัญชีนั้นหมดโควตาจนถึง {{time}} |
| `components.native-chat.usageLimitActions.statusUnnamedAccountOutOfQuota` | That account is out of quota until {{time}}. | บัญชีนั้นหมดโควตาจนถึง {{time}} |
| `components.native-chat.usageLimitActions.backAt` | Back at {{time}} | กลับมาเวลา {{time}} |
| `components.native-chat.usageLimitActions.backOn` | Back {{time}} | กลับมา {{time}} |
| `components.native-chat.usageLimitActions.autoAt` | Auto at {{time}} | อัตโนมัติเวลา {{time}} |
| `components.native-chat.usageLimitActions.autoOn` | Auto {{time}} | อัตโนมัติ {{time}} |
| `components.native-chat.usageLimitActions.accountOutOfQuotaAuto` | {{account}} is out of quota until {{time}} · Auto at {{autoTime}} | {{account}} หมดโควตาจนถึง {{time}} · อัตโนมัติเวลา {{autoTime}} |
| `components.native-chat.usageLimitActions.unnamedAccountOutOfQuotaAuto` | That account is out of quota until {{time}} · Auto at {{autoTime}} | บัญชีนั้นหมดโควตาจนถึง {{time}} · อัตโนมัติเวลา {{autoTime}} |
| `components.native-chat.usageLimitActions.statusUnknownAuto` | Reset time unknown. Orca will continue this chat at {{time}}. | ไม่ทราบเวลารีเซ็ต Orca จะทำแชตนี้ต่อเวลา {{time}} |
| `components.native-chat.usageLimitActions.statusAccountOutOfQuotaAuto` | {{account}} is out of quota until {{time}}. Orca will continue this chat at {{autoTime}}. | {{account}} หมดโควตาจนถึง {{time}} Orca จะทำแชตนี้ต่อเวลา {{autoTime}} |
| `components.native-chat.usageLimitActions.statusUnnamedAccountOutOfQuotaAuto` | That account is out of quota until {{time}}. Orca will continue this chat at {{autoTime}}. | บัญชีนั้นหมดโควตาจนถึง {{time}} Orca จะทำแชตนี้ต่อเวลา {{autoTime}} |
| `components.native-chat.usageLimitActions.continuesAt` | Continues at {{time}} | ทำต่อเวลา {{time}} |
| `components.native-chat.usageLimitActions.resumeOnResetAt` | Resume when usage resets ({{time}}) | ทำต่อเมื่อการใช้งานรีเซ็ต ({{time}}) |
| `components.native-chat.usageLimitAutoContinue.scheduled` | Orca will continue this chat at {{time}}. | Orca จะทำแชตนี้ต่อเวลา {{time}} |
| `components.native-chat.automationRun.due` | Due {{time}} | ครบกำหนด {{time}} |
| `components.native-chat.automationRun.reusedFrom` | Reused event: {{what}} · from {{time}} | ใช้เหตุการณ์ซ้ำ: {{what}} · จาก {{time}} |
| `components.native-chat.automationRun.factsAt` | {{facts}} · {{time}} | {{facts}} · {{time}} |
| `components.native-chat.automationRun.accessibleNameAt` | Automation run. {{label}}: {{name}}. {{reason}}. {{time}}. | การรันระบบอัตโนมัติ {{label}}: {{name}} {{reason}} {{time}} |
| `components.native-chat.automationRun.accessibleNameNoReasonAt` | Automation run. {{label}}: {{name}}. {{time}}. | การรันระบบอัตโนมัติ {{label}}: {{name}} {{time}} |
| `components.native-chat.automationRun.noReplyBy` | No reply by {{time}} | ไม่มีการตอบกลับภายใน {{time}} |
| `components.native-chat.automationRun.nothingBy` | Nothing by {{time}} | ไม่มีอะไรภายใน {{time}} |
| `components.native-chat.automationRun.thenAt` | Runs once at {{time}} | ทำงานครั้งเดียวเวลา {{time}} |
| `components.native-chat.automationRun.thenOnceBy` | Runs once; at {{time}} if nothing came | ทำงานครั้งเดียว หรือเวลา {{time}} หากไม่มีอะไรเข้ามา |
| `components.native-chat.automationRun.until` | Until {{time}} | จนถึง {{time}} |
| `components.native-chat.notes.atTime` | at {{time}} | เวลา {{time}} |
| `components.native-chat.notes.seekValue` | {{time}} of {{duration}} | {{time}} จาก {{duration}} |
| `components.native-chat.notes.movedToFrame` | Showing the frame at {{time}}. | กำลังแสดงเฟรมที่ {{time}} |
| `components.settings.workspaceCleanup.status.lastRunFailed` | Last run {{when}} couldn't finish: {{error}} | การรันล่าสุด {{when}} ทำไม่เสร็จ: {{error}} |
| `components.settings.workspaceCleanup.status.lastRunNothing` | Last run {{when}} removed nothing. | การรันล่าสุด {{when}} ไม่ได้นำอะไรออก |
| `components.settings.workspaceCleanup.status.lastRunFreed_other` | Last run {{when}} removed {{count}} workspaces and freed {{size}}. | การรันล่าสุด {{when}} นำ workspace ออก {{count}} รายการและคืนพื้นที่ {{size}} |
| `components.settings.workspaceCleanup.status.lastRunRemoved_other` | Last run {{when}} removed {{count}} workspaces. | การรันล่าสุด {{when}} นำ workspace ออก {{count}} รายการ |
| `components.settings.workspaceCleanup.status.nextRun` | Next run {{when}}. | การรันครั้งถัดไป {{when}} |
| `components.settings.workspaceCleanup.status.lastRunChats_other` | Last run {{when}} deleted {{count}} chats from deleted workspaces. | การรันล่าสุด {{when}} ลบแชต {{count}} รายการจาก workspace ที่ลบแล้ว |
| `accounts.antigravity.expiredUnused` | Expired {{date}} · not saved | หมดอายุ {{date}} · ยังไม่ได้บันทึก |
| `accounts.antigravity.expiredOn` | Expired {{date}} | หมดอายุ {{date}} |
| `accounts.antigravity.lastReadAgo` | Last read {{time}} | อ่านล่าสุด {{time}} |
| `resourceManager.pty.observedTime` | Last observed {{time}} | _(not translated)_ |
| `nativeChat.messageTime.yesterday` | Yesterday {{time}} | _(not translated)_ |
| `profileState.copyChoice.lastSaved` | Last saved {{time}}. | _(not translated)_ |
| `profileState.repairChoice.sectionRestored` | {{section}}: restored from the backup saved {{time}}. | _(not translated)_ |
| `editorConflicts.snapshotCapturedAt` | Snapshot captured at {{time}}. | _(not translated)_ |
| `bots.row.waitingForUntil` | Waiting for {{label}} · until {{time}} | กำลังรอ {{label}} · จนถึง {{time}} |
| `bots.slack.setup.linkUntil` | (works once, until {{time}}). | _(not translated)_ |
| `bots.slack.approve.noteUntil` | Works once, until {{time}}. Sign in to Slack as yourself there; Orca Cloud passes the approval back to {{host}}. | _(not translated)_ |
| `bots.slack.approve.noteUntilHere` | Works once, until {{time}}. Sign in to Slack as yourself there. | _(not translated)_ |
| `bots.automations.ranAt` | Ran {{time}} | ทำงานเมื่อ {{time}} |
| `bots.automations.nextAt` | next {{time}} | ครั้งถัดไป {{time}} |
| `bots.webhooks.lastCallLower` | last call {{ago}} | เรียกล่าสุด {{ago}} |
| `bots.webhooks.status.lastCall` | Last call {{ago}} | เรียกล่าสุด {{ago}} |
| `bots.upNext.looked` | Looked {{time}} | สำรวจเมื่อ {{time}} |
| `bots.upNext.lookedYesterday` | Looked yesterday {{time}} | สำรวจเมื่อวาน {{time}} |
| `bots.waits.until` | Until {{time}} | จนถึง {{time}} |
| `bots.share.updatedAt` | Updated {{date}} | อัปเดตเมื่อ {{date}} |
| `bots.share.receive.haveDetail` | {{name}} · made {{date}} | {{name}} · สร้างเมื่อ {{date}} |
| `bots.share.review.suggested` | Suggested · {{when}} | _(not translated)_ |
| `bots.share.review.byline` | {{who}} · {{date}} · Not reviewed | _(not translated)_ |
| `bots.panel.tomorrowAt` | tomorrow {{time}} | พรุ่งนี้ {{time}} |
| `bots.panel.idleNext` | Idle · next {{when}} · {{name}} | ว่าง · ครั้งถัดไป {{when}} · {{name}} |
| `bots.panel.nextAt` | Next {{when}} | ครั้งถัดไป {{when}} |
| `bots.upcoming.morningsAt` | each morning at {{time}} | ทุกเช้าเวลา {{time}} |
| `bots.upcoming.today` | Today at {{time}} | วันนี้เวลา {{time}} |
| `bots.upcoming.tomorrow` | Tomorrow at {{time}} | พรุ่งนี้เวลา {{time}} |
| `bots.upcoming.tidyEveryDayAfter` | Every day after {{time}} | ทุกวันหลัง {{time}} |
| `bots.upcoming.tidyEveryWeekAfter` | Every 7 days after {{time}} | ทุก 7 วันหลัง {{time}} |
| `bots.settingsPage.yesterdayAt` | yesterday {{time}} | เมื่อวาน {{time}} |
| `bots.settingsPage.lastLooked` | last looked {{when}} | ตรวจดูล่าสุด {{when}} |
| `bots.settingsPage.lastTidied` | last tidied {{when}} | จัดระเบียบล่าสุด {{when}} |
| `bots.chats.closedOn` | closed {{date}} | ปิดเมื่อ {{date}} |
| `bots.items.activity.commentLabel` | {{name}}, {{time}} | {{name}}, {{time}} |
| `bots.items.activity.snoozed` | snoozed this until {{when}} | เลื่อนรายการนี้ไปจนถึง {{when}} |
| `bots.items.row.waitingOnUntil` | Waiting on {{what}} · until {{when}} | รอ {{what}} · จนถึง {{when}} |
| `bots.items.row.waitingOnReminderAt` | Waiting on reminder · {{when}} | รอการเตือน · {{when}} |
| `bots.items.snooze.until` | Snoozed until {{when}} | เลื่อนไว้จนถึง {{when}} |
| `bots.items.snooze.rowUntil` | until {{when}} | จนถึง {{when}} |
| `bots.usageLimit.continuesAt` | Continues at {{time}} | ทำต่อเวลา {{time}} |
| `bots.usageLimit.hitLimit` | Hit limit · resets {{time}} | ถึงขีดจำกัด · รีเซ็ต {{time}} |
| `bots.usageLimit.continuesTip` | Continues automatically at {{time}} | ทำต่อโดยอัตโนมัติเวลา {{time}} |
| `bots.usageLimit.hitTip` | {{agent}} hit its usage limit · resets {{time}} | {{agent}} ใช้งานถึงขีดจำกัด · รีเซ็ต {{time}} |
| `bots.usageLimit.continuesShort` | Continues {{time}} | ทำต่อ {{time}} |
| `bots.usageLimit.resumesDetail` | Resumes {{time}} | กลับมาทำงาน {{time}} |
| `bots.usageLimit.resetsDetail` | Resets {{time}} | รีเซ็ต {{time}} |
| `bots.discord.setup.inviteNoteUntil` | Works once, until {{time}}. Orca leaves any unrecognized server automatically. | _(not translated)_ |
| `bots.telegram.setup.waitingCountdown` | Waiting for Telegram · expires in {{time}} | _(not translated)_ |
| `bots.lark.setup.waitingCountdown` | Waiting for scan · expires in {{time}} | _(not translated)_ |
