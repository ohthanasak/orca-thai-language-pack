# Releasing

How to ship a new version from `tools` to `main`. Read [AGENTS.md](AGENTS.md) first. Tags are immutable: if something is wrong after a tag is pushed, release a new version.

## Shipped files

Only these files go to `main`:

```
orca-plugin.json
locales/th.json
assets/cover.webp
README.md
LICENSE
GLOSSARY.md
glossary/terms.json
.gitattributes
.gitignore
```

Never copy `source/`, `scripts/`, `test/`, `reports/`, `parked/`, `package.json`, `AGENTS.md`, `CLAUDE.md` or this file to `main`.

## Steps

1. **On `tools`:** `npm run check` (100% coverage, 0 errors) and `npm test` pass; the working tree is clean.
2. **Bump the version** to `X.Y.Z` in `orca-plugin.json` and `package.json`; commit on `tools` (`chore: bump version to X.Y.Z`).
3. **Check out `main`** and bring over only the shipped files that changed:

   ```sh
   git checkout main
   git pull --ff-only
   git checkout tools -- orca-plugin.json locales/th.json glossary/terms.json GLOSSARY.md   # plus any other shipped file that changed
   git status   # only shipped files may appear
   ```

   `README.md` differs on purpose: `main` has a short "Maintainers" section, `tools` has the full command table. Do not copy it with `git checkout tools -- README.md`; port user-facing changes by hand.
4. **Size check.** Our own guideline is a tree of about 3 MB; going slightly over is fine, but note the size in the release report. The limits that matter:

   - Orca enforces 5 MiB (5,242,880 bytes) per language pack file and 50 MiB for the whole plugin. Stop before pushing if `locales/th.json` gets near 5 MiB.
   - The catalog has a separate size review that can hold a release as `under-review` until it is cleared. It has no published threshold, and staying under 3 MB does not rule a hold out: v0.1.0 (8.04 MB), v0.1.1 (5.09 MB) and v0.1.2 (2.73 MB) were all held on 2026-12-14, and v0.1.2 was listed about half an hour later.

   ```sh
   git ls-files -z | xargs -0 du -cb | tail -1
   ```
5. **Validate:** `orca plugin validate .`
6. **Verify identity** (repo-local config must be the noreply address):

   ```sh
   git config user.name    # ohthanasak
   git config user.email   # 52706046+ohthanasak@users.noreply.github.com
   ```
7. **Commit and tag:**

   ```sh
   git commit -m "chore: release vX.Y.Z"
   git tag -a vX.Y.Z -m "vX.Y.Z"
   git log -1 --format='%an <%ae> | %cn <%ce>'
   git cat-file tag vX.Y.Z | grep tagger
   ```
8. **Push** `main` and the tag: `git push origin main vX.Y.Z`
9. **Merge back:** `git checkout tools && git merge --no-ff --no-commit main`. Because `main` is a trimmed subset, check `git status` and restore any tools file git wants to delete (`git checkout HEAD -- <path>`) and keep the tools `README.md` (`git checkout HEAD -- README.md`, then re-apply the user-facing changes) before committing. Run `npm run check` and `npm test`, then push `tools`.

## Catalog listing

- The Orca community catalog indexer runs about every 30 minutes and reads `main` plus `vX.Y.Z` tags.
- Status: <https://onorca.dev/plugins/ohthanasak/orca-thai-language-pack>
- The GitHub repo must carry the topic `orca-plugin`.
- Cover: `assets/cover.webp`, 1600x1000, referenced by the manifest's `cover` block (`path`, `alt`).
