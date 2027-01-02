# Internal contract: names shared by backend, desktop page and skills

## Reference index

This page defines the shared names, feature events, routing rules and studio RPC table.
Use the following references for the full request and result shapes.

| Reference | Covers |
|---|---|
| [Setup and profile](setup.md) | `first_run`, `engines`, `status`, `plugin_setting`, `device_software`, `recorder`, `doctor`, `studio_profile` |
| [Maintenance](maintenance.md) | `install`, `remove_tools`, `reset_plan`, `reset`, `releases` and `page_art` |
| [Games and hardware](installed-games.md) | Downloaded games, delete, install on Chromatic, broker holds, test builds, saves, captures and `chromatic_present_game` |
| [Benchmark](benchmark.md) | Setup, saved prompts and lineups, running a batch, reading the results and keeping a game |
| [Build workflow](build-workflow.md) | `chromatic_c_check`, guided reviews and sound recordings, `chromatic_build_report` and the pipeline gate |
| [Playtesting](playtesting.md) | `chromatic_emulator_input_test`, `chromatic_emulator_trials`, `chromatic_playtest`, evidence, replay and recording retention |
| [Game data](game-data.md) | Publishing, build history, the game card and [the game object](game-data.md#the-game-object) |

## Declarations

Follow [Adding things](architecture.md#adding-things) for the change checklist. Keep the relevant reference,
the feature README and its tests together. `backend/features.py` lists features in registration order.
`collect` in `backend/hermes/declare.py` reads each feature's declarations afresh on registration.

- `rpc_files(feature)` finds `rpcs.py` and `*_rpcs.py` recursively. The feature's top-level `rpcs.py` (its
  `gateway/rpcs.py` when it has a gateway) comes first, then the other files in path order. A local `@rpc("name")` factory receives `ctx` and
  returns the handler `(params, **kwargs)`. Use a literal name. The handler returns `{ok, ...}` for success or failure.
  Re-exporting a factory does not register it twice.
- A feature's top-level `tools.py` (with `hooks.py`, `prompt.py` and `listeners.py`, in its `gateway/` when it has
  one: `declarations(feature)` in `backend/features.py`) supplies `TOOLS` as a sequence or a function returning one.
  For a plugin tool, add the schema, handler, `Tool` declaration and `skills/plugin.yaml` entry under `provides_tools`.
  The Build transcript takes its running and completed labels from `Tool.step_words`. `None` hides the step. The generator reads direct handlers.
  Context factories (`Tool.make`) supply the engine tools and are excluded.
  `page/pages/build/transcript/step-words.js` supplies the engine and Hermes labels.
- `hooks.py` supplies `HOOKS` or local `@hook` callbacks. `needs_ctx=True` marks a factory taking the plugin
  context. Hooks with the same name run in feature order and return the first non-`None` answer.
  Add a new hook name under `provides_hooks` in `skills/plugin.yaml`. A local `@on_studio_start` callback in a hooks or RPC module runs
  only in the named studio profile, even when development mode exposes agent tools in other profiles.
- `prompt.py` supplies `SECTIONS` and `SKILL_FOLDERS`. The plugin registers skills, tools, prompt sections
  and hooks only where `profiles.is_studio` allows them. For each studio skill, keep `description` on one
  line as a double-quoted JSON string of at most 60 characters. Match it in `SKILL_DESCRIPTIONS` in
  `backend/hermes/prompt.py` so the gateway detects index changes on reload. Registration tests check
  the two agree. Keep entry pages within 800 words and link to details by task.

Run `node tools/bundle/bundle.mjs` after changing declarations. `tools/bundle/rpc_names.py` uses the same
RPC discovery order and collects tool declarations to generate `page/core/rpc-names.js`,
`page/core/tool-words.js` and `backend/hermes/rpc_index.py`. Commit all three generated files and the rebuilt bundle with the change.

`backend/game/` owns one game on disk: its project, card, layout and release records. `backend/library/`
owns the registry of games, the shelf, game operations, RPCs and tools; installing, building, publishing and Install
on Chromatic own their records in their features' root halves. `backend/runs/` owns isolated Benchmark state and chat policy.
`backend/benchmark/` drives the Benchmark page. Import another feature through its front door.

## Identity

