# Strings the Thai pack cannot translate

Generated against stablyai/orca **v1.4.326** (`27524a42ce82a97ec55cf1ea27f0c7c4179a1dd2`). Everything else in `source/en.json` is translated: coverage of translatable paths is 100%.

There are two reasons English can still appear in the Thai UI:

1. **Protected copy.** The key exists in the catalog, but Orca refuses language-pack overrides for it (`source/protected-copy-keys.json`: legal, security, trust and destructive-action wording). Orca shows its own English.
2. **Not in the catalog.** Orca's source code contains the text directly, with no `t()` key, so no pack can reach it. Only an upstream change in Orca can fix this.

| reason | count |
| --- | --- |
| Protected copy (catalog keys, incl. 1 prefix rule: `bots.access.`) | 2703 |
| Not in catalog (hardcoded in Orca source, heuristic scan at v1.4.309) | 503 |
| **Total** | **3206** |

## Owner's examples: why they were English

| example | cause | outcome |
| --- | --- | --- |
| `components.settings.workspaceCleanup.*`, most of `components.workspace.cleanup.*`, `auto.components.workspace.cleanup.*` | protected copy | Orca lists these keys in protected-copy-keys.json and ignores pack overrides; Orca shows English |
| `components.settings.agents.deleteHistoryWithWorkspace.*` | protected copy | same |
| `auto.components.settings.agent-workspace-trust-copy.*`, `auto.components.agent-workspace-trust-decision.*` | protected copy | same |
| `agentCliUpdate.*` | not translated yet | translated now (e.g. agentCliUpdate.auto = อัปเดตอัตโนมัติ) |
| `wslRuntimeRetired.hint` | not translated yet (tail sentence) | translated now |
| `components.workspace.cleanup.review.title` | not translated yet | translated now (ตรวจทาน workspace) |

None of the examples came from a catalog/version mismatch: after syncing `en.json` to v1.4.309 the pack matches the installed Orca.

## 1. Protected copy (2703 keys)

Counted per key group. The full list is `source/protected-copy-keys.json`; `node scripts/check.mjs` excludes these keys from coverage.

| key group | keys |
| --- | --- |
| `auto.components.settings` | 383 |
| `bots.slack` | 146 |
| `auto.components.sidebar` | 127 |
| `components.native-chat` | 117 |
| `components.settings` | 105 |
| `bots.access` | 87 |
| `bots.lark` | 86 |
| `bots.google` | 85 |
| `bots.imessage` | 72 |
| `auto.components.editor` | 69 |
| `settings.browser` | 68 |
| `bots.share` | 66 |
| `bots.github` | 62 |
| `bots.discord` | 51 |
| `worktree.delete` | 49 |
| `settings.deleteAccount` | 43 |
| `components.workspace` | 42 |
| `bots.linear` | 39 |
| `bots.telegram` | 37 |
| `bots.teamShare` | 36 |
| `browser.loadFailure` | 35 |
| `settings.terminal` | 34 |
| `settings.mcpServers` | 31 |
| `settings.bots` | 30 |
| `auto.components.UpdateCard` | 30 |
| `auto.components.skills` | 29 |
| `browser.notices` | 26 |
| `auto.components.browserPane` | 24 |
| `auto.components.right` | 22 |
| `auto.components.ManagedSignInGate` | 22 |
| `browserExtensions.permission` | 20 |
| `updates.installBlock` | 18 |
| `plugins.actionConfirmation` | 18 |
| `auto.components.shared` | 17 |
| `components.shared` | 17 |
| `perfNotices.orcaChatHistory` | 17 |
| `terminal.codexSharedServerBanner` | 16 |
| `auto.components.TaskPageJiraSavedFilters` | 15 |
| `components.newWorkspace` | 15 |
| `terminal.severedDaemonBanner` | 14 |
| `profileState.section` | 13 |
| `browserExtensions.install` | 12 |
| `auto.components.terminal` | 11 |
| `profileState.repairChoice` | 11 |
| `settings.agents` | 10 |
| `auto.components.Terminal` | 10 |
| `runtimeRpc.startupFailure` | 10 |
| `accounts.managedData` | 10 |
| `profileState.copyChoice` | 10 |
| `bots.new` | 10 |
| `sourceControl.discard` | 9 |
| `wslMove.orchestrator` | 9 |
| `bots.connectorBrowser` | 9 |
| `worktree.nestedRemoval` | 8 |
| `updates.teamRequired` | 8 |
| `auto.components.automations` | 7 |
| `auto.components.agent-workspace-trust-decision` | 7 |
| `components.terminal` | 7 |
| `orcaProfiles.managedPolicy` | 7 |
| `auto.components.status` | 6 |
| `components.sidebar` | 6 |
| `worktree.setupTrust` | 6 |
| `profileState.startupRecovery` | 6 |
| `bots.connect` | 6 |
| `auto.components.OrcaSignInProgress` | 5 |
| `auto.components.plugins` | 5 |
| `auto.main.ipc` | 5 |
| `components.managed-runtime` | 5 |
| `gpuFallback.recoveredLaunch` | 5 |
| `gpuFallback.restartPrompt` | 5 |
| `profileState.writeFailure` | 5 |
| `shell.uncConfirm` | 5 |
| `auto.components.NewWorkspaceComposerCard` | 4 |
| `terminal.unkeptTerminalsBanner` | 4 |
| `updates.installOnQuit` | 4 |
| `resourceManager.pty` | 4 |
| `browserExtensions.permissions` | 4 |
| `profileState.recoveryNotApplied` | 4 |
| `plugins.frameOpenExternal` | 4 |
| `perfNotices.disk` | 4 |
| `orcaProfiles.reopenNotice` | 4 |
| `browser.extensions` | 3 |
| `auto.store.slices` | 3 |
| `auto.lib.agent` | 3 |
| `auto.components.workspace` | 3 |
| `fileExplorer.trashFailed` | 3 |
| `jira.savedFilters` | 3 |
| `bots.apps` | 3 |
| `plugins.catalog` | 3 |
| `sidebar.workspaceDelete` | 2 |
| `settings.accounts` | 2 |
| `auto.store.pluginAutoUpdates` | 2 |
| `auto.components.ui` | 2 |
| `components.notes` | 2 |
| `terminal.close` | 2 |
| `worktree.archiveTrust` | 2 |
| `browserExtensions.uninstall` | 2 |
| `browserExtensions.unsupported` | 2 |
| `automations.setupTrust` | 2 |
| `bots.connectorSetup` | 2 |
| `bots.tools` | 2 |
| `perfNotices.hiddenTabs` | 2 |
| `browser.guestRecovery` | 1 |
| `browser.grabToast` | 1 |
| `settings.about` | 1 |
| `settings.project` | 1 |
| `auto.store.pluginInstallLink` | 1 |
| `auto.components.browser` | 1 |
| `auto.components.confirmation` | 1 |
| `auto.components.pluginCatalog` | 1 |
| `rendererRecovery.restart` | 1 |
| `rendererRecovery.restartDetail` | 1 |
| `rendererRecovery.restartFailed` | 1 |
| `rendererRecovery.reload` | 1 |
| `rendererRecovery.copyCommands` | 1 |
| `rendererRecovery.quit` | 1 |
| `rendererRecovery.stalledDetail` | 1 |
| `rendererRecovery.crashLoopDetail` | 1 |
| `rendererRecovery.driverFallback` | 1 |
| `rendererRecovery.genericDetail` | 1 |
| `rendererRecovery.title` | 1 |
| `rendererRecovery.stalledMessage` | 1 |
| `rendererRecovery.crashLoopMessage` | 1 |
| `rendererRecovery.lowCommitMessage` | 1 |
| `rendererRecovery.lowCommitDetail` | 1 |
| `rendererRecovery.lowCommitAdvice` | 1 |
| `rendererRecovery.tryAgain` | 1 |
| `rendererRecovery.launchFailedMessage` | 1 |
| `rendererRecovery.launchFailedDetail` | 1 |
| `rendererRecovery.processLimitDetail` | 1 |
| `rendererRecovery.launchFailedGenericDetail` | 1 |
| `common.cancel` | 1 |
| `common.delete` | 1 |
| `common.deleteNamed` | 1 |
| `accounts.directory` | 1 |
| `workspaceDeletion.preferenceSaveFailed` | 1 |
| `workspaceDeletion.alwaysForceDelete` | 1 |
| `workspaceDeletion.alwaysForceDeleteDescription` | 1 |
| `workspaceDeletion.moreActions` | 1 |
| `workspaceDeletion.moreBranchActions` | 1 |
| `workspaceDeletion.alwaysForceDeleteBranches` | 1 |
| `workspaceDeletion.alwaysForceDeleteBranchesDescription` | 1 |
| `workspaceDeletion.reviewKeptBranches` | 1 |
| `workspaceDeletion.reviewKeptBranchesWarning` | 1 |
| `workspaceDeletion.protectedBranchLabel` | 1 |
| `workspaceDeletion.unverifiedBranchLabel` | 1 |
| `workspaceDeletion.protectedBranchDescription` | 1 |
| `workspaceDeletion.unverifiedBranchDescription` | 1 |
| `workspaceDeletion.preservedBranchDescription` | 1 |
| `workspaceDeletion.detachedCommitsWorkspaceTitle` | 1 |
| `workspaceDeletion.detachedCommitsWorktreeTitle` | 1 |
| `workspaceDeletion.detachedCommitsDescription` | 1 |
| `workspaceDeletion.detachedCommitsNotSavedTitle` | 1 |
| `workspaceDeletion.detachedCommitsNotSavedDescription` | 1 |
| `workspaceDeletion.copyCommitId` | 1 |
| `updates.releaseNotReady` | 1 |
| `updates.emergencyRequired` | 1 |
| `jira.filters` | 1 |
| `wslMove.leftOut` | 1 |
| `resourceManager.killTeammateTerminal` | 1 |
| `quitAndStopAllSessions.confirm` | 1 |
| `quitAndStopAllSessions.cancel` | 1 |
| `quitAndStopAllSessions.title` | 1 |
| `quitAndStopAllSessions.message` | 1 |
| `quitAndStopAllSessions.detail` | 1 |
| `quitAndStopAllSessions.ok` | 1 |
| `quitAndStopAllSessions.unavailableMessage` | 1 |
| `quitAndStopAllSessions.unavailableDetail` | 1 |
| `localBuild.chooseTitle` | 1 |
| `localBuild.chooseButton` | 1 |
| `localBuild.manifestFilter` | 1 |
| `localBuild.sameVersionError` | 1 |
| `localBuild.noLiveTerminals` | 1 |
| `localBuild.confirmTitle` | 1 |
| `localBuild.schemaCompatibility` | 1 |
| `localBuild.signatureRequirement` | 1 |
| `localBuild.useButton` | 1 |
| `localBuild.cancelButton` | 1 |
| `startupFailure.finishFailed` | 1 |
| `installDirAcl.cause` | 1 |
| `installDirAcl.repaired` | 1 |
| `installDirAcl.repairing` | 1 |
| `installDirAcl.repairFailed` | 1 |
| `installDirAcl.runCommands` | 1 |
| `bots.errors` | 1 |
| `bots.whoCanAsk` | 1 |
| `bots.automations` | 1 |
| `bots.connector` | 1 |
| `bots.googleSetup` | 1 |
| `bots.needs` | 1 |
| `bots.toolApp` | 1 |
| `bots.host` | 1 |
| `bots.settingsView` | 1 |
| `bots.setup` | 1 |
| `plugins.blockedByTeam` | 1 |
| `installedBundleReplaced.reopen` | 1 |
| `installedBundleReplaced.detailWithVersions` | 1 |
| `installedBundleReplaced.detail` | 1 |
| `installedBundleReplaced.restart` | 1 |
| `installedBundleReplaced.later` | 1 |
| `installedBundleReplaced.title` | 1 |
| `installedBundleReplaced.message` | 1 |
| `perfNotices.dontShowAgain` | 1 |
| `hostCopy.antigravitySigningInSelectLater` | 1 |
| `hostCopy.antigravityIdentifyUnreachable` | 1 |
| `hostCopy.antigravityKeychainUnanswered` | 1 |
| `hostCopy.antigravityKeychainDenied` | 1 |
| `hostCopy.antigravityMultipleSignInRequests` | 1 |
| `hostCopy.orcaAccountCertificateFailed` | 1 |
| `hostCopy.orcaAccountOrgPolicyInvalid` | 1 |
| `hostCopy.orcaAccountOrgNotApproved` | 1 |
| `hostCopy.claudeLoginAlreadyUsed` | 1 |
| `hostCopy.claudeLoginMismatch` | 1 |
| `hostCopy.claudeAccountAlreadyAdded` | 1 |
| `hostCopy.codexCliNotFound` | 1 |
| `hostCopy.codexCliCannotRun` | 1 |
| `hostCopy.codexLoginExited` | 1 |
| `hostCopy.codexLoginExitedWithoutCode` | 1 |
| `hostCopy.codexAppServerTimedOut` | 1 |
| `hostCopy.codexNoSignInLink` | 1 |
| `hostCopy.codexLoginWithoutEmail` | 1 |
| `hostCopy.codexCustomProviderPinned` | 1 |
| `hostCopy.claudeCommandExited` | 1 |
| `hostCopy.claudeCommandExitedWithoutCode` | 1 |
| `hostCopy.claudeSignInDenied` | 1 |
| `hostCopy.claudeSignInTimedOut` | 1 |
| `hostCopy.claudePastedCodeRejected` | 1 |
| `hostCopy.claudeLoginWithoutEmail` | 1 |
| `hostCopy.googleSignInNetwork` | 1 |
| `hostCopy.googleSignInInvalidClient` | 1 |
| `hostCopy.googleSignInInvalidGrant` | 1 |
| `hostCopy.googleSignInRefused` | 1 |
| `hostCopy.googleSignInNoAccount` | 1 |
| `hostCopy.googleSignInNoRefreshToken` | 1 |
| `hostCopy.googleSignInSaveFailed` | 1 |
| `hostCopy.googleSignInExpired` | 1 |
| `hostCopy.googleSignInCancelled` | 1 |
| `hostCopy.googleSignInPortUnavailable` | 1 |
| `hostCopy.googleSignInFailed` | 1 |
| `hostCopy.googleSignInNotStarted` | 1 |
| `hostCopy.desktopClientSteps` | 1 |
| `hostCopy.googleClientFileTooLarge` | 1 |
| `hostCopy.googleClientFileNotJson` | 1 |
| `hostCopy.googleClientFileNotClient` | 1 |
| `hostCopy.googleClientFileServiceAccount` | 1 |
| `hostCopy.googleClientFileSavedSignIn` | 1 |
| `hostCopy.googleClientFileWebClient` | 1 |
| `hostCopy.googleClientFileNotOAuth` | 1 |
| `hostCopy.googleClientFileNoSecret` | 1 |
| `hostCopy.googleClientFileDamaged` | 1 |
| `hostCopy.googleReadinessUnreachable` | 1 |

