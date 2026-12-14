# Upstream key splits

Maintained by hand (not generated). A language pack cannot split a key: when one Orca key is shown both as an action (button) and as a state (status/badge), or in two places that need different Thai, the pack uses one wording that fits every usage and the key is logged here. The list is the basis for proposing separate keys to stablyai/orca.

Find candidates in `reports/shared-keys.md` (section 1, action/state words used from more than one place). See GLOSSARY.md → Button vs status.

| key | English | usages (file:line) | Thai chosen for now | proposed split | status |
| --- | --- | --- | --- | --- | --- |
| _none yet_ | | | | | |

Status values: `logged` (wording compromise in the pack), `proposed` (issue/PR opened upstream, link it), `split upstream` (Orca now has separate keys; update the pack and remove the row).

## Missing separator (not a split, needs an upstream fix)

A pack cannot add whitespace that Orca's own layout leaves out: a trailing space in the Thai would differ from the English source and be fragile.

| key | English | usage (file:line, stablyai/orca b08a362) | effect | proposed fix | status |
| --- | --- | --- | --- | --- | --- |
| `auto.components.automations.ExternalAutomationManagers.5820648765` | `Last` (no trailing space) | `src/renderer/src/components/automations/external/ExternalAutomationManagers.tsx:228-231` | The label is followed by `formatExternalDate(...)` on the next JSX line with no `{' '}`, so the date is glued to it in every language ("ล่าสุด14 ธ.ค. 2569", English "Last…" too). The sibling `next` key at line 214-216 has `{' '}`. | Add `{' '}` after the `Last` call, or use one key with a placeholder: `Last {{date}}`. | logged |