- Plugin id: `hermretro`. Display name: `hermretro`.
- Toolset: `chromatic`.
- Where things register (`backend/hermes/sdk.py` and the native entry): the tools, skills, hooks and the `hermretro.guide` prompt section only
  in the profile named `hermretro` (`profiles.is_studio` in `backend/system/profiles.py`; `HERMRETRO_EVERY_PROFILE=1` for plugin development);
  the page's RPCs in every profile the plugin is on. Registering in the `hermretro` profile also replaces a `SOUL.md`
  an earlier release shipped (`studio_profile.refresh_soul`: its hash is in `OLDER_SOULS`, every entry of
  `SHIPPED_SOULS` but the last; an edited one or a link is kept). A change to `profile/SOUL.md` adds its hash at the
  end of `SHIPPED_SOULS` (a test fails until it does; the update check fails when the hash of the SOUL it updates
  from, the newest release's or the tested dev base's, was dropped). Fresh creation installs the studio SOUL
  before publishing the profile and sets no `agent.max_turns` (Hermes then has no turn limit). Repair keeps any
  custom or missing SOUL. Repair and registering in the `hermretro` profile remove an `agent.max_turns` of exactly
  1000, which earlier releases seeded (`studio_settings.refresh_turn_limit`, `OLDER_TURN_LIMITS`); any other limit is
  the user's. The compaction cap `compression.threshold_tokens` (Hermes compacts at
  the lower of it and its ratio) is set to 300,000 (`COMPACT_AT_TOKENS`) where the profile's raw config has no such
  key or a value an earlier release set (`OLDER_COMPACT_AT`): by creation and repair, and by registering in the
  `hermretro` profile (`studio_settings.refresh_compaction_cap`), so a Studio-only or `hermes plugins update` gets it
  too. Any other value is the user's and is kept, an explicit `null` (the ratio alone decides) included.
  `agent.disabled_toolsets` is `DISABLED_TOOLSETS` (`code_execution` among them: one-shot chats refuse `execute_code`
  and the `chromatic_*` tools refuse calls from inside it; and `memory`: nothing is carried from one chat to the
  next; and `browser`: games are tried in hermretro's own emulator), set by creation, which records it in the profile's marker
  (`studio-profile.json`, `disabled_toolsets`), and by repair and once by registering where the profile still has
  exactly the list the marker records (`OLDER_DISABLED_TOOLSETS` for a marker without one;
  `studio_settings.refresh_disabled_toolsets` records the new one); any other list, or none, is the user's, and a
  repair that keeps it leaves the marker's record as it was. Repair also keeps an absolute `terminal.cwd`, there or
  not; one that is unset, not absolute or exactly the workspace the plugin gave (the marker's `workspace`, another
  path once the Hermes home moved, or the profile's own for a marker without one;
  `studio_settings.cwd_is_the_plugins`) gets the profile's `workspace` folder, which the marker then records. The finish answer's `disabled_toolsets` and `workspace` are the plugin's own, whichever
  the profile kept. Hermes loads saved notes into every chat whatever the toolsets, so `memory.memory_enabled` and
  `memory.user_profile_enabled` are set to false where the profile's raw config does not have them, by creation,
  repair and registering (`studio_settings.refresh_memory`, `MEMORY_OFF`); a value the user sets is theirs. The
  registration updates of the config (the cap, the list, memory and the turn limit, which Repair removes the same way)
  change only their own keys (`studio_settings._update_config`, through
  `api.write_profile_config_key`), never through a `config.yaml` link (it would write the linked profile's) and never
  over a change made meanwhile (read again just before the write; a changed or linked config keeps what it has).
  Checked by `tests/backend/setup/test_studio_profile.py`, `test_studio_soul.py`, `test_turn_limit.py`, `test_disabled_toolsets.py` and
  `tests/backend/hermes/test_registration.py`.
- After a context compaction (any kind but `prune_tool_results`), the chat's next tool result from the engine
  starts with `hermretroContext` unless a successful ROM build puts `buildRef` first for history matching.
  The context includes the project, the last build and its SHA-256, the live
  emulator session's ROM and frame, its recording (path, session id, branch, status). A bound main chat also gets
  its engine, mode, current stage and approved choices from the library. This read does not answer a review.
  The note asks for only the needed skills and schemas. It reflects the result that carries it
  (`backend/hermes/chat_state.py`, per process; the engine tool handler
  adds it, `results.encode`). Emulator state follows the tool and action: `emulator_run`, `emulator_status` and a
  checkpoint restore describe the whole session (no recording in them clears it), `emulator_replay` the ROM it was
  given, `emulator_recording` only `stop` or the live attempt, and `emulator_close` ends the session and leaves its
  recording stopped. A delegated subagent has a state of its own (`subagent_start`). Checked by
  `tests/backend/hermes/test_chat_state.py`.

## Events between backend features

Declared by the owning feature in its front door (`EVENTS`), emitted only by it, heard in other features'
`listeners.py` (`backend/system/events.py`). Failed listener imports can be retried. `emit` logs and counts failures.
Keep both and Delete load listeners before changing any files that those listeners need to follow.
A retry includes modules Python cached during the first attempt. A successful load fixes the listener
set. Keep both records undo callbacks only for completed transfers. A failed reversal reports `RECOVERY_NEEDED`.

A listener uses `@on("<feature>.<event>")` and accepts extra payload keys with `**_payload`. It runs in
the emitter's process and thread. Log with `host.logger` and publish shared state atomically on disk
under `paths.hermretro_home()` when another process needs it. Broker imports stay standard library only.
The broker never imports listeners or emits events. The gateway can emit when it observes a terminal broker operation, once per identifier
(for example, the install run id). When a payload changes, update the emitting call,
`EVENTS` with each key and type, this table, the affected listeners and their tests. An event keeps its name: a
gateway still running a released version after an update loads this version's listeners from disk on its first
event, so a renamed event goes unheard there. Another feature that announces one calls a function of the owner's
(`backend/library/gateway/announce.py`).

| Event | Payload | Emitted when | Heard by |
|---|---|---|---|
| `library.build_reported` | `game` (library id, str; `null` without a project), `assets` (absolute image paths, list of str) | `chromatic_build_report` accepted a build card (`backend/build/gateway/report_tools.py`, through `announce.build_reported`) | assets (keeps the shown images) |
| `library.game_deleted` | `id` (library id, str), `root` (its folder, str), `part` (`everything` or `source`, str) | Delete removed a game, or a downloaded game's source (`backend/library/gateway/deletion.py`) | history (removes the game's snapshots), assets (fences its images' kept versions) |
| `library.game_moved` | `old`, `new` (library ids, str), `old_root`, `new_root` (folders, str), `identity` (the game id it had, str or None), `on_undo` (registers a callback and arguments per completed move) | Keep both moved an edited copy to a new folder (`backend/install/gateway/install_swap.py`, through `announce.game_moved`). If any listener fails, completed transfers are undone in reverse order | history (moves the game's snapshots, labelled the remix's), assets (moves its images' kept versions, never a fenced folder's) |

## Tools and skills

- Tool names: every engine tool `X` in `engine/contract/tools.json` is exposed as `chromatic_X`
  (`project_select` → `chromatic_project_select`, `flash` → `chromatic_flash`), but those in
  `contracts.ENGINE_ONLY` (`emulator_smoke`, which only answers that goal checks were removed: a gateway of the
  release that had them, not yet restarted after an update, still calls it). Besides them, the
  plugin-owned tools that are not engine tools (not in the pinned manifest): `chromatic_studio_device_cli`,
  `chromatic_present_game` (shows the built game in the Studio emulator beside the chat; see
  `.agents/skills/hermretro-dev-page/references/player.md`), `chromatic_game_info` ([the game card](game-data.md)), `chromatic_playtest`
  ([replayed checks](playtesting.md)), `chromatic_build_report` ([the build card](build-workflow.md)),
  `chromatic_event_examples` (local GB Studio catalog for live Guided),
  `chromatic_plan_ask`, `chromatic_plan_review` and `chromatic_plan_progress` ([planning](build-workflow.md)) and
  `chromatic_game_publish` and `chromatic_game_contribute` ([publishing and contributions](game-data.md)).
- Skills are loaded as `skill_view("hermretro:<skill>")`:
  `setup`, `game-planning`, `game-design`, `game-development`, `c-game-development`, `engine-v2`, `from-scratch`, `game-delivery`, `pixel-art`, `rom-debugging`, `deployment`, `hermretro-game-uploading`.

Every plugin tool's failure is `{ ok: false, error, code, nextStep? }` (`tool_error(message, code, next_step)`):
`nextStep` says what the agent does about it, and `ADAPTER_ERROR` always has one. `chromatic_game_info`,
`chromatic_present_game` and `chromatic_build_report` act on the chat's own game: a library game is acted on only
from its own Build conversation. In a game's Build conversation a `project` naming another folder is refused with
`ONE_GAME_PER_CONVERSATION`; in a New Game conversation, one naming an existing game with `NEW_GAME_ONLY`, and a GB Studio creator in a C-only chat with `MADE_IN_C`.
ModRetro chooses GB Studio or standalone C at creation. The broker and registry check the descriptor and save
the matching profile. A fresh ModRetro Build It chat can also start with a single `sourcePath`
in its reserved source folder. The broker binds the game and saves its recipe before compiling.
Before creating a project, the chat can inspect a [user-attached ROM](installed-games.md#downloaded-games)
by passing its exact `attached/` handle to `chromatic_rom_inspect`. Only the owning chat may inspect those bytes.
Existing games keep their recorded workflow. Discovery and standalone `sourcePath` probes stay
in that game's folder. The broker reserves the two canonical game ROM names.
For a native field without a dedicated tool, `chromatic_project_resource` accepts a project-relative
resource path and requires the exact file revision for changes, including shared script and
prefab events. Use `dryRun` to validate a change without writing it.
A library game opened through another chat gets `GAME_CHAT_ONLY`. A game
with a Build conversation keeps it as its `chat` link whatever other chat touches it. An engine tool the broker cannot run answers
`UNAVAILABLE` with a `nextStep`; when another copy of the plugin's broker still runs games, it says whether one is
this chat's own (the plugin folder changed under it) or other chats'.

## Backend RPC (desktop → Python)

Called with `host.request('plugin.hermretro.<name>', params)`. RPC names are global and flat: one namespace,
`plugin.hermretro.<name>`, for every feature, with no feature or page prefix and no dots in `<name>` (`builds`,
not `history.builds`). One name is declared once across all features: the page-name generator
(`tools/bundle/rpc_names.py`) and `tests/backend/hermes/test_declare.py` fail on a second.
A disabled or missing backend answers JSON-RPC error `-32601`.
Which profile the page asks is chosen by what the handler reads, not by its feature: one reading the Build
conversations or the plugin data folder (`host.data_dir()`, one per profile: history snapshots, asset versions) is
called with `callStudioOnly` (the hermretro profile only: `build`, `builds`, `build_preview`, `build_review`, `build_restore`, `asset`, `asset_info`,
`asset_restore`, `assets`, and the downloaded games' `game_inspect`, `game_install`, `game_update`, `game_go_back`,
`game_check_updates`, `game_updates`, `game_jobs`, `game_share`, `game_share_setup`, `game_contributions`, which answer `NOT_STUDIO` in any other profile; the Benchmark RPCs use `page/pages/benchmark/target.js`); the others with `callStudio` or
`callBackend` (`page/core/backend.js`).
Use the generated `RPC_<NAME>` constants through `page/core/rpc.js`. Agent tool names that trigger
page actions live in `page/core/tools.js`.

## Studio pages (desktop) and their RPCs

`PAGES` in `page/pages/index.js` defines the navigation at `/hermretro`. Build opens by default
with one conversation per game. Games shows the library and opens New Game on Build. Emulator
uses a `SandboxedFrame`. The Benchmark flag enables the final tab. First-run setup uses `first_run`,
`status`, `doctor` and `studio_profile`.
See the [page skill](../../hermretro-dev-page/SKILL.md) for screen layouts and frame messages.
On failure handlers return `{ ok: false, error }`, often with a machine-readable `code`.

| RPC | Params | Result |
|---|---|---|
| `games` | none or `{ summary?: true, catalog?: true }` | `{ ok, games[], unavailable[], pending[], demo, device, gamesDir, recoveryFolders[] }`: the library (`<hermretro home>/library/games.json`, see `backend/system/paths.py`). Each game from `backend/library/shelf.py` includes the path-based `id`, `gameIdentity` (stable 32-hex game ID or null), `title, projectRoot, kind, state, rom: { path, sha256, size, builtAt } \| null, webExport, web: { sha256, builtAt, buildId? } \| null, thumb, cover` (whether `thumb` is the cover art), `card` ([game data](game-data.md), or null), `layout: { ok, problems[], warnings[] }` (the game folder's layout, `backend/game/layout_check.py`), `imported` (a remix), `published` (the game has a publish record, `backend/game/release.py`), `install: { local, origin, branch, subdir, identity, version, kind, source, url, ref, commit, mode, rom, romSha256, installedAt, edited, testBuild, buildAllowed } \| null` (where a game installed from a link came from, `backend/install/gateway/installs.py`; `romSha256` the ROM its install checked; `testBuild: { sha256, commit, matches, t } \| null`, the one build here of the commit installed of a game with its source; `buildAllowed`, the user's consent to build it; null for a game made here), `duplicateId` (the other library folders holding a game with this one's id, a folder copied by hand; null when none), `shell` (true for a game the bundled player plays, `backend/game/play.py`: an installed game, the edited copy kept of one, or a game written in C; `rom`, `webExport` and `web` describe the ROM it plays, and a game without its source has only its checked ROM: `state` `romChanged` and no `rom` when that ROM changed), `displayTitle, chat, session, error`; what each means: [`games` → library](../../hermretro-dev-page/references/player.md#games--library). |
| `game_build_status` | `{ id, summary?: true }` | `{ ok, game: { id, title, projectRoot, rom, webExport, web, state, section, source, imported, published, version, flash, chat, session, install }, device: { hardwareEnabled } }`: one game's artifacts and chat routing, with the same field shapes as `games` (chat title is null; `state` skips the source-age check, so it never says `changed`). `INVALID` for an invalid id, `NO_GAME` for an absent entry or project folder, `UNAVAILABLE` for a read failure. |
| `game_thumb` | `{ id, png }` | `{ ok }`: stores the first title screen for the shelf and preserves any existing thumbnail |
| `game_image` | `{ id, version }` | `{ ok, thumb, cover }`: the requested `imageVersion` of a registered game's artwork. `thumb` is a PNG data URL or null, and `cover` identifies validated cover art. `CHANGED` asks the caller to resolve the latest image version from its game. `INVALID`, `NO_GAME` and `UNAVAILABLE` describe invalid input, removal and a read failure. |
| `player` | `{ id? }` (none or `demo`: the demo cartridge) | `{ ok, url, romSha256, title, demo?, buildId?, builtAt?, skins, skin, previewEligible? }` on the loopback player server (`skins`: `{ id, name, swatch }` of each device skin; `skin`: the default). A direct frame adds `buildId` and `builtAt`. An eligible Build frame can request a live preview binding. |
| `player` | `{ id, desktopPreview: true }` | `{ ok, desktopPreview }` for an existing player. Only the owning ModRetro Build It conversation with a live matching export gets a private control binding. A missing match returns null. Keep it out of tool results and storage. |
| `skins_folder` | none | `{ ok, path }`: the user's skins folder (`<hermretro home>/skins`, made when missing) for the page to show in the file manager; `UNAVAILABLE` when it cannot be made. |
| `presentations` | `{ since?, cursorOnly? }` | `{ ok, now, presentations[] }`. Each record has `{ gameId, title, t, note, sessionId, conversationId, profile, thisProfile, buildConversation }` (for a game without its source, no `sessionId`, `conversationId` or `buildConversation`: it has no chat). With `cursorOnly: true`, returns the backend time and an empty list without reading the library. |
| `captures` | `{ id }` | `{ ok, instance, epoch, captures[] }` lists the game’s screenshots, videos and GIFs. The epoch changes when captures are reset. |
| `capture_image` | `{ id, png, kind?, instance? }` or `{ id, gif, instance, epoch }` | `{ ok, path }` saves a frame for Ask Hermes / annotate. Chromatic frames carry the instance from `device_recording`, including Ask Hermes. A screenshot also sets `kind: "screenshot"`. A GIF carries the instance and epoch from the listing that supplied the recording. |
| `builds` | `{ game, stored?, evidenceOnly? }` or `{ game, checkRef }` | `{ ok, builds[], canReview? }` newest first for [build history](game-data.md), omitting preview metadata for `evidenceOnly`. With `checkRef` returns `{ ok, kept, current: { ref, sha256 } or null }`. Unknown games return `NO_GAME` |
| `build_preview` | `{ game, id, buildRef }` or `{ release }` | `{ ok, url, romSha256, release }` for the requested guest ROM, or `NO_GAME` / `UNAVAILABLE`. Closing that preview with its separate handle returns `{ ok }`, including repeated closes |
| `build_review` | `{ game, id, buildRef? }` | `{ ok, changed, removed, review }` counts affected files without modifying the project |
| `build_restore` | `{ game, id, buildRef?, buildAt?, review? }` | `{ ok: true, restored, backup, changed, removed }`. A stale review returns `CHANGED` before writing. `PARTIAL` returns `ok: false`, the same IDs and counts, `backupAt` and `problems`. Preflight errors are `NO_GAME`, `NO_SOURCE` (a game without its source), `MISSING`, `INVALID_SNAPSHOT`, `TOO_LARGE` and `BACKUP_FAILED`. |

| `game_inspect` | `{ previewLink, account?: login }`, `accounts`, `chunk` / `files` / `discard` with `requestId`, `romChunk` / `romAttach` / `romDiscard` with `requestId` and `storedId`, or `buildPreview` with `id` | `romAttach` returns `{ ok, romPath, sizeBytes, sha256 }`. Other actions acknowledge a transfer or return a game or build preview synchronously (the page waits up to 660 s) with `{ ok, source, commit, title, id, version, format, author, licence, mode, modes, containsCode, rom, cover, readme, problems, warnings, needsBuildConsent, plugins, alreadyInstalled, conflict }` ([downloaded games](installed-games.md#downloaded-games)). |
| `game_install` | `{ requestId, reviewedSource, commit, mode, title, identity, holder?, reviewedMode?, choice?, expect?, conflict? }`, or actions `build`, `remix`, `cancel` | `{ ok, job }`: installs exactly `commit` of `reviewedSource` as `mode` (`game` or `game+source`); with `holder` (a library id) a reviewed update of that game; with `conflict` the user's choice about the same game from another source ([downloaded games](installed-games.md#downloaded-games)). |
| `game_update` | `{ requestId, updateId, choice?, expect?, repair? }` | `{ ok, job }`: the game's update (its branch's tip), or with `repair` its Reinstall. |
| `game_go_back` | `{ requestId, id, choice?, expect? }` | `{ ok, job }`: the previous version kept for Go back in place of the game. |
| `game_check_updates` (previous page: `game_updates`) | `{}` | `{ ok, checking }`: starts the update check of the downloaded games that are due. |
| `game_contributions` | `{ id, action?, local?, account?, requestId?, review?, event? }` | Status returns PRs, history, events and the current review. When the branch has the approved commit but the PR still shows its parent, the confirm job carries `{ ok: true, pending: true }` in `job.result` and status sets `awaitingConfirmation` until reconciliation. Only status with `local: true` accepts an optional `account` for that comparison. A failed comparison returns `comparisonError` and, when available, `comparisonCode`. The watch status can report an `error` alongside a successful file comparison. Confirm, test and refresh start jobs. Pause, resume, ack, connected and dismiss update local state. |
| `game_share` | `{ id, kind: export or publish, action: review or confirm or cancel, requestId?, review?, ...options }` | Review returns the [package and destination](game-data.md) and a single-use review key when ready. Confirm starts a job. Cancel takes its request ID. |
| `game_share` (management) | `{id, commit?, action: saveCard, changeVisibility or unlink, ...options}` | [Local card edits, a confirmed visibility change or a repository the game can no longer use](game-data.md). |
| `game_share` (Discover) | `{game, action: discoverCheck, discoverGallery, discoverSubmit, discoverStatus or discoverWithdraw, account?, commit?, rights?, number?}` | [Check, submit a published listing, read feedback or withdraw](../../../../backend/publish/README.md#discover-submissions). `discoverGallery` requires the account and published commit and returns that commit, listing metadata and ordered screenshots. |
| `game_share_setup` | `{ action: status, installGit, installCli, signIn, signInStatus or cancelSignIn, id?, requestId?, signIn? }` | Status reports Git, GitHub CLI, available accounts and installer. Installation starts a job. Status includes the CLI sign-in command. Only active CLI accounts are offered. `signIn` answers `{ ok, signedIn: true }` for an active account, else `{ ok, signIn: handle }`. `signInStatus` with that `signIn` answers `{ ok, state: waiting, code?, url? }`, `{ ok, state: done or failed, plainText }` or `{ ok, state: gone }`. |
| `game_jobs` | `{ ids? }` | `{ ok, jobs: [JOB] }`: the jobs this gateway knows (those named in `ids`), newest first. |
| `game_delete` | `{ action: "plan", id }` or `{ action: "delete", requestId, id, part, revision }` | The plan, or `{ ok, job }` (kind `delete`), see [Delete](installed-games.md#delete). |
| `device_install` | `{ action, ... }` | [Install on Chromatic](installed-games.md#install-on-chromatic). |
| `device_recording` | `{ action, ... }` | [Recording the Chromatic](installed-games.md#recording-the-chromatic). |

`games` can include an empty `games` array in an error reply. Only `ok: true` supplies shelf and ownership data.
`unavailable` lists the registered game IDs the shelf could not read, and a registered game whose folder is away while
a job changes it (it is not removed).
`recoveryFolders` lists absolute paths for interrupted changes the studio could not resolve before reading
the library. Other profiles leave recovery to the studio and return an empty list.
Each public pending record has `storedId`, `name` (up to 120 characters or null), `createdAt`
(finite seconds or null), `exists`, and `stages` (as a game's `stages`, null unless it is a Guided one).
The `build` [prepare action](build-workflow.md#before-a-build-conversation) waits for an active default plugin install before creating or resuming a session.
The `build` start reply includes `pending.storedId`, `pending.name`, and the registry's `pending.createdAt` before Desktop sends the first message.
The pending record captures the default engine for new games as `engine` and the project format as `kind`.
ModRetro uses GB Studio with optional local extensions. HermRetro, the private V2 and V3 choices and From Scratch use GBDK C.
The HermRetro choices support editable components. V2 and V3 each have a runtime and bare C foundation.
V3 supports native game plugins. A project file alone cannot enable runtime tools.
The broker reads the saved choice and supplies `hermretro/runtime` for creation, build, compile checks and steps.
The development default applies to new chats. A record without an engine uses its format, defaulting to GB Studio.
Every later turn and the broker read the record. While the
record is pending, a second start of the same conversation returns it unchanged, without reading the switch.
A studio chat with no game and no pending record (Hermes's own chat window, a messaging gateway) reads the switch the
same way on its first turn and keeps the kind for that chat (`chatKinds`); a benchmark run's chat and a subagent's keep
none. Each engine gets its own project creation and authoring rules on every turn. The system guidance is shared.
`game_build_status` also returns `UNAVAILABLE` if an existing web export's ROM cannot be read.

Desktop calls both readers with `summary: true`. The shelf summary supplies `imageVersion` (a version string or null) in
place of `thumb`, and keeps the display card fields `title, tagline, description, genres, controls, complete, hasCover`. Its cover flags are
provisional until `game_image` validates the image. Both summary readers include only `commit, mode, update, previous,
repair` under `install`. The selected game summary also supplies `imageVersion, displayTitle, job, deviceOp` and confirms registration with the
broker when needed. It returns `UNAVAILABLE` while a job has the folder away or artwork metadata cannot be read.
When its folder or registry entry is missing, the studio checks for an interrupted install change before
confirming removal. A healthy game bypasses recovery on every emulator poll.
It marks confirmed `NO_GAME` with `summary: true`. The full shapes above remain available by omitting the option.

### V3 game plugins

For a V3 game the component tools handle packages in `assets/plugins/`. Search and inspect return
summaries and settings. Add accepts ids, explicit versions or `new:local.name` for a scaffold.
Validate previews dependencies, save takes a name and writes an immutable personal version, and
remove requires an inactive unchanged copy. Inventory keeps its file search. The project script
converts selected packages to native code. A normal build checks the lock and generated inputs
without running any project scripts. Bare C remains available.