## 2. Not in catalog: hardcoded in Orca source (503)

How the list was built (`stablyai/orca@6c21a7f`, `src/**/*.ts(x)`):

- **Included:** English prose in JSX text, in UI attributes (`title`, `placeholder`, `aria-label`, `label`, …), in `label/title/description/message/detail` object properties and in toast or dialog calls.
- **Excluded:**
  - comments, logs and `throw new Error`
  - tests, fixtures and stories
  - `src/cli`, eval harnesses and `rpc-contract` schema text
  - lines that call `t()`
  - any text that already exists as a catalog value

This is a heuristic. Expect some false positives, for example internal diagnostics that never reach the screen, and some misses, for example text built by concatenation. Use the list as a starting point for upstream issues, not as an exact inventory.

### Main process: errors, dialog and status details (src/main) (225)

| file:line | kind | English |
| --- | --- | --- |
| `src/main/ai-vault/listing/session-list-result-validation.ts:43` | prop:message | Invalid execution host id |
| `src/main/ai-vault/runtime-hosts/ai-vault-runtime-scan.ts:62` | prop:message | Remote Orca server is unavailable. |
| `src/main/ai-vault/runtime-hosts/runtime-session-scanner.ts:131` | prop:message | unexpected result shape |
| `src/main/ai-vault/scan-service/session-scanner-service-entry.ts:203` | prop:message | AI Vault service queue is full. |
| `src/main/ai-vault-search/worker/session-search-worker-entry.ts:285` | prop:message | Session search failed |
| `src/main/amp/managed-plugin-install-status.ts:81` | prop:detail | Amp Orca status plugin exists but is not Orca-managed |
| `src/main/automations/ownership/workspace-provenance.ts:28` | prop:message | Invalid automation provenance request |
| `src/main/bots/bot-request-policy.ts:107` | prop:message | Bots are off on this computer, so do the work yourself. |
| `src/main/browser/cdp/screencast/browser-screencast-stream.ts:283` | prop:message | Failed to start browser screencast. |
| `src/main/browser/cookies/session-restore/browser-session-cookie-route-restore.ts:24` | prop:label | route partition |
| `src/main/browser/cookies/sources/browser-cookie-source-profiles.ts:56` | prop:label | Google Chrome |
| `src/main/browser/cookies/sources/browser-cookie-source-profiles.ts:68` | prop:label | Microsoft Edge |
| `src/main/browser/desktop-browser-bridge/desktop-browser-bridge-connection.ts:281` | prop:message | The browser command was cancelled. |
| `src/main/browser/document-preview/doc-preview-protocol.ts:163` | prop:label | Document preview |
| `src/main/browser/extensions/api-runtime/browser-extension-api-request.ts:51` | prop:message | Extension API call failed |
| `src/main/browser/extensions/web-store/browser-extension-webstore-install-flow.ts:192` | prop:message | Install failed |
| `src/main/browser/extensions/web-store/browser-extension-webstore-install-flow.ts:220` | prop:message | Uninstall failed |
| `src/main/browser/network/tunnels/remote-browser-socks-client-owner.ts:195` | prop:detail | socket has no address |
| `src/main/browser/network/tunnels/remote-browser-socks-client-owner.ts:205` | prop:detail | no process of this account holds it |
| `src/main/browser/network/tunnels/remote-browser-socks-client-owner.ts:219` | prop:detail | client socket not listed |
| `src/main/browser/network/tunnels/remote-browser-socks-client-owner.ts:241` | prop:detail | client connection not listed |
| `src/main/browser/site-settings/display/browser-site-display-store.ts:27` | prop:description | site zoom and appearance |
| `src/main/browser/site-settings/permissions/browser-site-permission-store.ts:31` | prop:description | site permissions |
| `src/main/claude/agent-view/agent-view-mod-source.ts:152` | prop:description | Open the agent selected in Orca |
| `src/main/claude/agent-view/agent-view-plugin.ts:13` | prop:description | Open Claude subagents from the Orca sidebar |
| `src/main/claude/hooks/claude-hook-plugin.ts:12` | prop:description | Orca agent status hooks for Claude config folders Orca does not manage |
| `src/main/claude/hooks/claude-profile-hook-target.ts:47` | prop:detail | Profile settings resolve to the default home |
| `src/main/claude/hooks/windows-hook-files.ts:63` | prop:detail | Managed Claude hook script is missing |
| `src/main/claude/structured/journal/claude-structured-prompt-items.ts:21` | prop:label | Allow for this session |
| `src/main/claude/structured/journal/claude-structured-prompt-items.ts:26` | prop:label | Approve plan |
| `src/main/claude/structured/journal/claude-structured-prompt-items.ts:27` | prop:label | Keep planning |
| `src/main/claude/structured/permissions/claude-structured-inbound-control.ts:48` | prop:message | Orca could not decode this permission request. |
| `src/main/codex-cli/windows-only-agent-cli.ts:23` | prop:message | Codex CLI not found. |
| `src/main/codex/hooks/installation/codex-hook-install-effects.ts:60` | prop:detail | Could not parse Codex hooks.json |
| `src/main/codex/hooks/installation/codex-hook-install-effects.ts:77` | prop:detail | Could not read system Codex hooks.json |
| `src/main/codex/hooks/installation/codex-hook-local-maintenance.ts:44` | prop:detail | Could not parse Codex hooks.json |
| `src/main/codex/hooks/installation/codex-hook-managed-strip.ts:66` | prop:detail | Could not parse Codex hooks.json |
| `src/main/codex/hooks/installation/codex-hook-refresh-effects.ts:38` | prop:detail | Could not parse Codex hooks.json |
| `src/main/codex/hooks/installation/codex-hook-refresh-effects.ts:53` | prop:detail | Could not read system Codex hooks.json |
| `src/main/codex/hooks/installation/codex-hook-remote-install.ts:53` | prop:detail | Could not parse remote Codex hooks.json |
| `src/main/codex/hooks/installation/codex-hook-remote-install.ts:113` | prop:detail | Trust entries deferred until config.toml is seeded by the launch path |
| `src/main/codex/hooks/installation/codex-hook-wsl-runtime.ts:80` | prop:detail | Could not parse Codex hooks.json |
| `src/main/codex/hooks/installation/codex-hook-wsl-runtime.ts:188` | prop:detail | Could not parse Codex hooks.json |
| `src/main/codex/structured/prompts/codex-structured-prompt-items.ts:104` | prop:title | Apply file changes? |
| `src/main/command-code/hook-service.ts:114` | prop:detail | Could not parse Command Code settings.json |
| `src/main/command-code/hook-service.ts:161` | prop:detail | Could not parse Command Code settings.json |
| `src/main/command-code/hook-service.ts:183` | prop:detail | Could not parse remote Command Code settings.json |
| `src/main/command-code/hook-service.ts:218` | prop:detail | Could not parse Command Code settings.json |
| `src/main/copilot/copilot-remote-hook-install.ts:36` | prop:detail | Could not parse remote Copilot hooks/orca.json |
| `src/main/copilot/hook-service.ts:56` | prop:detail | Could not parse Copilot hooks/orca.json |
| `src/main/copilot/hook-service.ts:123` | prop:detail | Could not parse Copilot hooks/orca.json |
| `src/main/copilot/hook-service.ts:176` | prop:detail | Could not parse Copilot hooks/orca.json |
| `src/main/daemon/health/daemon-liveness-report.ts:49` | prop:detail | this server has no terminal daemon provider |
| `src/main/daemon/health/daemon-liveness-report.ts:68` | prop:detail | it did not answer and left no process record |
| `src/main/devin/hook-service.ts:101` | prop:detail | Could not parse Devin config.json |
| `src/main/devin/hook-service.ts:153` | prop:detail | Could not parse Devin config.json |
| `src/main/devin/hook-service.ts:185` | prop:detail | Could not parse remote Devin config.json |
| `src/main/devin/hook-service.ts:225` | prop:detail | Could not parse Devin config.json |
| `src/main/emulator/backends/ios-emulator-backend.ts:106` | prop:message | iOS Simulator requires macOS. |
| `src/main/emulator/serve-sim-execution.ts:204` | prop:message | serve-sim command failed |
| `src/main/gemini/hook-service.ts:172` | prop:detail | Could not parse Gemini settings.json |
| `src/main/gemini/hook-service.ts:216` | prop:detail | Could not parse Gemini settings.json |
| `src/main/gemini/hook-service.ts:284` | prop:detail | Could not parse Gemini settings.json |
| `src/main/github/issues/issues.ts:113` | prop:message | GitHub API rate limit reached |
| `src/main/github/project-view/work-item-details.ts:64` | prop:message | Invalid type. |
| `src/main/github/pull-requests/refresh/pr-refresh-immediate-read.ts:72` | prop:message | WSL distro is not running |
| `src/main/github/pull-requests/refresh/pr-refresh-immediate-read.ts:101` | prop:message | GitHub is temporarily limiting requests. Try again after the limit resets. |
| `src/main/github/pull-requests/start-points/pr-start-point.ts:100` | prop:message | Could not resolve git remote. |
| `src/main/gitlab/issues/gitlab-issue-queries.ts:98` | prop:message | Could not resolve a GitLab project for this repository. |
| `src/main/git/source-control/mutations/commit-changes.ts:56` | prop:message | Commit failed |
| `src/main/git/source-control/mutations/rebase-continue.ts:66` | prop:message | Rebase state changed while checking. |
| `src/main/grok/hook-service.ts:99` | prop:detail | Could not parse Grok hook config |
| `src/main/grok/hook-service.ts:147` | prop:detail | Could not parse Grok hook config |
| `src/main/hermes/hermes-config-yaml.ts:67` | prop:detail | Hermes config.yaml root must be a mapping |
| `src/main/hermes/hermes-config-yaml.ts:183` | prop:detail | plugins.enabled is missing |
| `src/main/hermes/hermes-config-yaml.ts:188` | prop:detail | plugins.enabled is not a string list |
| `src/main/hermes/hermes-config-yaml.ts:191` | prop:detail | plugins.disabled is not a string list |
| `src/main/hermes/hermes-home-filesystem.ts:123` | prop:detail | Managed Hermes plugin files are missing |
| `src/main/ipc/ai-vault/ai-vault-local-scan.ts:26` | prop:message | Local session scan failed. |
| `src/main/ipc/emulator/emulator-video-stream.ts:110` | prop:message | The Android video stream ended. |
| `src/main/ipc/filesystem/source-control/filesystem-git-pull-request-generation-handlers.ts:131` | prop:message | Failed to prepare branch for PR details. |
| `src/main/ipc/linear/project-handlers.ts:65` | prop:message | Invalid team IDs |
| `src/main/ipc/linear/project-handlers.ts:86` | prop:message | Invalid project |
| `src/main/ipc/pets/pet-bundle-import.ts:70` | prop:message | parse error |
| `src/main/ipc/repos/project-group-ipc-arg-schemas.ts:179` | prop:message | Invalid host ID |
| `src/main/ipc/repos/repo-ipc-arg-schemas.ts:37` | prop:message | Linked task and source context identities must match |
| `src/main/ipc/runtime-environments/connectivity/runtime-environment-window-call.ts:67` | prop:message | Invalid Slack setup request. |
| `src/main/ipc/runtime-environments/pairing/runtime-environment-pairing-verification.ts:152` | prop:message | This pairing link is for a different server. |
| `src/main/ipc/runtime-environments/pairing/runtime-environment-pairing-verification.ts:207` | prop:message | This access link is no longer valid. Generate a new link on the other host. |
| `src/main/ipc/runtime-environments/requests/orchestration-environment-transport.ts:74` | prop:message | Paired server is not currently connected. |
| `src/main/ipc/runtime-environments/subscriptions/runtime-environment-session-tabs-delta-decoding.ts:47` | prop:message | session tabs delta did not match the previous frame |
| `src/main/ipc/source-control/github-repo-routing.ts:54` | prop:message | Access denied: unknown repository path |
| `src/main/ipc/source-control/github-repo-routing.ts:66` | prop:message | Access denied: repository path does not match repo id |
| `src/main/ipc/source-control/github-repo-routing.ts:71` | prop:message | Access denied: unknown repository path |
| `src/main/ipc/source-control/github-repo-routing.ts:88` | prop:message | Access denied: GitHub source host does not match repository host |
| `src/main/kimi/hook-service.ts:204` | prop:detail | Could not read Kimi config.toml |
| `src/main/kimi/hook-service.ts:219` | prop:detail | Could not read Kimi config.toml |
| `src/main/kimi/hook-service.ts:300` | prop:detail | Could not read Kimi config.toml |
| `src/main/kiro/hook-service.ts:192` | prop:detail | Managed hook script missing |
| `src/main/linear/accounts/linear-account-client.ts:131` | prop:message | Failed to validate API key |
| `src/main/linear/requests/linear-graphql-errors.ts:87` | prop:message | Linear GraphQL error |
| `src/main/macos-permissions/macos-tcc-reset.ts:39` | prop:message | tccutil failed to start |
| `src/main/managed-server/activation/orcad-activation-transaction-schema.ts:104` | prop:message | Stop request is inconsistent with phase |
| `src/main/managed-server/activation/orcad-activation-transaction-schema.ts:108` | prop:message | Dispatched stop is filed twice |
| `src/main/managed-server/activation/orcad-activation-transaction-schema.ts:114` | prop:message | Stop request names another transaction |
| `src/main/managed-server/activation/orcad-activation-transaction-schema.ts:129` | prop:message | Stop request does not match the prepared rollback |
| `src/main/managed-server/activation/orcad-activation-transaction-schema.ts:139` | prop:message | Snapshot state advanced before its phase |
| `src/main/managed-server/activation/orcad-activation-transaction-schema.ts:145` | prop:message | Snapshot phase has no durable verdict |
| `src/main/managed-server/activation/orcad-activation-transaction-schema.ts:154` | prop:message | Committed record is inconsistent with phase |
| `src/main/managed-server/lifecycle/orcad-managed-tunnel-identity.ts:222` | prop:detail | This host’s Orca server published an invalid pairing. |
| `src/main/managed-server/lifecycle/orcad-managed-tunnel-manager.ts:157` | prop:label | Orca on this host |
| `src/main/managed-server/lifecycle/orcad-managed-tunnel-serving.ts:24` | prop:detail | The tunnel to this host’s Orca server is not up. |
| `src/main/mcp-servers/agent-files/mcp-no-tools-server.ts:28` | prop:message | Method not found |
| `src/main/muse/hook-service.ts:105` | prop:detail | Could not read Orca managed hooks file |
| `src/main/muse/hook-service.ts:167` | prop:detail | Could not read Muse settings.json |
| `src/main/muse/hook-service.ts:193` | prop:detail | Could not read Muse settings.json |
| `src/main/muse/hook-service.ts:239` | prop:detail | Could not parse remote Muse settings.json |
| `src/main/muse/hook-service.ts:294` | prop:detail | Could not read Muse settings.json |
| `src/main/muse-usage/muse-usage-provider.ts:10` | prop:label | Muse Code |
| `src/main/native-chat/agent-session-journal/writing/command-receipt-schema.ts:91` | prop:message | unreadable command refusal |
| `src/main/native-chat/agent-session-wire/acquisition/structured-agent-session-acquisition.ts:64` | prop:message | a terminal may still be writing this conversation |
| `src/main/native-chat/agent-session-wire/acquisition/structured-agent-session-attach-failure.ts:116` | prop:message | Structured session support changed before the provider could start. |
| `src/main/opencode/text-tasks/opencode-text-task-events.ts:83` | prop:message | Tools are unavailable for this text task. |
| `src/main/opencode/text-tasks/opencode-text-task-events.ts:84` | prop:message | Tools are unavailable for this text task. |
| `src/main/orcad/artifact-slots/orcad-template-manifest.ts:20` | prop:message | browserName and browserSha256 must either both be present or both be absent |
| `src/main/orcad/artifact-slots/orcad-template-manifest.ts:23` | prop:message | packagedBrowser requires browserName |
| `src/main/orcad/artifact-slots/orcad-template-manifest.ts:48` | prop:message | packagedCommonPaths requires schemaVersion 5 or 6 |
| `src/main/orcad/artifact-slots/orcad-template-manifest.ts:58` | prop:message | targetAliases requires schemaVersion 6 |
| `src/main/orcad/artifact-slots/orcad-template-manifest.ts:67` | prop:message | targetAliases must point to existing targets without colliding |
| `src/main/orcad/artifact-slots/orcad-template-manifest.ts:75` | prop:message | packagedCommonPaths keys must exist in commonSha256 |
| `src/main/orcad/browser-providers/electron/electron-sidecar-launch.ts:104` | prop:message | no runtime metadata |
| `src/main/orcad/native-runtime/node-pty-prebuilt-slot.ts:170` | prop:detail | manifest.json is missing or not a schema 2 prebuild manifest |
| `src/main/orcad/native-runtime/node-pty-precondition.ts:64` | prop:detail | the node-pty load probe did not finish in time, so nothing was established |
| `src/main/orcad/native-runtime/node-pty-precondition.ts:103` | prop:detail | node-pty is installed but has no compiled binary for this platform |
| `src/main/orcad/native-runtime/node-pty-precondition.ts:196` | prop:detail | node-pty is not resolvable from this install |
| `src/main/persistence/profile-state/writer/profile-state-writer-errors.ts:81` | prop:message | Profile state persistence failed |
| `src/main/pi/managed-extensions/agent-status/omp-model-command-source.ts:6` | prop:description | Switch the model selected in Orca |
| `src/main/pi/managed-extensions/agent-status/omp-model-command-source.ts:14` | toast/dialog | Waiting for model discovery... |
| `src/main/pi/managed-extensions/agent-status/omp-model-command-source.ts:21` | toast/dialog | Model is no longer available. Refresh the Orca model picker. |
| `src/main/pi/managed-extensions/agent-status/omp-model-command-source.ts:25` | toast/dialog | Could not switch model: no API key is available. |
| `src/main/pi/rpc/rpc-dialog-callbacks.ts:169` | prop:message | Invalid Pi dialog answer |
| `src/main/plugins/bootstrap/plugin-bundled-bootstrap.ts:49` | prop:message | duplicate bundled plugin identity |
| `src/main/plugins/catalog/plugin-install-stats-service.ts:159` | prop:label | plugin install-stats |
| `src/main/plugins/catalog/plugin-kill-list-service.ts:160` | prop:label | plugin kill-list |
| `src/main/rate-limits/providers/copilot/copilot-fetcher.ts:69` | prop:message | Unexpected response from GitHub Copilot usage API. |
| `src/main/rate-limits/providers/grok/grok-cli-usage.ts:107` | prop:message | Grok usage refresh was cancelled. |
| `src/main/rate-limits/providers/grok/grok-cli-usage.ts:112` | prop:message | Grok usage refresh was cancelled. |
| `src/main/rate-limits/providers/grok/grok-cli-usage.ts:115` | prop:message | Grok CLI capability check failed |
| `src/main/rate-limits/providers/grok/grok-cli-usage.ts:126` | prop:message | Grok usage request timed out |
| `src/main/rate-limits/providers/grok/grok-cli-usage.ts:142` | prop:message | Grok usage response could not be parsed |
| `src/main/rate-limits/providers/minimax/minimax-fetcher.ts:126` | prop:message | Unknown MiniMax API key error |
| `src/main/rate-limits/providers/muse/muse-usage-response.ts:53` | prop:message | Muse usage is unavailable. Muse is signed in with an API key, not a subscription. |
| `src/main/rate-limits/providers/muse/muse-usage-response.ts:59` | prop:message | Muse usage is unavailable. This account has no Muse subscription allowance. |
| `src/main/rate-limits/providers/muse/muse-usage-response.ts:64` | prop:message | Muse usage is unavailable. Muse did not report a subscription allowance. |
| `src/main/rate-limits/providers/opencode-go/opencode-go-usage-api.ts:161` | prop:message | Could not parse OpenCode Go usage response |
| `src/main/rate-limits/providers/zcode/zcode-usage-fetcher.ts:151` | prop:message | ZCode quota request failed |
| `src/main/rate-limits/providers/zcode/zcode-usage-fetcher.ts:193` | prop:message | ZCode quota request failed |
| `src/main/runtime/agent-session/ownership/agent-session-acquisition-exit-transition.ts:51` | prop:detail | the failed acquisition provider root exited |
| `src/main/runtime/agent-session/ownership/agent-session-acquisition-failure-settlement.ts:160` | prop:detail | reservation failed before spawn |
| `src/main/runtime/agent-session/ownership/agent-session-acquisition-failure-settlement.ts:165` | prop:detail | termination reached the conversation writer |
| `src/main/runtime/agent-session/ownership/agent-session-acquisition-failure-settlement.ts:179` | prop:detail | acquisition cleanup proved no provider child remains |
| `src/main/runtime/bun-aot-runtime-download.ts:112` | prop:message | Failed to prepare runtime directory. |
| `src/main/runtime/bun-aot-runtime-download.ts:124` | prop:message | Network error downloading runtime. |
| `src/main/runtime/bun-aot-runtime-download.ts:212` | prop:message | Failed to install runtime binary. |
| `src/main/runtime/integrations/gitlab/runtime-gitlab-worktree-base.ts:85` | prop:message | Could not resolve git remote. |
| `src/main/runtime/integrations/gitlab/runtime-gitlab-worktree-base.ts:126` | prop:message | Could not resolve git remote. |
| `src/main/runtime/integrations/git/runtime-git-generation-commands.ts:210` | prop:message | Failed to prepare branch for PR details. |
| `src/main/runtime/mobile-cloud-relay/region-selection/relay-region-probe.ts:41` | prop:message | duplicate relay region |
| `src/main/runtime/mobile-cloud-relay/region-selection/relay-region-probe.ts:50` | prop:message | duplicate relay probe origin |
| `src/main/runtime/mobile-desktop-relay/relayed-request-preflight.ts:111` | prop:message | Unable to confirm the executing Orca server. |
| `src/main/runtime/orchestration/workers/lifecycle/session-worker-liveness.ts:148` | prop:detail | No session record names this structured worker. |
| `src/main/runtime/push/push-test-result.ts:55` | prop:title | Test notification |
| `src/main/runtime/rpc/methods/emulator/emulator.ts:31` | prop:message | path must be absolute |
| `src/main/runtime/rpc/methods/orchestration/messaging/task-update-params.ts:44` | prop:message | Missing --id |
| `src/main/runtime/rpc/methods/structured-sessions/catalog/structured-agent-session-options-read.ts:129` | prop:label | Model not reported |
| `src/main/runtime/rpc/methods/terminal/terminal-multiplex-flow-control.ts:108` | prop:message | Remote terminal recovery snapshot failed. |
| `src/main/runtime/rpc/methods/terminal/terminal-multiplex-slot-frames.ts:241` | prop:message | Remote terminal snapshot failed. |
| `src/main/runtime/rpc/server/pairing/mobile-pairing-offer-mint.ts:132` | prop:message | Orca Relay is not available on this host |
| `src/main/runtime/rpc/server/pairing/mobile-pairing-offer-mint.ts:229` | prop:message | Could not store Relay binding for the pairing device |
| `src/main/runtime/rpc/server/pairing/mobile-pairing-offer-mint.ts:244` | prop:message | E2EE public key unavailable for Relay pairing |
| `src/main/runtime/rpc/server/runtime-client-relay-admission.ts:62` | prop:message | Invalid executionHost |
| `src/main/runtime/rpc/server/runtime-client-relay-admission.ts:76` | prop:message | This computer does not relay this connection to its hosts |
| `src/main/runtime/rpc/server/runtime-client-relay-dispatch.ts:66` | prop:message | This computer does not relay |
| `src/main/runtime/rpc/server/runtime-rpc-pairing-types.ts:84` | prop:message | Relay pairing request superseded |
| `src/main/runtime/terminal/output/startup-dialog-screen.ts:133` | prop:label | Reject all |
| `src/main/runtime/workspaces/lineage/runtime-worktree-lineage-resolution.ts:137` | prop:message | Worktree created, but Orca could not validate the environment parent context. |
| `src/main/runtime/workspaces/lineage/runtime-worktree-lineage-resolution.ts:215` | prop:message | Worktree created, but Orca could not prove which parent context caused it. |
| `src/main/runtime/workspaces/removal/unstopped-pty-verification.ts:43` | prop:message | the process list timed out |
| `src/main/skills/cloud/skill-cloud-request.ts:48` | prop:message | The skill Cloud request failed. |
| `src/main/speech/model-catalog.ts:20` | prop:label | Parakeet TDT v3 |
| `src/main/speech/model-catalog.ts:36` | prop:label | Parakeet Unified EN |
| `src/main/speech/model-catalog.ts:49` | prop:label | Parakeet TDT v2 |
| `src/main/speech/model-catalog.ts:63` | prop:label | Zipformer Bilingual |
| `src/main/speech/model-catalog.ts:76` | prop:label | Paraformer Bilingual |
| `src/main/speech/model-catalog.ts:89` | prop:label | Zipformer Streaming EN |
| `src/main/speech/model-catalog.ts:102` | prop:label | Zipformer Streaming ZH |
| `src/main/speech/model-catalog.ts:115` | prop:label | Zipformer Streaming KO |
| `src/main/speech/model-catalog.ts:128` | prop:label | Parakeet TDT-CTC JA |
| `src/main/speech/model-catalog.ts:141` | prop:label | Whisper Tiny |
| `src/main/speech/model-catalog.ts:156` | prop:label | Whisper Large v3 Turbo |
| `src/main/speech/model-catalog.ts:187` | prop:label | Nemotron 3.5 |
| `src/main/speech/model-catalog.ts:201` | prop:label | GPT Transcribe |
| `src/main/speech/model-catalog.ts:223` | prop:label | GPT-4o mini Transcribe |
| `src/main/speech/model-catalog.ts:236` | prop:label | GPT-4o Transcribe |
| `src/main/startup/profile-startup/profile-state-recovery-preflight.ts:151` | prop:message | Invalid profile-state recovery launch. |
| `src/main/startup/quit/main-process-quit.ts:36` | prop:message | before-quit allowed for update install |
| `src/main/telegram/telegram-credential-store.ts:38` | prop:message | Telegram bot token numeric prefix must match telegramBotId |
| `src/main/telegram/telegram-http-transport.ts:78` | prop:description | File exceeds Telegram 20 MB bot download limit. |
| `src/main/telegram/telegram-http-transport.ts:168` | prop:description | Invalid Telegram file path. |
| `src/main/updater/lifecycle/updater-check-state.ts:292` | prop:message | Windows update signature check could not run |
| `src/main/updater/lifecycle/updater-install-execution.ts:146` | prop:message | Could not persist supervised serve update handoff |
| `src/main/updater/lifecycle/updater-install-execution.ts:189` | prop:message | Squirrel has not staged the supervised serve update |
| `src/main/updater/lifecycle/updater-install-execution.ts:233` | prop:message | Could not start update install |
| `src/main/updater/lifecycle/updater-install-support.ts:136` | prop:message | Update install deferred while hosting orca serve |
| `src/main/updater/lifecycle/updater-setup.ts:186` | prop:message | Supervised serve update did not complete |
| `src/main/updater/linux-package/updater-package-recovery.ts:61` | prop:message | Linux package recovery action unavailable |
| `src/main/updater/mac-install/macos-shipit-scheduling.ts:38` | prop:message | Could not configure macOS installer scheduling |
| `src/main/updater/mac-install/shipit-leftover-recovery.ts:181` | prop:message | Could not check leftover macOS update state |
| `src/main/updater/mac-install/updater-mac-install.ts:248` | prop:message | Deferred macOS install handoff failed |
| `src/main/warp-themes/parser.ts:161` | prop:message | Invalid YAML |
| `src/main/worker-thread-child-process/worker-thread-child-process.ts:130` | prop:message | Child process worker is unavailable |
| `src/main/workspaces/catalog/worker/worktree-catalog-worker-entry.ts:50` | prop:message | Imported external worktree paths cache miss |
| `src/main/wsl/host-lifecycle/wsl-host-replaced-distro.test-support.ts:134` | prop:detail | timed out |
| `src/main/wsl/host-lifecycle/wsl-host-replaced-distro.test-support.ts:138` | prop:detail | unexpected E2EE handshake frame |
| `src/main/wsl/orcad/wsl-orcad-pairing-identity.ts:111` | prop:detail | The Orca server in WSL published an invalid pairing offer. |

