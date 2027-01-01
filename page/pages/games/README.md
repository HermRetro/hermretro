# Games

**Shows:** the games from the `games` RPC in two sections (`games-page.js`), each a plain heading over a shelf:
**My games** (`section` `mine`: the user's own, a remix too, then the Blank cartridge) and **Downloaded** (`section`
`downloaded`, below), one card each with its actions and menu (`game-card.js`), the games folder, and the hardware chip.
`page/areas/games/model.js` supplies the library labels.
`games {summary: true, catalog: true}` reads the whole shelf in order. Direct builds later in each section may
have state `unchecked`. They show Play and omit the build status. Their Play and Install actions check the
selected build through the same backend calls as any other card.
On first load the page can show the newest cards while a large library is being read.
Only the complete catalog enters the shared query cache and supplies totals and no-match results.
After an interrupted change, Games shows each unresolved folder from `recoveryFolders` above the cards,
even if the rest of the shelf is empty or unreadable. The label shows the game's folder name, local time and
any copy number. An unrecognized name appears unchanged. **Open recovery folder** reveals that folder
or copies its full path when the folder is on a remote host.
The cards read these fields from the shelf summary (every field: [the game object](../../../.agents/skills/hermretro-dev-architecture/references/game-data.md#the-game-object)):
`id`, `title`, `displayTitle`, `state` (the status and the primary action; `romChanged`: a game without its source whose checked ROM changed, Play disabled), `error`,
`imageVersion`, `card` (`tagline`, `description`, `genres`, `complete`), `layout`
(a problem or warning shows the Layout tag, titled with each finding's message), `rom`,
`webExport`, `install` (`update`, `previous` and `repair` a downloaded game's menu rows), `job` (a change running on it), `section`, `source` (false: a game without its source, with no chat: no Open its chat, cover art, Build or Fix in chat; `chatless`, `#core/chat-insert.js`), `flash` (why Install on Chromatic is disabled), `deviceOp` (its newest write to a Chromatic), `chat` and `projectRoot`.
When a cartridge enters the viewport, `useVisibleGameImage` resolves its `imageVersion` through `game_image`.
`CartridgeButton` in `page/areas/games/cartridge.js` draws the artwork and adds the "No cover" tag (`.nocover`, styled in
`games.css.js`) for an image that shows the title screen. Build's New Game shelf uses the same button through
`Cartridge`.

The main action and its **More** arrow share a split button. **Edit** opens an editable My games cartridge on Build.
**Share** sits beside Edit for original games and is also available on Build. Narrow cards drop the icons before
moving the secondary actions together below the split button.

Share defaults to Game + Source in a ZIP for a playable project, a source folder without a current
ROM and Game only for a game without a project. It opens on GitHub for a game with a publish record (the shelf's
`published`), on Export otherwise; a running job and Return to checks open where they left. Export never contacts
GitHub. GitHub and Publish each have an introduction, and I Accept is remembered per workspace for each. A published
game skips the GitHub one, and shows the Publish one before any GitHub call. Acknowledging one never confirms a transfer.
GitHub offers Public and Private, then a repository menu for local game details, visibility, history and updates.
Visibility changes have their own confirmation. When a review answers `unlink`, the GitHub tab shows only why and
Unlink repository, which has a confirmation of its own; the form after it is a first upload's.
Files changed on GitHub that an upload replaces are listed on the form and on the confirmation. Publish requires an existing public repository.
Git and GitHub CLI setup (`share/share-setup.js`) is read once per dialog beside the first GitHub review, and again only
after an install job, Check again, a tool or sign-in failure, or an account change. A changed login or account ID
invalidates the review. An inactive account offers account selection without requesting a fresh sign-in. Signed out, `share/sign-in.jsx` (in Build's Contributions too) starts GitHub CLI's web login. Its
handle is kept in the workspace, so any game's Share shows the same one-time code and reads its state while shown.
Every ending asks GitHub again. The terminal command shows only after a failure. Release notes
(`share/share-notes.js`) are kept per game identity in the workspace with the commit they follow, so they survive
closing the dialog and are not offered once that version is replaced. Continue to Publish carries them to Publish alone.
A review with a key and nothing to look at goes straight to confirmation. Errors, Publish's local checks and
submission findings, and any warning but the public history one (the confirmation shows it) open the checks screen
first, whose button then opens the confirmation; the confirmation links back to it.
The checks screen groups distinct errors, warnings and passes. Fix in Chat appends redacted game issues
to the matching game's unsent Build draft. Blockers come first within a shared 3,000-character budget.
Account and destination fixes stay in Share. Return to checks requests a fresh review. File, change and finding
lists render in batches. Keyboard focus follows the first new row. `share/share-draft.js` keeps separate edits per game and destination for this visit, up to 24 games.
Reopening never restores a review or approval. Sign-in pauses when hidden and backs off after connection errors.
Export offers Web game when the gateway supports it. It packages the verified build as a standalone `index.html`.
A name conflict offers a free name and checks it again on selection. `share/share-job.js` reconnects to the
same request after closing. Progress comes from the job and cancellation ends at promotion.
After confirmation the cartridge points to the export or GitHub. Job steps drive the checklist and animation.
A finished upload or export is announced with `host.notify` (and Open on GitHub or Show in folder) only when its game's
Share panel is closed (`useSharing` in `install/use-jobs.js`). A refused start follows the same rule.
Games, Share and Contributions share one job reader. When they close, only outstanding Share IDs need a
fallback read. The page keeps 100 completed jobs plus active work and choices. Packing percentages update
the transfer without redrawing the shelf.
Only a new repository gets a creation step. Cancel is available during startup and file checks.
When Discover is enabled for development, Publish offers a listing preview and submission. Published games
can read their submission status and withdraw a pending submission, including one awaiting check approval.
The visible Share panel checks pending submissions on return and after 30 seconds. Unchanged checks
and errors back off to four minutes. A merged version absent after 15 minutes is Not live. It pauses during confirmation and never retries a submission or withdrawal.
Edit listing opens requested changes with the published screenshots in order. If restoration fails,
the creator can retry or choose new images before previewing the update.
Only the environment flag `discover_hosting` exposes temporary hosting consent for each release. Restoring screenshots never restores permission.
Turning Discover off clears the listing draft, checks and confirmation. Share keeps the ordinary upload
fields and follows an already confirmed job. The result hides submission controls while Discover is off.

**Add game** opens `install/download.jsx` above either shelf or the empty library. It previews a GitHub link or
a local package from `install/import.jsx` (file picker or drop on the dialog or library, sent in chunks). Only the latest selection can update
the dialog. The GitHub fallback lists accounts on request, then previews with the selected login.
The new page sends `previewLink`, `reviewedSource`, `updateId` and a distinct background check RPC so a gateway
pending reload cannot retry these requests with an account.
`install/details.jsx` shows the cartridge and incoming package files and size for each mode. Game + Source is first and selected
for new installs when available. Updates and repairs prefer the installed mode. A project without a ROM opens on Build and needs a separate
Build ROM approval to compile. Installed projects can be copied into My games as independent remixes.
The Downloaded shelf in `install/downloaded.js` includes running jobs after reload or dismissal and announces changes.
A matching package can restore a missing ROM while keeping edits. Go back asks before removing a project or
a playable ROM. A reviewed update sends the existing holder to `game_install`. For the same game from another source (`conflict`), either install opens
`install/conflict-dialog.js`: Overwrite, Rename or Skip. Overwrite reads the Delete plan of the game the user has
(`game_delete`). A changed `filesRevision` requires a fresh preview. The confirmation separates removed, replaced and
added files from the records deleted and folders sent to Trash. The page installs
with `conflict` `{ choice: 'overwrite', holder, revision }`; Rename asks the title, starting from the one `conflict.rename`
suggests (the title of a game in its `taken` not deleted since, letter case aside, or one over 60 characters, turns Rename
off), and installs with `{ choice: 'rename', holder, title }`; Skip installs
nothing. Play opens the replacement's new library id. A completed overwrite tells `games.removed` for the old id.
If cleanup left both copies, the page resumes the original player and shows the result's `warning`. Every
change is a job (`install/use-jobs.js`): its `requestId` is kept in `ctx.storage` (`gameJobs`, with what was sent) before it
is asked, `plugin.hermretro.job` events (heard from `register`, for the plugin's whole life) and `game_jobs` (when the
page opens, and every 2 s while one runs) follow it, a failure's sentence (a `RECOVERY_NEEDED` one names where the copy
is) is told once with `host.notify`, a job the gateway no longer knows is dropped, and the shelf is read again when one
ends. New requests remember the connection and workspace that started them. Switching studios pauses their
recovery until the original studio returns. The first matching gateway receipt binds a legacy request.
A missing receipt pauses an unclaimed request on that studio. A pending choice keeps its request without a player hold.
A chat player keeps its hold during profile discovery on the same connection, even before Studio opens.
With the shelf closed, pending Share transfers and player swaps use a single status read every
two seconds. Hiding the document stops that timer. Returning checks immediately if jobs are still pending.
`install/choice.js` asks an edited game's update or go back (`needsChoice`): Keep mine changes nothing, Take theirs and
Keep both send the change again with `choice` and the `expect` it was asked with; it closes by itself when the game's
job or installed version changes. `install/use-updates.js` asks `game_check_updates` when the page opens and every hour
(`refetchOnMount: 'always'`), and reads the shelf again on its answer and on each `plugin.hermretro.updates`. On a
downloaded game's card (`game-card.js`): the tag (`Installing…`, `Updating…`, `Going back…`, else `Update available:
0.0.1 → 0.0.2`, plain when a version is unknown or the same) and the menu rows `Update` (`install.update.available`),
`Go back to <version>` or `Go back` (`install.previous`) and `Reinstall` (`install.repair`); while the game's job runs
(`game.job`, or the page's fresher record of it) its action row, menu and cartridge are disabled. All of these RPCs
go to the hermretro profile only (`callStudioOnly`); the shelf stays on `callStudio`.

For games whose `install.origin` starts with `discover:`, turning Discover off hides remote update badges,
Update and Reinstall, and dismisses pending remote update choices. Games still tracks running jobs.
Play, saves and Go back, including its save confirmation, stay available offline.

**Install on Chromatic** (`device/`): `device_install prepare` checks the game and reports the needed setup without USB.
`#areas/setup/device-setup.jsx` collects terms acceptance for a missing CLI and explicit hardware opt-in if off.
Only then does `startFlash(game, surface, target)` run (`device/flash.js`) for the card's menu, the
Emulator bar and the tab beside the chat (`InstallButton`): hermretro's own dialog (`device/flash-dialog.js`), asked
every time, with no chat: finding the Chromatic (`device_install devices`, `timeoutMs` 120000), none found (its
diagnostics, Try again), one row per device (the only one chosen by itself), then the confirmation (title, version,
device, ROM size, full SHA-256, `Last flashed from this computer: …`, the erase warning, Install, Cancel; Escape too);
the scan's diagnostics show at every step after it. If discovery finishes after a connection change, the original session alone is cancelled. For an ambient profile,
`device/ask.js` holds that cancellation until the profile returns, is deleted or the two-minute session expires.
The card follows the write (`device/use-device-ops.js`:
`device_install status` every second while one runs, the card busy; its end in `host.notify` once, for a write this
page started even when it first sees it ended; `Installed on Chromatic`, `Install failed`, or `Install outcome unknown`
and Check, on its card). After a successful install, Record opens the Chromatic connection dialog in the game's
emulator, bringing it into view first if needed (`#areas/chromatic`). Disabled with `Build it
first`, `Changed since its build`, `ROM changed`, `No checksum from its author` or `Busy`.

**Delete** (`delete/delete-dialog.jsx`) reads `game_delete plan` and asks `Delete <title>?`. For a download with
source, select ROM, Source or Everything to review that choice. The dialog starts on ROM. Only the separate
Delete button starts a job. A blocked selection shows its reason and a busy game offers **Check again**.
`delete/removals.jsx` separates files moved to Trash from permanently removed progress, history, image versions
and eligible chats. Delete and Overwrite both settle the active save before reading the plan and hold the
player again when confirmed. A failed save or a change of studio blocks the change. The job shows `Deleting…`
on the card and reports a failure once. Its end emits
`games.removed` when it moved something, even on a partial failure.

**Tabs:** none.

**Gateway events:** hears `plugin.hermretro.job` and `plugin.hermretro.updates` (`install/use-jobs.js` `watchJobs`,
the page's `register`); a delete's end, heard there, emits `games.removed` with the Studio closed too.

**Events:** emits `games.coverRequested` `{ game, prompt }` when Make cover art (or Finish card) is picked, and
`games.chatPromptRequested` `{ game, prompt }` (through `openGameChat`, `#core/chat-insert.js`) for Fix in chat, Build
and Rebuild, so Build can draft the message in the game's own Build conversation (never for a game without its
source), and `games.removed` `{ id, part, deleted }` when a delete removed something (the Studio reads the library
again whichever page is shown, `#areas/games/removed-games.js`; Build lets go of the deleted chats; the tab beside the chat
reads the game again). The Games page navigates to the selected game or to the New Game form. Listens to its own
`games.removed` for the plugin's whole life (`listens`): the Chromatic writes' status is read under a new key, so a game
installed again into the deleted one's folder shows none of the deleted copy's install (`device/use-device-ops.js`).

**Slots:** declares `games.cardMenu`: extra items at the end of a game's More menu, props
`{ ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }` (return `item(...)`; starts empty).
Contributes `InstallButton` to `emulator.barActions` (Install on Chromatic in the Emulator page's bar).

**Exposes** (`index.js`): `Cartridge`, `CartridgeButton`, `GAME_STATES`.

**Uses from other pages:** none.

**Tests:** `tests/page/pages/games/page-games-share-flow.test.mjs` covers visibility and sending checks to Build. `tests/page/pages/games/page-games-share-steps.test.mjs` counts the clicks of an update, a first upload and a later game, and covers the opening tab, remembered I Accept, the checks screen rule for GitHub, Publish and Export, kept release notes, files replaced on GitHub, unlinking a lost repository, the setup status reads and outcome notices. `tests/page/pages/games/page-games-share-discover.test.mjs` covers submissions from Games and Build,
including flag changes while checks, reviews and jobs are running. `tests/page/areas/player/page-player-swaps.test.mjs`
covers the save handoff and offline rollback. Downloaded in `tests/page/pages/games/page-games-install.test.mjs` (every state with its labels, late preview replies,
jobs, choices, reload, studio profile guard and imports). The Games shelf and cards are covered in `tests/page/pages/games/page-games.test.mjs` (cards, sections, cover art, visible images, Play/Fix button, More menu, Delete, Install on Chromatic and New Game navigation), `tests/page/pages/games/page-games-catalog.test.mjs` (catalog, removals and unavailable games), and `tests/page/pages/games/page-games-share.test.mjs` (sharing and login), and `tests/page/pages/games/page-games-share-sign-in.test.mjs` (the GitHub sign-in);
`tests/page/app/registry.test.mjs` (its events), `tests/page/core/slots.test.mjs` (the props `games.cardMenu` passes), and
`tests/page/pages/emulator/page-emulator.test.mjs` with `tests/page/pages/emulator/page-emulator-panels.test.mjs` (Install in each emulator bar and chatless players).

## Adding a tab here

Make a folder `page/pages/games/<tab>/` with an `index.js` exporting `{ id, label, Page }` (plus `events`,
`listens`, `slots`, `contributes`, `css` as a page has), then list it in `tabs: [...]` of
`page/pages/games/index.js`. The shell draws the tab bar and remembers the chosen tab
(`app/page-view.js`); `Page({ shell })` gets the same `shell` as the page. Full steps:
[Adding to the page](../../../.agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page).
