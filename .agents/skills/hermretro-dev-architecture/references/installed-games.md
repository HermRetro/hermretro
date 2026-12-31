# Games, hardware and presentation

[Shared contract and reference index](contract.md)

## Hardware

Off by default. The `hardware_enabled` setting gates `chromatic_device`, `chromatic_setup`,
`chromatic_play`, `chromatic_flash` and the optional `chromatic_device_capture`. Hermes offers
the last tool only with a verified HermRetro Recorder installation.
Developer Mode activation always stays in the official ModRetro Updater.
Chat requests for setup, play and flash use a fresh Hermes approval key on every call, even when
an engine request ID repeats. For capture, this applies to `connect` and `start_recording`.
Each hardware action goes through Hermes's approval prompt (`pre_tool_call`, `backend/hermes/hooks.py`), or, on the
page, through hermretro's own dialog, every time. For Install on Chromatic (`device_install`, below) that is a
single-use confirmation bound to the profile, the game as reviewed, its ROM's SHA-256 and size, the session and the
device. For the Chromatic shown in the emulator's place ([below](#recording-the-chromatic)) it is the dialog that
connects it. No agent tool, skill, chat, the player frame or a capture route reaches `device_install`,
`device_recording` or the broker's `page_flash`. Neither guards against a process running as the user: Hermes skips its prompt when Approvals are off,
and the agent's terminal can run the toolchain's Chromatic CLI directly.
The engine's `device` tool (`engine/src/device/chromatic.js`, `ChromaticService`): `status` answers at
once without touching USB (`{success, sessionId, platform, arch, backend: {supported, target | reason}, drivers,
acceptingOperations, operations, ...}`); `list_devices` starts a scan and answers `{operationId, state: "running", ...}`;
`operation_status` with that `operationId` answers, once `state` is `succeeded`, a `result` of `{devices: [{player,
location, ..., deviceToken, expiresAt}], conflicts, unmatched, diagnostics, selection, identityScope}`.

A page read that needs the engine is a broker control op (`backend/broker/control.py`) running
`engine = broker.lanes.new_engine("<name>")`, `engine.call_tool(...)`, `engine.close()`, as `doctor` does, called from an
RPC through `host.ensure_broker()`; `doctor` reads no hardware, so a device read must also refuse unless the RPC's
`ctx.get_config("hardware_enabled")` is on (the gate `backend/broker/dispatch.py` applies to the hardware tools).

## Broker holds and test builds