### Shared modules: model names, plugin catalog, source-control and runtime messages (src/shared) (146)

| file:line | kind | English |
| --- | --- | --- |
| `src/shared/agent-accounts/codex/codex-reset-credit-attempt-ledger.ts:72` | prop:message | Duplicate idempotency key |
| `src/shared/agent-accounts/codex/codex-reset-credit-attempt-ledger.ts:79` | prop:message | Duplicate claimed offer |
| `src/shared/agent-accounts/codex/codex-reset-credit-attempt-ledger.ts:86` | prop:message | Duplicate pending account scope |
| `src/shared/agent-launch/startup/agent-launch-account-env.ts:44` | prop:message | Not an account variable |
| `src/shared/agent-launch/startup/agent-launch-account-env.ts:47` | prop:message | Invalid account path |
| `src/shared/agent-session/lifecycle/leases/agent-session-lease-adjudication.ts:91` | prop:detail | observed process exit |
| `src/shared/agent-session/lifecycle/leases/agent-session-lease-adjudication.ts:94` | prop:detail | recorded pid absent on host |
| `src/shared/agent-session/lifecycle/leases/agent-session-lease-adjudication.ts:284` | prop:detail | reservation never spawned |
| `src/shared/agent-session/options/catalog-providers/agent-session-option-catalog-claude-codex.ts:227` | prop:label | GPT-5.6 Sol |
| `src/shared/agent-session/options/catalog-providers/agent-session-option-catalog-claude-codex.ts:232` | prop:label | GPT-5.6 Terra |
| `src/shared/agent-session/options/catalog-providers/agent-session-option-catalog-claude-codex.ts:237` | prop:label | GPT-5.6 Luna |
| `src/shared/agent-session/options/catalog-providers/agent-session-option-catalog-claude-codex.ts:243` | prop:label | GPT-5.2 Codex |
| `src/shared/agent-session/options/catalog-providers/agent-session-option-catalog-gemini-cursor.ts:12` | prop:label | Gemini 3.1 Pro Preview |
| `src/shared/agent-session/options/catalog-providers/agent-session-option-catalog-gemini-cursor.ts:13` | prop:label | Gemini 3.8 Flash |
| `src/shared/agent-session/options/catalog-providers/agent-session-option-catalog-gemini-cursor.ts:14` | prop:label | Gemini 3 Flash Preview |
| `src/shared/agent-session/options/catalog-providers/agent-session-option-catalog-gemini-cursor.ts:15` | prop:label | Gemini 2.5 Pro |
| `src/shared/agent-session/options/catalog-providers/agent-session-option-catalog-gemini-cursor.ts:16` | prop:label | Gemini 3.5 Flash Lite |
| `src/shared/agent-session/options/catalog-providers/agent-session-option-catalog-gemini-cursor.ts:116` | prop:label | GPT-5.3 Codex |
| `src/shared/agent-session/options/catalog-providers/agent-session-option-catalog-gemini-cursor.ts:121` | prop:label | Claude Opus 4.8 |
| `src/shared/agent-session/options/catalog-providers/agent-session-option-catalog-grok.ts:66` | prop:label | Grok 4.7 |
| `src/shared/agent-session/options/catalog-providers/agent-session-option-catalog-grok.ts:73` | prop:label | Grok 4.6 |
| `src/shared/agent-session/options/catalog-providers/agent-session-option-catalog-grok.ts:79` | prop:label | Grok 4.5 |
| `src/shared/agent-session/options/permissions/agent-session-interaction-mode.ts:22` | prop:description | Applies to the next turn |
| `src/shared/agent-session/view/structured-session-open-failure-detail.ts:30` | prop:detail | The chat tab did not appear after it was revealed. |
| `src/shared/ai-vault/search/ai-vault-search-contract.ts:59` | prop:message | A search carries either a scope identity or explicit scope paths, not both |
| `src/shared/ai-vault/search/ai-vault-search-contract.ts:103` | prop:message | Only present sources may have a resume command |
| `src/shared/app-lifecycle/identity/app-icon.ts:2` | prop:label | Classic Orca |
| `src/shared/app-lifecycle/identity/app-icon.ts:3` | prop:label | Watercolor Orca |
| `src/shared/app-lifecycle/identity/app-icon.ts:4` | prop:label | Blue Orca |
| `src/shared/backend/backend-port-rpc.ts:297` | prop:message | Usage operation failed. Try again. |
| `src/shared/browser/client-hosting/browser-client-host-lease-protocol.ts:95` | prop:message | Duplicate browser page inventory identity |
| `src/shared/browser/client-hosting/browser-client-host-lease-protocol.ts:107` | prop:message | Browser page inventory exceeds its byte budget |
| `src/shared/browser/client-hosting/browser-client-host-lease-protocol.ts:139` | prop:message | Browser file channel requires command negotiation |
| `src/shared/browser/client-hosting/browser-client-host-lease-protocol.ts:148` | prop:message | Browser page inventory negotiation is incomplete |
| `src/shared/browser/client-hosting/browser-client-host-lease-protocol.ts:157` | prop:message | Browser host reconnect requires page inventory negotiation |
| `src/shared/browser/client-hosting/browser-client-host-lease-protocol.ts:166` | prop:message | Browser page reconciliation requires command and inventory negotiation |
| `src/shared/browser/client-hosting/browser-client-host-lease-protocol.ts:173` | prop:message | Browser page inventory authority does not match the attaching host |
| `src/shared/browser/client-hosting/browser-client-host-protocol.ts:135` | prop:message | Browser page reconciliation command was not negotiated |
| `src/shared/browser/client-hosting/browser-client-host-protocol.ts:147` | prop:message | Browser page reconciliation client authority does not match |
| `src/shared/browser/client-hosting/browser-client-host-protocol.ts:156` | prop:message | Browser page reclaim requires an older authority epoch |
| `src/shared/browser/cookies/browser-cookie-import-sources.ts:4` | prop:label | Google Chrome |
| `src/shared/browser/cookies/browser-cookie-import-sources.ts:5` | prop:label | Microsoft Edge |
| `src/shared/connector-slack-card-limits.ts:188` | prop:message | URL cannot be empty |
| `src/shared/connector-slack-card-limits.ts:210` | prop:message | must use a public https:// host |
| `src/shared/connector-slack-card-limits.ts:226` | prop:message | expected an array |
| `src/shared/connector-slack-card-limits.ts:242` | prop:message | expected an array |
| `src/shared/connector-slack-card-limits.ts:246` | prop:message | must have at least 1 row |
| `src/shared/connector-slack-card-limits.ts:257` | prop:message | expected an array |
| `src/shared/connector-slack-card-limits.ts:276` | prop:message | cell must be a string or finite number |
| `src/shared/connector-slack-card-schema.ts:19` | prop:message | must be a finite number |
| `src/shared/connector-slack-card-schema.ts:125` | prop:message | must be greater than 0 |
| `src/shared/connector-slack-card.ts:200` | prop:message | expected an array |
| `src/shared/connector-slack-card.ts:204` | prop:message | must have at least 1 block |
| `src/shared/execution-host/execution-host-id-schema.ts:10` | prop:message | Invalid execution host id |
| `src/shared/github/pull-requests/refresh/pull-request-for-branch-outcome.ts:21` | prop:message | GitHub pull request refresh failed. |
| `src/shared/mobile-web-bundle/manifest-contract.ts:181` | prop:message | catalogs must name each locale once |
| `src/shared/mobile-web-bundle/manifest-contract.ts:197` | prop:message | assets must be sorted by path and unique |
| `src/shared/mobile-web-bundle/manifest-contract.ts:207` | prop:message | asset paths must not collide when case is folded |
| `src/shared/mobile-web-bundle/manifest-contract.ts:220` | prop:message | totalBytes must equal the sum of asset byte lengths |
| `src/shared/mobile-web-bundle/manifest-contract.ts:228` | prop:message | entrypoint must be one of the listed assets |
| `src/shared/mobile-web-bundle/manifest-contract.ts:236` | prop:message | protocol window must not be inverted |
| `src/shared/mobile-web-bundle/manifest-contract.ts:245` | prop:message | buildId must be the content hash of the asset list |
| `src/shared/plugins/artifacts/plugin-icon-theme-artifact.ts:35` | prop:message | expected an object |
| `src/shared/plugins/artifacts/plugin-theme-artifact.ts:225` | prop:message | must be a color value |
| `src/shared/plugins/artifacts/plugin-vm-recipe-artifact.ts:34` | prop:message | suspend and resume must be declared together |
| `src/shared/plugins/capabilities/plugin-capabilities.ts:73` | prop:description | A host API the plugin may call once the user consents. |
| `src/shared/plugins/catalog/plugin-catalog-release.ts:128` | prop:description | Colors to draw a theme card before install. |
| `src/shared/plugins/catalog/plugin-catalog-release.ts:204` | prop:description | The exact release the catalog vouches for. Orca refuses bytes that differ. |
| `src/shared/plugins/catalog/plugin-catalog.ts:93` | prop:description | One installable plugin. |
| `src/shared/plugins/catalog/plugin-marketplace.ts:103` | prop:description | Where the plugin source lives. |
| `src/shared/plugins/catalog/plugin-marketplace.ts:218` | prop:message | bundled plugins must be official |
| `src/shared/plugins/contributions/plugin-content-pack-contributions.ts:74` | prop:description | An interface translation. |
| `src/shared/plugins/contributions/plugin-content-pack-contributions.ts:120` | prop:description | A keyboard shortcut for a command. |
| `src/shared/plugins/contributions/plugin-content-pack-contributions.ts:133` | prop:description | A virtual machine environment recipe. |
| `src/shared/plugins/contributions/plugin-content-pack-contributions.ts:157` | prop:description | A titled theme file. |
| `src/shared/plugins/contributions/plugin-content-pack-contributions.ts:208` | prop:description | Syntax highlighting for one language. |
| `src/shared/plugins/contributions/plugin-contribution-summary.ts:40` | prop:description | One thing the release adds to Orca. |
| `src/shared/plugins/contributions/plugin-execution-profile.ts:76` | prop:message | trusted-worker requires a Node entry |
| `src/shared/plugins/contributions/plugin-font-contribution.ts:92` | prop:description | One file of a font family. |
| `src/shared/plugins/contributions/plugin-mcp-server-contribution.ts:60` | prop:message | give either url or command |
| `src/shared/plugins/contributions/plugin-mcp-server-contribution.ts:62` | prop:message | args and env are only for a command |
| `src/shared/plugins/contributions/plugin-mcp-server-contribution.ts:67` | prop:description | An MCP server Orca offers to the agents it launches, beside the user’s own. |
| `src/shared/plugins/contributions/plugin-panel-contribution.ts:170` | prop:message | a components panel entry must be a .js, .mjs, .ts, .tsx, .mts or .jsx module |
| `src/shared/plugins/contributions/plugin-settings-contribution.ts:82` | prop:message | needs one label per enum value |
| `src/shared/plugins/declarative/testing/testing-panel.ts:136` | prop:message | persisted state Orca would not store |
| `src/shared/plugins/frames/plugin-panel-shell.ts:121` | prop:message | too many calls in flight |
| `src/shared/plugins/frames/plugin-panel-shell.ts:129` | prop:message | host did not answer |
| `src/shared/plugins/images/plugin-image-fields.ts:129` | prop:description | One screenshot of the plugin in use. |
| `src/shared/plugins/images/plugin-image-fields.ts:172` | prop:description | An image stored in the catalog repository. |
| `src/shared/plugins/installation/plugin-install-lockfile.ts:114` | prop:message | consent fingerprint is required |
| `src/shared/plugins/installation/plugin-install-lockfile.ts:136` | prop:message | lockfile key must match its qualified plugin identity |
| `src/shared/plugins/manifest/plugin-manifest-contribution-validation.ts:111` | prop:message | must list at least one extension or file name |
| `src/shared/plugins/manifest/plugin-manifest-contribution-validation.ts:214` | prop:message | required when contributes.commands contains a worker command |
| `src/shared/plugins/manifest/plugin-manifest-contribution-validation.ts:228` | prop:message | required when contributes.hooks is non-empty |
| `src/shared/plugins/manifest/plugin-manifest-contribution-validation.ts:235` | prop:message | required when contributes.events is non-empty |
| `src/shared/plugins/view/plugin-shot-acts.ts:30` | prop:message | a query needs at least one of type, role, text, label or testId |
| `src/shared/plugins/workers/plugin-host-api-automation-methods.ts:118` | prop:message | hostId goes with projectId |
| `src/shared/plugins/workers/plugin-host-api-workspace-create.ts:49` | prop:message | prompt requires agent |
| `src/shared/remote-runtime/ephemeral-vm-recipes/ephemeral-vm-recipe-doctor.ts:53` | prop:message | Destroy is explicitly disabled. |
| `src/shared/remote-runtime/ephemeral-vm-recipes/ephemeral-vm-recipe-doctor.ts:62` | prop:message | No destroy action is configured. |
| `src/shared/remote-runtime/ephemeral-vm-recipes/ephemeral-vm-recipe-doctor.ts:78` | prop:message | Recipe defines only one of suspend/resume. |
| `src/shared/remote-runtime/ephemeral-vm-recipes/ephemeral-vm-recipe-doctor.ts:108` | prop:message | Command is empty. |
| `src/shared/remote-runtime/ephemeral-vm-recipes/ephemeral-vm-recipe-timeouts.ts:73` | prop:message | timeoutSeconds must be a number or a map of create/suspend/resume/destroy. |
| `src/shared/remote-runtime/host-catalog/runtime-environment-schemas.ts:78` | prop:message | Link intent requires a target fingerprint. |
| `src/shared/remote-runtime/host-catalog/runtime-environment-schemas.ts:143` | prop:message | Pending SSH access operations cannot coexist with active SSH access. |
| `src/shared/remote-runtime/pairing/delegated-mobile-device-contract.ts:38` | prop:message | duplicate phoneKey |
| `src/shared/remote-runtime/pairing/mobile-relay-pairing-offer.ts:95` | prop:message | Relay is invalid for runtime scope |
| `src/shared/remote-runtime/pairing/mobile-relay-pairing-offer.ts:103` | prop:message | Relay offers require a canonical 32-byte public key |
| `src/shared/remote-runtime/pairing/pairing-create-offer-contract.ts:21` | prop:message | relay applies only to mobile pairing |
| `src/shared/remote-runtime/pairing/pairing-create-offer-contract.ts:24` | prop:message | desktop control can be granted only to a runtime client |
| `src/shared/remote-runtime/pairing/remote-pairing-verification.ts:72` | prop:message | The remote host returned an invalid status response. |
| `src/shared/remote-runtime/pairing/remote-pairing-verification.ts:97` | prop:message | The remote host returned an invalid protocol version. |
| `src/shared/remote-runtime/pairing/remote-pairing-verification.ts:121` | prop:message | The remote host returned an invalid status response. |
| `src/shared/remote-runtime/relay/client/shared-host-relay-link.ts:162` | prop:message | shared host not connected |
| `src/shared/remote-runtime/requests/runtime-rpc-staged-reply-read.ts:67` | prop:message | The result is larger than this client reads. |
| `src/shared/source-control/ai/generation/commit-message-agent-specs-primary.ts:123` | prop:label | GPT-5.6 Terra |
| `src/shared/source-control/ai/generation/commit-message-agent-specs-primary.ts:141` | prop:label | GPT-5.4 Mini |
| `src/shared/source-control/ai/generation/commit-message-agent-specs-primary.ts:147` | prop:label | GPT-5.3 Codex |
| `src/shared/source-control/ai/generation/commit-message-agent-specs-primary.ts:154` | prop:label | GPT-5.3 Codex Spark |
| `src/shared/source-control/ai/generation/commit-message-agent-specs-primary.ts:191` | prop:label | OpenCode GPT 5.4 Mini |
| `src/shared/source-control/ai/generation/commit-message-agent-specs-primary.ts:221` | prop:label | OpenCode GPT 5.4 Mini |
| `src/shared/source-control/ai/generation/commit-message-agent-specs-secondary.ts:109` | prop:label | Kimi K2.6 |
| `src/shared/source-control/ai/generation/commit-message-agent-specs-secondary.ts:111` | prop:label | Kimi K3 |
| `src/shared/source-control/ai/generation/commit-message-agent-specs-secondary.ts:190` | prop:label | Claude Haiku 4.5 |
| `src/shared/source-control/ai/generation/commit-message-agent-specs-secondary.ts:194` | prop:label | Claude Sonnet 4.5 |
| `src/shared/source-control/ai/generation/commit-message-agent-specs-secondary.ts:198` | prop:label | Claude Sonnet 4.6 |
| `src/shared/source-control/ai/generation/commit-message-agent-specs-secondary.ts:200` | prop:label | Claude Opus 4.5 |
| `src/shared/source-control/ai/generation/commit-message-agent-specs-secondary.ts:203` | prop:label | Claude Opus 4.6 |
| `src/shared/source-control/ai/generation/commit-message-agent-specs-secondary.ts:207` | prop:label | Claude Opus 4.6 Fast |
| `src/shared/source-control/ai/generation/commit-message-agent-specs-secondary.ts:211` | prop:label | Claude Opus 4.7 |
| `src/shared/source-control/ai/generation/commit-message-agent-specs-secondary.ts:219` | prop:label | GPT-5 Mini |
| `src/shared/source-control/ai/generation/commit-message-agent-specs-secondary.ts:231` | prop:label | GPT-5.2 Codex |
| `src/shared/source-control/ai/generation/commit-message-agent-specs-secondary.ts:237` | prop:label | GPT-5.3 Codex |
| `src/shared/source-control/ai/generation/commit-message-agent-specs-secondary.ts:249` | prop:label | GPT-5.4 Mini |
| `src/shared/telemetry/schemas/telemetry-repository-event-schemas.ts:107` | prop:message | provider is required when a setup candidate is available |
| `src/shared/telemetry/schemas/telemetry-repository-event-schemas.ts:114` | prop:message | provider is only valid when a setup candidate is available |
| `src/shared/telemetry/schemas/telemetry-repository-event-schemas.ts:144` | prop:message | detected setup save actions require the package-manager provider |
| `src/shared/work-items/task-source-context-schema.ts:9` | prop:message | Invalid task source context |
| `src/shared/workspace-attachments/workspace-attachment-schema.ts:11` | prop:message | Invalid workspace attachment |
| `src/shared/workspace-attachments/workspace-attachment-schema.ts:21` | prop:message | Invalid attachment task source context |
| `src/shared/workspace-attachments/workspace-attachment-schema.ts:33` | prop:message | Invalid attachment origins |
| `src/shared/workspace-attachments/workspace-linked-item-schema.ts:10` | prop:message | Invalid linked work item |
| `src/shared/workspace-session/workspace-session-sleeping-agents.ts:122` | prop:message | provider session is not resumable for this agent |
| `src/shared/workspace-setup/orca-yaml.ts:99` | prop:message | Recipe entry must be a mapping. |
| `src/shared/workspace-setup/orca-yaml.ts:107` | prop:message | Recipe id is required. |
| `src/shared/workspace-setup/setup-script-import-devcontainer.ts:64` | prop:label | Dev Container |

### Renderer UI: JSX text, attributes, toasts (src/renderer) (94)

| file:line | kind | English |
| --- | --- | --- |
| `src/renderer/src/components/bots/BotAgentLaunchPicker.tsx:111` | jsx-text | new WeakMap |
| `src/renderer/src/components/bots/BotGroupSessionReader.tsx:22` | jsx-text | new Map |
| `src/renderer/src/components/bots/BotGroupTranscriptOwner.tsx:31` | jsx-text | new Map |
| `src/renderer/src/components/bots/BotGroupTurn.tsx:76` | jsx-text | extends Map |
| `src/renderer/src/components/bots/items/BotItemsAllClear.tsx:32` | jsx-text | bot.paused) ? null : |
| `src/renderer/src/components/bots/lark/BotLarkManualFinishStep.tsx:177` | jsx-text | set Subscription mode to |
| `src/renderer/src/components/bots/lark/BotLarkManualFinishStep.tsx:177` | jsx-text | Receive events through persistent connection |
| `src/renderer/src/components/bots/lark/BotLarkManualFinishStep.tsx:185` | jsx-text | Add Events: |
| `src/renderer/src/components/bots/lark/BotLarkManualFinishStep.tsx:203` | jsx-text | Callback configuration: |
| `src/renderer/src/components/bots/lark/BotLarkManualFinishStep.tsx:203` | jsx-text | choose persistent connection, |
| `src/renderer/src/components/bots/lark/BotLarkManualFinishStep.tsx:215` | jsx-text | Version Management & Release: |
| `src/renderer/src/components/bots/lark/BotLarkManualStep.tsx:99` | jsx-text | Credentials & Basic Info |
| `src/renderer/src/components/bots/lark/BotLarkManualStep.tsx:120` | jsx-text | Create Custom App |
| `src/renderer/src/components/bots/lark/BotLarkManualStep.tsx:141` | jsx-text | Credentials & Basic Info |
| `src/renderer/src/components/bots/lark/BotLarkManualStep.tsx:141` | jsx-text | below, then click |
| `src/renderer/src/components/bots/lark/BotLarkSetupSteps.tsx:258` | jsx-text | mentions work once the app is enabled. Follow-ups without |
| `src/renderer/src/components/bots/use-bot-group-items.tsx:189` | jsx-text | new Map |
| `src/renderer/src/components/browser-pane/stream-remote/remote-browser-guest-tools-transport.ts:136` | prop:message | Selection failed |
| `src/renderer/src/components/browser-pane/stream-remote/remote-browser-guest-tools-transport.ts:195` | prop:message | Capture failed |
| `src/renderer/src/components/browser-pane/stream-remote/remote-browser-guest-tools-transport.ts:211` | prop:message | Hover read failed |
| `src/renderer/src/components/browser-pane/stream-remote/remote-browser-guest-tools-transport.ts:243` | prop:message | Navigation failed |
| `src/renderer/src/components/browser-pane/stream-remote/remote-browser-select-popup.tsx:289` | prop:message | Choosing the option failed. |
| `src/renderer/src/components/browser-pane/stream-remote/use-remote-browser-page-input.ts:132` | prop:message | Remote mouse input failed. |
| `src/renderer/src/components/browser-pane/stream-remote/use-remote-browser-page-keyboard.ts:197` | prop:message | Remote keyboard input failed. |
| `src/renderer/src/components/browser-pane/stream-remote/use-remote-browser-page-wheel.ts:80` | prop:message | Remote scroll failed. |
| `src/renderer/src/components/browser-pane/stream-remote/use-remote-browser-typing-batch.ts:180` | prop:message | Remote keyboard input failed. |
| `src/renderer/src/components/editor/markdown-preview/document-worker/markdown-preview-document.worker.ts:60` | prop:message | Preview processing failed. |
| `src/renderer/src/components/editor/panel/untitled-rename/useUntitledFileRename.ts:109` | prop:message | Failed to rename file |
| `src/renderer/src/components/emulator-pane/streaming/use-emulator-video-stream.ts:156` | prop:message | Failed to start the video stream. |
| `src/renderer/src/components/emulator-pane/streaming/use-emulator-video-stream.ts:239` | prop:message | Failed to configure the H.264 decoder. |
| `src/renderer/src/components/emulator-pane/streaming/use-emulator-video-stream.ts:255` | prop:message | Failed to configure the H.264 decoder. |
| `src/renderer/src/components/emulator-pane/streaming/use-emulator-video-stream.ts:298` | prop:message | Failed to decode a video frame. |
| `src/renderer/src/components/feature-tips/VoiceDictationTipDialog.tsx:63` | jsx-text | to start voice dictation. Press |
| `src/renderer/src/components/github-item-dialog/discuss-item/conversation-tab-timeline.tsx:45` | jsx-text | moved this from |
| `src/renderer/src/components/github-item-dialog/discuss-item/conversation-tab-timeline.tsx:49` | jsx-text | moved this from |
| `src/renderer/src/components/github-item-dialog/discuss-item/conversation-tab-timeline.tsx:64` | jsx-text | moved this from |
| `src/renderer/src/components/github-item-dialog/discuss-item/conversation-tab-timeline.tsx:71` | jsx-text | moved this in |
| `src/renderer/src/components/github-item-dialog/discuss-item/conversation-tab-timeline.tsx:85` | jsx-text | closed this as completed in |
| `src/renderer/src/components/github-item-dialog/discuss-item/conversation-tab-timeline.tsx:96` | jsx-text | closed this as not planned in |
| `src/renderer/src/components/github-item-dialog/discuss-item/conversation-tab-timeline.tsx:128` | jsx-text | mentioned this in |
| `src/renderer/src/components/github/use-github-image-uploads.ts:66` | prop:message | Paste the image again to retry. |
| `src/renderer/src/components/integrations/source-control/token-source-control-integration-cards.tsx:226` | jsx-text | is set. Enter your Gitea server URL below (or set |
| `src/renderer/src/components/integrations/source-control/token-source-control-integration-cards.tsx:231` | jsx-text | and enter your Gitea server URL below (or set |
| `src/renderer/src/components/integrations/task-trackers/jira-connect-credential-guide.tsx:37` | jsx-text | Atlassian account settings |
| `src/renderer/src/components/mobile/MobileHeroPairingStep.tsx:203` | jsx-text | Pair Desktop |
| `src/renderer/src/components/mobile/pairing/DesktopPairingNotificationToast.tsx:153` | jsx-text | orca pair |
| `src/renderer/src/components/native-chat/composer/pickers/NativeChatAutocompleteMenus.tsx:381` | jsx-text | listed ? |
| `src/renderer/src/components/native-chat/composer/reply/NativeChatReplyStrip.tsx:46` | jsx-text | your message |
| `src/renderer/src/components/native-chat/mcp-apps/mcp-app-host.ts:71` | prop:message | Request failed. |
| `src/renderer/src/components/native-chat/media/images/gallery/NativeChatImageGallery.tsx:96` | jsx-text | new WeakMap |
| `src/renderer/src/components/native-chat/viewport/rail/NativeChatRailMessagePanel.tsx:155` | jsx-text | listRect.top && rect.top |
| `src/renderer/src/components/onboarding/AgentStepSurfaceSections.tsx:135` | jsx-text | No agents found on your PATH. |
| `src/renderer/src/components/onboarding/AgentStepSurfaceSections.tsx:153` | jsx-text | None of your agents work in Chat UI. |
| `src/renderer/src/components/onboarding/AgentStepSurfaceSections.tsx:241` | jsx-text | in the tab bar, then pick an agent marked |
| `src/renderer/src/components/onboarding/AgentSurfaceStep.tsx:245` | prop:detail | pl-3 text-muted-foreground |
| `src/renderer/src/components/plugins/dialogs/PluginUpdateAllDialog.tsx:107` | jsx-text | Boolean(candidate.preview) && |
| `src/renderer/src/components/right-sidebar/checks-panel/review-actions/use-checks-panel-generation.tsx:190` | prop:message | Failed to generate pull request details |
| `src/renderer/src/components/right-sidebar/checks-panel/review-actions/use-checks-panel-generation.tsx:241` | prop:message | Failed to stop pull request generation |
| `src/renderer/src/components/right-sidebar/file-explorer/panel/FileExplorer.tsx:139` | jsx-text | activeExpandedDirs ?? new Set |
| `src/renderer/src/components/right-sidebar/folder-workspaces/FolderWorkspaceSourceControlPanel.tsx:77` | jsx-text | new Set |
| `src/renderer/src/components/right-sidebar/folder-workspaces/FolderWorkspaceSourceControlPanel.tsx:233` | jsx-text | new Set |
| `src/renderer/src/components/right-sidebar/hosted-review/creation/use-create-pull-request-field-generation.ts:212` | prop:message | Failed to generate pull request details |
| `src/renderer/src/components/right-sidebar/hosted-review/provider-actions/use-hosted-review-actions.ts:130` | prop:message | Merge failed |
| `src/renderer/src/components/right-sidebar/hosted-review/provider-actions/use-hosted-review-actions.ts:171` | prop:message | Auto-merge update failed |
| `src/renderer/src/components/right-sidebar/source-control/commit/use-commit-action.ts:128` | prop:message | Commit failed |
| `src/renderer/src/components/right-sidebar/source-control/review/use-pull-request-generation.ts:206` | prop:message | Failed to generate pull request details |
| `src/renderer/src/components/right-sidebar/source-control/review/use-pull-request-generation.ts:259` | prop:message | Failed to stop pull request generation |
| `src/renderer/src/components/settings/accounts/providers/AntigravityAccountsSection.tsx:213` | prop:message | Antigravity account action failed. |
| `src/renderer/src/components/settings/accounts/providers/CursorAccountsSection.tsx:78` | prop:message | Unable to read Cursor sign-in |
| `src/renderer/src/components/settings/accounts/providers/GrokAccountsSection.tsx:37` | prop:message | Unable to read Grok sign-in |
| `src/renderer/src/components/settings/agents/launch/AgentDetectionCatalog.tsx:40` | jsx-text | new Map |
| `src/renderer/src/components/settings/agents/permissions/AgentPermissionsSetting.tsx:62` | jsx-text | Supported agents |
| `src/renderer/src/components/settings/quick-commands/QuickCommandsPane.tsx:164` | jsx-text | new Set |
| `src/renderer/src/components/settings/source-control/AutoRenameBranchFromWorkSetting.tsx:208` | jsx-text | to include Orca's |
| `src/renderer/src/components/settings/source-control/AutoRenameBranchFromWorkSetting.tsx:208` | jsx-text | built-in branch-name prompt |
| `src/renderer/src/components/settings/source-control/KeepLocalMainUpToDateSetting.tsx:75` | jsx-text | git diff main...HEAD |
| `src/renderer/src/components/sidebar/setup-script-prompts/SetupScriptPromptToast.tsx:21` | jsx-text | project's settings |
| `src/renderer/src/components/sidebar/workspace-creation/hook-trust/OrcaYamlTrustDialog.tsx:148` | jsx-text | changes in |
| `src/renderer/src/components/status-bar/workspace-storage/workspace-space-manager-toolbar.tsx:61` | jsx-text | setSelectedIds(new Set |
| `src/renderer/src/hooks/ipc-events/browser/browser-request-ipc-bridge.ts:80` | prop:message | Tab creation failed |
| `src/renderer/src/hooks/ipc-events/browser/browser-request-ipc-bridge.ts:200` | prop:message | Tab creation failed |
| `src/renderer/src/hooks/ipc-events/browser/browser-request-ipc-bridge.ts:243` | prop:message | Tab profile update failed |
| `src/renderer/src/hooks/ipc-events/browser/browser-tab-close-request.ts:127` | prop:message | Tab close failed |
| `src/renderer/src/hooks/ipc-events/terminal/terminal-presentation-ipc-bridge.ts:284` | prop:message | Terminal reveal failed |
| `src/renderer/src/hooks/ipc-events/terminal/terminal-request-ipc-bridge.ts:139` | prop:message | Terminal creation failed |
| `src/renderer/src/hooks/skills/freshness/useSkillFreshness.ts:139` | prop:message | Could not inspect Orca skills. |
| `src/renderer/src/lib/editor/monaco/monaco-json-schemas.ts:50` | prop:message | Unable to load JSON schema |
| `src/renderer/src/lib/notifications/terminal-shortcut-capture-notification.tsx:80` | prop:title | truncate !leading-5 |
| `src/renderer/src/lib/notifications/terminal-shortcut-capture-notification.tsx:81` | prop:description | truncate !leading-4 |
| `src/renderer/src/lib/workspace/creation/work-item/launch-work-item-direct.ts:309` | prop:message | Failed to create workspace. |
| `src/renderer/src/runtime/hosted-terminals/streams/frames/remote-runtime-terminal-response-controller.ts:134` | prop:message | Remote terminal stream failed. |
| `src/renderer/src/runtime/hosted-terminals/streams/transport/remote-runtime-terminal-multiplexer-base.ts:154` | prop:message | Remote terminal transport write failed. |
| `src/renderer/src/store/slices/preflight/preflight.ts:36` | prop:message | Failed to check integrations. |
| `src/renderer/src/store/terminals/quick-commands/terminal-quick-command-hosts.ts:253` | prop:message | Failed to load quick commands. |

### Keyboard shortcut command titles (src/shared/keybindings) (38)

| file:line | kind | English |
| --- | --- | --- |
| `src/shared/keybindings/definitions-core-1.ts:8` | prop:title | Go to File |
| `src/shared/keybindings/definitions-core-1.ts:89` | prop:title | Delete Selected Workspace |
| `src/shared/keybindings/definitions-core-1.ts:108` | prop:title | Toggle Workspace Board |
| `src/shared/keybindings/definitions-core-1.ts:177` | prop:title | Open Tasks |
| `src/shared/keybindings/definitions-core-1.ts:193` | prop:title | Toggle Sidebar |
| `src/shared/keybindings/definitions-core-1.ts:217` | prop:title | Show Search |
| `src/shared/keybindings/definitions-core-1.ts:225` | prop:title | Show Source Control |
| `src/shared/keybindings/definitions-core-1.ts:233` | prop:title | Show Checks |
| `src/shared/keybindings/definitions-core-1.ts:241` | prop:title | Show Ports |
| `src/shared/keybindings/definitions-core-1.ts:253` | prop:title | Toggle Sleeping Workspaces |
| `src/shared/keybindings/definitions-core-1.ts:281` | prop:title | Toggle Floating Terminal |
| `src/shared/keybindings/definitions-core-1.ts:290` | prop:title | Maximize Floating Workspace Panel |
| `src/shared/keybindings/definitions-core-2.ts:7` | prop:title | Minimize Floating Workspace Panel |
| `src/shared/keybindings/definitions-core-2.ts:54` | prop:title | Worktree History Back |
| `src/shared/keybindings/definitions-core-2.ts:67` | prop:title | Worktree History Forward |
| `src/shared/keybindings/definitions-core-2.ts:272` | prop:title | Find in Browser |
| `src/shared/keybindings/definitions-core-2.ts:280` | prop:title | Go Back in Browser |
| `src/shared/keybindings/definitions-core-2.ts:292` | prop:title | Go Forward in Browser |
| `src/shared/keybindings/definitions-core-2.ts:304` | prop:title | Show Browser History |
| `src/shared/keybindings/definitions-core-3.ts:7` | prop:title | Reload Browser Page |
| `src/shared/keybindings/definitions-core-3.ts:15` | prop:title | Hard Reload Browser Page |
| `src/shared/keybindings/definitions-core-3.ts:23` | prop:title | Focus Browser Address Bar |
| `src/shared/keybindings/definitions-core-3.ts:31` | prop:title | Grab Page Element |
| `src/shared/keybindings/definitions-core-3.ts:39` | prop:title | Annotate Page Element |
| `src/shared/keybindings/definitions-core-3.ts:81` | prop:title | Show Markdown Preview |
| `src/shared/keybindings/definitions-core-3.ts:89` | prop:title | Toggle Word Wrap |
| `src/shared/keybindings/definitions-core-3.ts:98` | prop:title | Toggle Changes View |
| `src/shared/keybindings/definitions-core-3.ts:116` | prop:title | Go to Previous Change |
| `src/shared/keybindings/definitions-core-3.ts:125` | prop:title | Go to Next Change |
| `src/shared/keybindings/definitions-core-3.ts:134` | prop:title | Add Review Note |
| `src/shared/keybindings/definitions-core-3.ts:143` | prop:title | Send Review Notes to Agent |
| `src/shared/keybindings/definitions-core-3.ts:235` | prop:title | Search Settings |
| `src/shared/keybindings/definitions-core-4.ts:41` | prop:title | Collapse / Expand All Projects |
| `src/shared/keybindings/definitions-core-4.ts:78` | prop:title | Toggle Child Workspaces |
| `src/shared/keybindings/definitions-core-4.ts:189` | prop:title | Back to Items |
| `src/shared/keybindings/definitions-core-4.ts:223` | prop:title | Navigate Back |
| `src/shared/keybindings/definitions-core-4.ts:236` | prop:title | Navigate Forward |
| `src/shared/keybindings/definitions-core-4.ts:249` | prop:title | Go to Symbol in Workspace |