Control ops `hold_game` / `release_game` `{root}` (`backend/broker/holds.py`, client `game_hold` in the broker's front door) hold a game while an installed game's update replaces its files: `GAME_BUSY` while a conversation's worker has it selected (or as its workspace) and alive, then every call that would reach it is refused with `GAME_BUSY` until the release (at most 600 s), which closes a worker that opened it meanwhile.
Control op `test_build {root, approval?}` (`backend/broker/installed.py`, client `test_build`; the library's `BrokerWorkers.test_build`, called separately by Build ROM after the user reviews the source identity, revision and digest) builds a game installed with its source once, in a worker of its own, under an exclusive hold that outlasts the build and the game's folder lock, and records it there: `install.json`'s `testBuild: {sha256, commit, matches, t}` (`matches`: the ROM it was installed with) and an ordinary `lastBuild`; `{ ok, built, sha256, matches, commit, t, error }`, `BUILD_NOT_ALLOWED` without the user's consent for the commit installed (`buildConsent`), `GAME_BUSY` while anything else holds or has the game. It is work: a retiring broker waits for it. Holds are exclusive (a second `hold_game` is `GAME_BUSY`). A game without its source (installed so, or the edited copy an update kept, `kept-rom.json`) is worked on in its own conversation only, whose worker has its folder as its workspace (`GB_STUDIO_WORKSPACE_ROOT`), rechecked on every call (delegated ones too): only read-only tools, `emulator_run`, `emulator_step`, `emulator_replay`, `emulator_checkpoint`, `emulator_close`, `web_preview_close` and the hardware tools run there (anything else, a new tool included, is `INSTALLED_WITHOUT_SOURCE`); a `romPath` must be its checked ROM (`ROM_OUTSIDE_GAME`), still those bytes, and `flash`'s `expectedSha256` its SHA-256 (`ROM_CHANGED`). No installed game gets `web_build` or `web_preview` (`INSTALLED_PLAYS_ROM`, checked again once its game is selected), and an installed game with its source gets `rom_build` only with consent (`BUILD_NOT_ALLOWED`). A worker of a chat that no longer owns such a game is closed before a hold, so Stop editing does not keep it busy.

## Downloaded games

Handled in `backend/install/gateway/install_rpcs.py` ([Installing a game from a link](../../../../backend/install/README.md#installing-a-game-from-a-link) and
[Updating, going back and the update check](../../../../backend/install/README.md#updating-going-back-and-the-update-check)). Params are checked first: `BAD_PARAMS`, `BAD_MODE`, `BAD_CHOICE`,
`BAD_COMMIT`; an unknown or missing game is `NO_GAME`. A new Go back request can also return `GAME_BUSY` during
replacement or `CHANGED` when the game at the registered path has changed. A choice (`take_theirs`, `keep_both`) is sent with the `expect`
its `needsChoice` gave. An install's `conflict` is `{ choice: "rename", holder, title? }` or `{ choice: "overwrite",
holder, revision }` (`holder`: the library id of the game the user has; `title`: Rename's, 1 to 60 characters, and one
another library game has is `TITLE_TAKEN`, none the suggested one; `revision`: its `game_delete` plan's, so a game that
changed since is `CHANGED`); without one, the same game from another source is `ALREADY_HAVE`. Overwrite's `result`
has a fresh library id and folder. `replaced` names the original and chats deleted with it (`{ id, deleted }`).
Incomplete cleanup returns `warning` and omits `replaced` if the original remains. Each failure is `{ ok: false, code, error }`, and the page shows `error` as it is.

- **ROM inspection in Build** uses the same `game_inspect` transfer format for a single .gb or .gbc up to 8 MiB.
  A new ModRetro Build It chat sends `romChunk` with `storedId`, `requestId`, a zero-based `sequence` and
  `chunks: [{ path, offset, data }]`. Each piece carries at most 192 KiB encoded as base64, with a fixed file name.
  `romAttach` with the next sequence returns `{ ok, romPath, sizeBytes, sha256 }`. If submission fails, send
  `romDiscard` with the same `storedId`, `requestId` and the returned `romPath` when available. This releases
  completed attachments as well as unfinished transfers. Cancelling the pending chat releases its remaining handles.
  The broker keeps up to eight attachments in memory for ten minutes or until restart. The opaque handle works only
  for `chromatic_rom_inspect` in the owning pending chat. No library entry or device grant is made.
- **Local import** sends `game_inspect` chunks under one request id and increasing sequence number, then `files` to
  preview or `discard` to abandon. A request with `action: accounts` lists active CLI logins. A GitHub preview uses only the named `account`. Confirmation of
  either requires cached bytes. A storage failure returns `PREVIEW_UNAVAILABLE` before confirmation.
  The new page uses `previewLink`, `reviewedSource` and `updateId` in place of the old `link`, `source` and `id`
  so a gateway still running the old account retry logic rejects these requests. Source can have no ROM. An explicit `reviewedMode` permits a change of contents.
- **Discover** starts off. Remote actions and update checks require the effective `discover` flag.
  Existing games keep local play, saves and Go back with it off. The page uses `game_install` with `action: discoverList` → `{ok, games, revision?}`.
  An optional `since` revision can return `{ok, unchanged: true, revision}` on a match.
  Request `cards: true` for compact listings. A compact response includes `cards: true` and `batchCovers`.
  `discoverDetail` with `{id}` returns `{ok, game}`. When advertised, `discoverCovers` with
  `{files: [{id, sha256}, …]}` returns `{ok, images}` (one to eight base64 strings or nulls in order).
  It uses `discoverAsset` with `{id, sha256}`
  → `{ok, base64}` for images and `discoverPreview` with the repository id and ROM SHA-256 → a Game-only review.
  These reads need no request id. Confirmation uses the normal reviewed job. [Discover](../../../../backend/install/README.md#discover)
  describes source tracking and updates. A save confirmation uses the existing `needsChoice` job with
  `expect.saveRevision`, `saveWarning` (`layout`, `compatibility`, `restore` or `clear`) and, on rollback,
  `previousSave`. The revision and previous save are digests, empty for an absent save.
- **Project actions** use `game_install` with `action` set to `remix` and the installed commit or `build` and the approval
  from `game_inspect` with `action: buildPreview`. The broker verifies the approval under its hold. A `cancel` action
  names the running install or update by request id and game before it commits to disk changes.
- **`game_inspect`**: `modes` is `{ game: REPORT, "game+source": REPORT | null }` (null without an entry named like a
  project file, `.gbsproj` or `gbdk.json`), each `REPORT` `{ ok, problems, size, files }`; `ok: false` (with `problems`)
  when the link holds no game this hermretro reads;
  each `alreadyInstalled` holder is `{ root, id, title, sameSource, repair, mode, ref, commit }`; `conflict`, for the same
  game from another source (else null), is `{ holder: { id, title, root, filesRevision }, changes: { game: CHANGES | null,
  "game+source": CHANGES | null }, rename: { title, taken } }`, `CHANGES` `{ deleted, replaced, added }` (paths in
  the game, a folder with a trailing `/`): what Overwrite would do in that mode; `rename`: the title Rename suggests
  (`Title (1)`, …) and the library's games (`{ id, title }`), whose titles it refuses. `containsCode`: the source has plugins
  (listed in `plugins`) or its own engine (a GB Studio game's: a game written in C has neither).
- **What an install takes**: a payload's project file (the one rule, `descriptors.py`) and its card are read together
  before anything is taken, in either mode. A `.gbsproj` is a GB Studio game (a `gbdk.json` beside it is not taken),
  whose card must not say `kind` `gbdk`; a `gbdk.json` and no `.gbsproj` is a game written in C, whose card must say
  `kind` `gbdk` (`KIND`) and `format` 2 or later (`FORMAT`); a card whose `format` is above `layout.FORMAT_VERSION` is
  `NEWER_FORMAT`. With its source a GB Studio game takes its `.gbsproj`, `project/`, `assets/`, `plugins/` and `art/`,
  a game written in C its `gbdk.json` under the name it has, `src/` (`NO_SOURCE` without it), `assets/` and `art/`; a
  payload with neither project file installs alone and keeps its card's kind and format. A `build/<rom>.debug/`
  folder is never taken.
- **A job**: the RPC answers at once with its record, `JOB` = `{ id, kind, game, title, state, step, result?, error?,
  choices?, expect? }`: `kind` `install`, `update`, `build`, `remix` or `go_back`; `game` the library id (an install's: the game id read,
  as it has no folder yet); `state` `running` (`step`: `fetching`, `checking`, `installing`), `needsChoice` (`choices`
  and `expect`: `{ baseline, source, commit }` for an update, `{ baseline, previous, previousMode, previousVersion, previousPlayable, removeSource, removeRom }` for a go back), `succeeded`
  (`result`: the install's `{ ok, id, root, title, mode, commit, playable, changed, testBuildDue, kept?, remix?, replaced?, warning? }`) or `failed`
  (`error`: `{ ok: false, code, error, kept?, changed? }`). The same `requestId` with the same params is the same job (running or
  ended); with others it is `REQUEST_REUSED`. A build runs with step `build` and returns the game id and build result.
  A remix uses step `remix` and returns the new game's install result. Each step and end is the gateway event `plugin.hermretro.job` (the
  record as its payload). Jobs live in memory: after a gateway restart `game_jobs` knows none.
- **Codes a job ends with**: `SOURCE_MOVED` (the branch moved since it was read), `NOT_INSTALLABLE` (`problems`),
  `NO_SOURCE`, `MODE_DIFFERS`, `KIND_DIFFERS` (an update or a Go back to a version of the other kind, by the
  installed version's `install.json` `kind` against the incoming version's: its project file and card for an update,
  its `install.json` for a Go back; a game keeps its kind; refused before its source is required, a choice is asked
  or any folder is swapped), `ALREADY_HAVE`,
  `ANOTHER_GAME`, `CHANGED` (the game changed since the change was read or
  asked; nothing changed), `GAME_BUSY` (another change has it, a conversation has it open, or a reset runs),
  `NO_GAME` (the game was removed before Go back started), `RESTARTING`, `NO_PREVIOUS`, `MOVED` (Reinstall of a branch that moved: update it instead), `SWAP_FAILED` (nothing
  was changed; Keep both too when the edited copy's build history or image versions could not move with it), `RECOVERY_NEEDED` (`kept`: the folder that holds what the user may need, named in `error`),
  `UPDATED` (the folder changed before the job failed, so `error.changed: true` tells the player to reopen with a fresh save revision),
  `IO_ERROR`, `INTERNAL`.
- **`game_check_updates`**: one batch at a time (`checking: true` while one runs), each game at most every 15 minutes,
  anonymous GitHub commit and version reads or `git ls-remote` for Git sources. Each observation
  is the gateway event `plugin.hermretro.updates` (`{ game }`: its game id); the page reads `games` again.

## Delete

`game_delete` (`backend/library/gateway/delete_rpcs.py`, the logic `backend/library/gateway/deletion.py`), studio profile only.
- **`plan`** (synchronous, read only): `{ ok, choices: [{ part, ok, code? }], trash: { ok, code?, error? },
  chats: [{ profile, ids, targets }], kept: [{ profile, ids, targets }], busy, source, saves, previous, filesRevision, revision }`. `part` is `everything` (My games,
  a downloaded game alone) or `game`, `source` and `everything` (downloaded with its source); a choice that cannot run
  has its `code`: `OUTSIDE_GAMES`, `NESTED_GAME`, `NO_ROM_SHA`, `NO_CHECKED_ROM`. `trash` is `NO_TRASH` when a path
  cannot go to the system trash. `chats` are the game's conversations as Hermes deletes them
  (`targets`: every row), `kept` those that reach another game's chat (left whole); `busy` while one has what Hermes's
  idle rule refuses (unfinished work, a live turn lease or compression lock) or its store cannot be read.
  `source`, `saves` and `previous` flag editable work, local progress including backups, and an owned Go back slot.
  Overwrite compares `filesRevision` with the holder's before confirmation. `revision` covers game and slot file
  metadata, the save files, the install, and the exact chat targets.
- **`delete`**: a job (kind `delete`, `step` `checking`, `deleting`) that reserves the game, checks everything again
  (`CHANGED` when it is not the planned game now, `GAME_BUSY`, the codes above, `NO_TRASH`), marks the cached reviews
  for removal, moves the paths to the trash, removes the marked reviews, changes the records, then deletes the chats.
  `result` is `{ part, trashed, deleted, kept }` (`deleted` holds the chat ids it deleted).
  `IO_ERROR` can refuse the move when the cache cannot be marked. `TRASH_FAILED` names what moved in `part` and
  `trashed` and reports any leftover trash placeholder or pending cache cleanup. `DELETE_UNFINISHED` lists the
  record and cache steps that failed in `unfinished` and any chats refused in `left`. The cache retries pending
  archive removals after the game moves. `CHATS_LEFT` lists the chats Hermes refused in `left` after everything else.

## Install on Chromatic

`device_install` (`backend/device/gateway/device_rpcs.py`; the broker's control op `page_flash`, `backend/broker/page_flash.py`),
studio profile only, every action synchronous, `hardware_enabled` read from its own RPC's profile:
- `{ action: "prepare", game }` checks the ROM before offering setup, then gives the [device software preview](setup.md#device_software). No device access.
- `{ action: "devices", game }` → `{ ok, session, devices: [{ choice, player, location }], conflicts, unmatched,
  diagnostics }`, or `NO_DEVICE` (with the diagnostics), `HARDWARE_DISABLED`, `OPERATION_IN_PROGRESS`, or the game's
  refusal (`NOT_BUILT`, `CHANGED`, `ROM_CHANGED`, `NO_PROVENANCE`, `NOT_A_ROM`; `backend/device/flash_rules.py`).
  The page sends it with `timeoutMs: 120000`.
- `{ action: "confirm", session, choice }` → `{ ok, confirm, title, version, device, sizeBytes, sha256, lastFlashed:
  { gameVersion, romSha256, device, finishedAt } | null }`: the game read again, and its single-use confirmation (120 s).
- `{ action: "flash", session, confirm }` → `{ ok, record }`, or `CONFIRM_INVALID`, `CONFIRM_STALE`, `ROM_CHANGED`,
  `GAME_BUSY`, `HARDWARE_DISABLED`, the engine's refusal.
- `{ action: "status" }` → `{ ok, session: { game, state } | null, records: { <identity>: RECORD } }`.
- `{ action: "cancel", session }` → `{ ok, cancelled }`, `FLASH_RUNNING` once it writes.
- `{ action: "check", game }` → `{ ok, record }`: an `unknown` record asked again; only a terminal answer settles it.

`RECORD` (`<hermretro home>/device/page-flash.json`, `backend/device/device_records.py`): `{ requestId, operationId,
profile, game, title, version, commit, romSha256, sizeBytes, device, phase, outcome, stage, error?, t }`, `phase`
`dispatching`, `admitted` or `settled`, `outcome` `succeeded`, `failed`, `refused` or `unknown`. The flash receipts
(`device/flashes.json`) say what was last flashed from this computer for each game, page or chat.

## Recording the Chromatic

The page opens the Chromatic's camera and microphone itself
([areas/chromatic](../../../../page/areas/README.md#chromatic-the-chromatic-in-the-emulators-place)).
`device_recording` (`backend/device/gateway/recording_rpcs.py`, studio profile only) stores what it records as a
clip among the game's captures (`backend/player/clips.py`) and reaches no device. `id` is the game's, or `demo`:
- `{ action: "prepare", id }` → `{ ok, hardware_enabled, instance? }`. With hardware tools on, the page keeps the
  returned `instance` for that connection. It identifies the game and its folder even if a replacement reuses the id.
- `{ action: "begin", id, instance, last30?, mac? }` → `{ ok, clip }`. For Last 30 s, `last30: true` limits playback to the last
  half minute even when the first fragment starts earlier. The page sends `mac: true` when the Mac captured the
  clip, so playback accounts for the Chromatic's USB sound arriving 40 ms before its picture.
- `{ action: "append", id, instance, clip, at, data }` → `{ ok }` stores up to 1 MiB in base64 at its place in the recording.
  One whose answer was lost can be sent again.
- `{ action: "finish", id, clip }` → `{ ok, path }`, also when the clip was saved before.

It refuses with `BAD_PARAMS`, `NO_GAME`, `GAME_CHANGED` (a different instance), `HARDWARE_DISABLED` (all but `prepare` and `finish`), `OVER` (the recording
ended, a part is missing, or it is over 2 GiB), `BUSY` (it is being saved), `CHANGED` (the game or its captures changed
meanwhile), `NOTHING` (there is nothing to save) or `IO_ERROR`. The page asks again after `BUSY`, `CHANGED` and no
answer.

## Captures and save states

`captures` reads `<project>/captures/` (the player's screenshots and videos; [Captures](../../../../backend/library/README.md#captures)).
Save states are the engine's: `<project>/save-states/<build digest>/<sha256>.gbstate.json`, written by its web preview
(`engine/src/preview/web-preview-states.js`), at most 8 kept per build; no RPC reads them
([Save states](../../../../backend/library/README.md#save-states) has the fields).

## Presenting a game

`chromatic_present_game` `{ note?, unfinished?, project? }` is the agent's way to show a finished game. Authored
games need a verified direct build or a fresh official web export of the current sources (else `BUILD_FIRST`; with
`unfinished`, `freshness.intact_export` can accept an intact older export). Installed games play their own ROM.
Presenting requires approval from [the pipeline gate](build-workflow.md#the-pipeline-gate) (`unfinished` passes it) and a valid layout. An incomplete card
adds advisory `missing`, `problems` and `nextStep` to local success. Benchmark runs still refuse it with
`GAME_INFO_INCOMPLETE`. A game folder out of its layout gets `LAYOUT` with `nextStep` (`layout_check.check`'s problems, [The game folder](../../../../backend/game/README.md#the-game-folder)). Successful local delivery records the presentation and returns `{ ok, studio: { gameId, playerUrl,
title, note, presentedAt, buildConversation, preview? }, unfinished?: { request, notVerified[], notCurrent? }, organization? }`
(`organization`: the layout's `art/` warnings, `organization.check`, when there are any)
(`buildConversation`: the game's own Build conversation presented it, so the Build page plays it; `unfinished` when the
call gave it and the gate held or the export was not fresh: `notVerified` the gate's `reasons`, `notCurrent` why the
export is not the current sources). The library keeps `unfinished` with the presentation (`presented`,
`presentations`), and the Build page marks the build Unfinished; otherwise the desktop opens the emulator in a tab docked right of the chat. Builds
open nothing. Setting `live_player` ("Keep the playable copy current", default on) makes every successful
`rom_build` prepare Desktop playback. `player.mode: "direct"` reports verified direct playback from the canonical
ROM. Other supported player results use the official web export.
For a requested preview, `studio.preview` is true even when checks pass and the result omits
`unfinished`. The library keeps `preview` on both `presented` and `presentations` and preserves the previous
`lastDeliveredAt`. Build uses the flag to avoid saving an early frame as permanent shelf art.
