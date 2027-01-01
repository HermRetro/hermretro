# backend/library

The studio's game library. Its root half, which the broker loads, is the registry of games (`games.py`, stored by
`registry_store.py`), what the broker records of a game's calls and builds (`observe.py`, `build_record.py` and `guided.py` for live activity and playable offers), the
shelf's entries (`shelf.py`) and the Build conversation's binding (`bindings.py`). The Games page, the game tools, jobs,
game workers and Delete need Hermes and sit in `gateway/`. One game on disk is [game](../game/README.md).

## What it adds

- RPCs (`gateway/rpcs.py`): `games`, `game_build_status`, `game_image`, `game_thumb`, `presentations` (the
  player/captures/skins RPCs live in `backend/player/rpcs.py`); and, the studio profile only, `game_delete`
  (`gateway/delete_rpcs.py`). What the studio-only RPCs of the Games page share (the profile check, the params, a job
  under a request id) is `gateway/studio_rpcs.py`, the jobs themselves `gateway/jobs.py`.
- Tools (`gateway/tools.py`): `chromatic_present_game` (`gateway/present.py`), `chromatic_game_info`, `chromatic_project_script`.
- Hooks (`gateway/hooks.py`): `pre_llm_call` — `make_chat_context` tells a studio chat with no game the kind of game it
  makes (the creator and rules for either kind). `game_context` builds the Build conversation's context, which
  contributions declares with its guidance for a downloaded game's source (`backend/contributions/hooks.py`): it tells a
  game's Build conversation which game it works on and the rules of its engine
  (`workflow.rules`), a New Game conversation how to start the kind its pending record names
  (`new_project` in `backend/system/engines.py`), and the current stage of a Guided game (it also notes the user's answer
  there); `post_compaction` — a conversation that moved into a new session keeps its game or New Game record and its
  kept kind there (`note_alias`), before that session's first turn; `pre_tool_call` — blocks Hermes's `write_file` and
  `patch` (`file_guard.py` parses the request and `write_guard.py` checks each destination) from writing into a game's `.hermretro/` (wherever a link takes it), into a library
  game's folder from any chat but that game's own conversation, and into a game without its source
  (`ownership.editable`: an install without its source). The game is the deepest library folder holding the path,
  matched by file-system identity (`backend/game/ownership.py`); `..` is read both by spelling and through links; a
  patch is read with Hermes's V4A grammar, a delete or move by its directory entry. Relative and `~` paths are refused
  (Hermes reads them against the chat's own working folder, which is not plugin API), and so is every write while
  `games.json` cannot be read. The game root's `build/`, `LICENSE` and `game.json` are managed.
  Write `FIRST-BUILD.md` only at the bound project's `docs/game/` after creation. A benchmark uses its run destination.
  The hook checks direct GB Studio resource paths in file tools, including reads, and common literal terminal
  commands for raw resources, inline Python, heredocs and recursive removal. Literal absolute output paths
  after `>` or `>>` go through the same file checks. These checks guide agents.
  They do not confine shell access, expand variables or inspect script contents.
- Events emitted: `library.build_reported` (`game`: the game's id, `None` when the chat has no project; `assets`: the
  images the card shows, which assets keeps), `library.game_moved` (an installed game's edited copy moved to its own
  folder, Keep both; `old`, `new`: its library ids), `library.game_deleted` (Delete removed a game or its source; `id`,
  `root`, `part`). Build and install announce the first two through `gateway/announce.py`, so their names stay
  those a released gateway emits while it loads this version's listeners. Listens to: none.

## Front door

The library owns game operations, RPCs, tools and the `library.*` events. `backend.library` exports the registry
(`Registry`, and `reset_places`: the library's thumbnails, saves and update cache, for the factory
reset), the component hints (`brief_hint`, `opening_hint`, `mechanic_hint`), the Build binding (`bindings`, with its own `__all__`,
`BindingError`, `public_session`), engine access (`Access`, `engine_access`, `compatible_engine`, `workspace`),
pinned file operations (`read_source`, `write_source`, `remove_source`) and the
art toolkit's owned paths (`COMPONENT_ART_FILES`) for benchmark measurements.
`backend.library.gateway` exports what the features above it use: the studio RPC helpers (`answered`,
`answered_with_ctx`, `bad`, `broadcast`, `game_param`, `game_root`, `registered_root`, `request_id`, `started`), the
errors (`DeleteError`, `InstallError`, `JobError`), `game_context`, and the modules `announce`, `delete_rpcs`,
`deletion`, `game_workers` and `jobs`, each with its own `__all__`.
One game's files and records come from [game](../game/README.md#front-door).
Benchmark storage and chat policy come from [runs](../runs/README.md).

## Tests

`tests/backend/library/`.

Read-only paths use `host.try_connect` to reach an already running broker. The tests use
`FakeBrokerClient` from `tests/support.py` and guard against starting the broker or invoking the engine.

## games.json

`<hermretro home>/library/games.json` (`paths.library_dir()`, `HERMRETRO_LIBRARY_DIR` overrides; `Registry`), written under `games.lock` and replaced atomically. Unknown top-level keys are kept. Times are Unix seconds (floats). An absent file starts an empty registry. A read or parse failure prevents replacement.

- `version`: `1`.
- `games`: game id (`game_id(root)`: the first 12 hex digits of SHA-1 over the real project path; `valid_id` accepts exactly that) → entry:
  - `id`, `projectRoot` (the real path), `title` (the project file's `name`: the `.gbsproj`'s, or `gbdk.json`'s for a game written in C; else the web export's, else the folder name), `kind` (`gbstudio` with a `.gbsproj`, else `gbdk`: a game written in C, or a folder with neither).
  - `addedAt`: when the library first recorded the game. Never changes.
  - `updatedAt`: the last time the library recorded something about the game: the broker saw it created or selected (`project_create`, `project_create_blank`, `project_select`), built (`rom_build`) or exported (`web_preview` open), or `chromatic_present_game` showed it (`Registry.upsert` and `Registry.present`; each `games` RPC also adds projects the running broker has selected that the library lacks, setting it only for those). Binding a conversation, editing the game card or a thumbnail does not change it. The Games page lists games newest `updatedAt` first: this is what "recent" means. Nothing records when the user opened a game.
  - `chat`: `{conversationId, sessionId, profile}` of the chat that last selected, created (with `select`), built, exported or presented it (the seeded entries carry only `sessionId`).
  - V3 also keeps a bounded summary of recorded check names and their outcomes under `lastBuild.verification`. Project inspection compares the ROM, source and route hashes before showing previous outcomes. Delivery still requires its own evidence.
  - `lastBuild`: the last `rom_build` the broker saw: `{t, ok, rom (path or null), sha256 (or null), error (`games.ERROR_CHARS`, 240, characters at most, or null), sources?}` (`sources`: after a successful build, `freshness.source_digest` of the sources the broker took before it started, kept only when they are the same when it ends; for a game written in C, the digest the engine reports of the files it compiled, `BUILD_SOURCES`, which the broker takes off the result; `pipeline.rom_state` compares it with the current one and never passes a build without it).
    With the live-player preference on, a successful build using the supported stock GB Studio compiler also
    records a private `directPlayer` receipt when its effective settings are supported. It binds the selected
    descriptor, source revision, canonical output and ROM digest to its player config. A fresh direct build takes
    precedence over an older export. Unsupported settings use `web_preview`, which remains available explicitly.
  - `lastWebExport`: `{t, sources}` of the last successful `web_preview` open into the game's own `build/web` (the engine may reuse an export without rewriting it); `sources` is `freshness.source_digest` of the game's sources (`freshness.source_files`) at that moment, which `export_freshness` compares with the current one. When the exporter keeps the compiler's own batteryless-safe ROM, the record also binds that ROM's digest to the source snapshot.
  - `presented` records the latest `chromatic_present_game` as `{t, note, preview?, unfinished?}`. The note may be null.
    Every requested preview carries `preview: true` and `unfinished` with `{request, notVerified[], notCurrent?}`.
    When all checks passed, `notVerified` is empty. Older previews may have only the preview flag.
  - `lastDeliveredAt` records the time of the latest presentation without a preview request or unfinished checks.
    A later preview leaves it intact. Older games use the last presentation when it has no preview or unfinished
    marker and Build It has no explicit record that delivery is pending. Older verified previews can look like deliveries.
  - `firstBuildDelivered`: Build It keeps the approved list active through early previews, even ones that pass all
    checks. The first normal presentation sets this to true permanently for that game. Older entries use the last
    presentation. An unfinished one cannot establish whether there was an earlier delivery.
  - `mode` (`build_it` or `guided`) follows the game across chat changes. Older records keep the
    `initialPlan` flag or the session's `plan`. A review ending never changes the mode. Only the run
    store can identify an unattended benchmark. Game files cannot select a mode.
  - `stages` holds the [Guided session](../../.agents/skills/hermretro-dev-architecture/references/build-workflow.md).
    It moves from the pending record to the game and keeps the current review, decisions, history and preferences
    across delivery and changes of conversation. Absent for a game started without one.
  - `session`: the game's Build conversation, `{storedId, profile, createdAt, aliases, plan?, edit?}` (`aliases`:
    up to 16 later session ids of it, since compression rotates them (noted on each compaction and engine tool
    call), `plan`: true when it began with Guided,
    `edit`: true when Edit opened a game with no recorded New Game mode). Absent when the game has none.
  - `formerSessions`: the bindings it let go of (Stop editing, a replaced conversation), the newest 32, each
    `{storedId, profile, aliases, until}`; Delete deletes those chats too (`bindings.py`).
  - `identity`: the game's id (`.hermretro/identity.json`) when it was last recorded. A folder that holds another game
    now (one whose Delete stopped before its records) gets a new entry: it takes none of the old game's chats or builds
    (`Registry._entry_at`).
  A game without its source (`ownership.chat_allowed`) gets no `session` and no `chat`: `bind` refuses it
  (`NO_SOURCE`), the claims and the chat link take nothing for it; a binding an earlier hermretro made stays, hidden.
- `presentations`: the last 100 presentations, oldest first: `{gameId, t, note, title, sessionId, conversationId, profile, preview?, unfinished?}`.
- `pending`: pending builds, the Build page's New Game conversations whose project does not exist yet, stored id → `{storedId, profile, createdAt, name, plan, mode, kind, engine, stages?, sourceWorkspace?}`. The engine is captured once on start, then claimed with the game and its Guided session under the registry lock. The newest `games.MAX_PENDING` are kept.
- A game records its project format (`kind`) independently of its workflow (`engine`). ModRetro starts with `gbstudio` and keeps `modretro_c` for C games. HermRetro and From Scratch use the same `gbdk` format with `hermretro` and `gbdk` engines respectively. Legacy games use their format as their engine. An ambiguous project or conflicting record cannot authorize authoring.
- `chatKinds`: the kind of game a studio chat with no game and no pending record makes, stored id → `{storedId, profile, createdAt, kind, engine, mode, aliases, sourceWorkspace?}`: read from Engine on its first turn (`Registry.chat_kind`, from `pre_llm_call`; never for a benchmark run's chat or a subagent's) and kept, so the switch turned over later changes nothing for that chat; `aliases` as a `session`'s (`note_alias` adds the conversation id and later session ids). The broker reads it (`Registry.kept_kind`) to refuse a creator of the other kind. The newest `games.MAX_CHAT_KINDS` are kept; the factory reset drops those of deleted chats and keeps the others when it deletes Games (`Registry.forget_games`). Absent from registries written before it.

A new ModRetro Build It chat reserves a unique `sourceWorkspace` under the games folder. No folder is made
until a file tool writes a C file. The first `rom_build` with `sourcePath` checks the reservation and source,
creates `gbdk.json` with the exact `standaloneSource` and `colorMode`, and binds the conversation under the
registry lock (`standalone.py`). The path stays the game's `src/` folder. Rebuilding with no paths uses the
saved recipe. The chat's file access follows the selected game from then on.

In the studio profile, the `games` RPC checks for interrupted [game changes](../install/README.md#changing-an-installed-game)
before reading its snapshot. It reports any unresolved folders under `recoveryFolders`. An ordinary shelf read
with no interrupted change only contacts the broker if one is already running.

`Registry.load()["games"]` holds raw entries, including games whose folders are gone. The registry key determines
the game id used by the shelf, chat bindings, and thumbnails. The `games` RPC reads one snapshot for seeding,
the games, pending conversations, and chat ownership. It skips registered broker lane roots and rereads the
snapshot after attempting to register a missing root under lock. `Registry.library_listing()` returns the games
described through `shelf.describe` in descending `updatedAt` order and the IDs of unreadable entries.
Desktop's Games page asks for `games {summary: true, catalog: true}`. It checks the first few builds per section
and can defer checks for later native builds until Play or Install. Desktop requests versioned artwork through
`game_image` when a cartridge enters the viewport. The emulator checks only its game through
`game_build_status {id, summary: true}`. If it reopens before the shelf and its game folder or registry
entry is missing, the studio checks for interrupted changes before deciding the game is gone.
These reads use the current file metadata to recheck the card, ROM and artwork when they change. The full calls
still supply exact install edit information, and install changes verify the files when they run.
The build status reads the build files and chat link, while shelf descriptions also inspect source timestamps and
card files. Fresh direct playback sets `webExport` and supplies `web.buildId` alongside `web.sha256`. The
`player` RPC returns the same build ID, which can change when a rebuild updates settings while keeping the ROM
hash. A recorded native ROM path that cannot be read does not invalidate a healthy web ROM. The shelf keeps a
game whose web ROM cannot be read, with `web: null`, and `game_build_status` reports `UNAVAILABLE` if the export
exists but its ROM cannot be read. Card display validation and image encoding share a cache based on the cover file's identity. Presentation
validates the current cover and checks for copies from `assets/` on every call.

## Captures

Screenshots and videos saved from the player live in `<project>/captures/` (the demo cartridge's in `<library>/captures/demo`): `captures_dir(root, game_id)` and `list_captures(root, game_id)` in `backend/player/captures.py` name the folder and list its media files newest first as `{id, path, kind, clip, createdAt, file}` (`kind` from the `.json` sidecar, else `screenshot` for a PNG and `video` otherwise; `clip` the recording of a Chromatic it was, or null; `createdAt` an ISO time; there is no size field: `stat` the `path`). The `captures` RPC (`backend/player/rpcs.py`) reads them through `captures.list_captures` and answers `{path, kind, createdAt, url}` for each. The `capture_image` RPC (`backend/player/rpcs.py`) stages an annotation, a screenshot or a GIF of a recording (`animation`) through `captures.save_capture`. The player server's `codex-captures` POST streams into its own stage. Both call `publish_capture` to save the media and sidecar.

## Save states

The player's save states live in `<project>/save-states/<build digest>/<id>.gbstate.json`, written by the engine's
web preview (`engine/src/preview/web-preview-states.js`, `PreviewStateStore`); the plugin only keeps them
out of source checks and snapshots (`project.NOT_SOURCE`, `backend/history/snapshots.py`). `<build digest>` is the
SHA-256 of the JSON `{romSha256, runtimeSha256, sourceRevision, cartridgeType}` (so each build has its own folder) and
`<id>` the SHA-256 of the file's canonical text. Each file is one JSON object (`engine/src/web-annotations/save-state.js`):
`format` (`codex-gb-studio-save-state`), `version` (`1`), `identity` (that build identity), `frame`, `createdAt` (an
ISO time), `title` (160 characters at most), and `state`, `framebuffer`, `sgbFramebuffer`, each `{encoding: "base64",
byteLength, sha256, data}` (1 MiB decoded at most). Each build keeps its newest 8 (`MAX_PREVIEW_STATES`; a save
prunes older ones) and refuses a save once its folder holds 64 entries.

## Project files

What the plugin reads from a GB Studio project (the engine writes them; `backend/assets/sprites.py` `_project_index` reads them for the Build page's assets):

- `<root>/project/scenes/<folder>/scene.gbsres`: one scene, a JSON object with its `name` and `id` (and `_index`, its order); its actors are `<root>/project/scenes/<folder>/actors/*.gbsres`.
- `<root>/project/settings.gbsres`: the project's settings (JSON).
- Captures (screenshots, recordings, the page's annotated images; the plugin writes these, not the engine): media files directly in `<root>/captures/`, listed newest first by `list_captures(root, game_id)` and saved through the shared publisher in `backend/player/captures.py`. The demo cartridge has no project, so its captures live in `<library>/captures/demo/`. `capture_root(game_id, host.game_root)` in `backend/player/captures.py` resolves the right `root` for any game id (None for an unknown game), as `backend/player/rpcs.py` and the player server do.
- `<root>/project/palettes/*.gbsres` (`id`, `colors`) and the sidecars `<root>/assets/sprites/*.gbsres` and `<root>/assets/backgrounds/*.gbsres` (`id`; the image is the same name without `.gbsres`).

## Adding here

Follow [Adding things](../../.agents/skills/hermretro-dev-architecture/references/architecture.md#adding-things) for changes to
RPCs, tools, hooks, events or listeners. Update the relevant [contract reference](../../.agents/skills/hermretro-dev-architecture/references/contract.md)
and this README with the tests.

An RPC about one game takes a `game` parameter and answers `NO_GAME` if `host.game_root` cannot find it.
The [event table](../../.agents/skills/hermretro-dev-architecture/references/contract.md#events-between-backend-features)
describes the library's payloads. For example, changing `library.build_reported` also affects
`backend/assets/listeners.py` and `tests/backend/build/test_build_report.py`.

- card state: `game_card.status(root, strict=True)` answers `{complete, missing, problems, cover}` and
  `game_card.next_step(missing)` the sentence telling the agent what to fill in. `game_card.scaffold(root, title)` writes a
  starter card (title only) when there is none; every other card change is saved by `game_card.update(root, fields,
  cover_source=..., build_sha=..., default_title=...)`, called only by `chromatic_game_info` (`gateway/tools.py`). Its result's `was_complete` is the strict completeness before
  the change: `result["status"]["complete"] and not result["was_complete"]` is the moment the card became complete.
- a tool: its schema, handler and `Tool(...)` entry in `gateway/tools.py`. A tool that acts on the current game takes the project from `tool_args.tool_project(tool, args, kwargs)` (the `project` argument, else this chat's; a game's Build conversation gets only its own game), answers failures with `tool_args.tool_error(message, code, next_step)` (the next step tells the agent what to do) and reads the library with `host.registry()` (`from ...hermes import host`, looked up at call time so tests can patch it). Import `tool_error` and `tool_project` from `backend/hermes/tool_args.py`, never from `gateway/tools.py`.
- a game in a test: `make_library_game(isolated_home(self), "<name>")` (`tests/support.py`) is ready to present (a
  ROM, a fresh web copy, a complete card); `web=False` gives one with no playable copy, `card=False` one with no card
  (`built=False` drops only the native ROM), and it answers `(game id, root)` either way
  (`tests/repo/test_library_fixture.py`). Pictures for the Assets panel: `add_images(root, count)` writes
  real PNGs into `<root>/assets/sprites/` (`folder="backgrounds"` etc.), as `tests/backend/assets/test_asset_list_limit.py` does.
- splitting `gateway/tools.py` past 400 lines: each `<name>_tools.py` holds its schemas, handlers and its own `TOOLS = (Tool(...), ...)`, and `gateway/tools.py` takes them in with `from . import game_tools`. The `TOOLS` order is the order Hermes registers them in: existing tools moved out keep their places (put `*game_tools.TOOLS` where the moved `Tool(...)` entries were: moving `chromatic_game_info` gives `TOOLS = (Tool(PRESENT_TOOL, ...), *game_tools.TOOLS)`), and a new tool goes last. A tool module imports `tool_error` and `tool_project` from `backend/hermes/tool_args.py`; a name a handler still uses is imported in the module that uses it. Patch dependencies in the module that defines the handler (for example, `mock.patch.object(game_tools, "game_card")`).
- a field in the games RPC answer: `describe` (`backend/library/shelf.py`), the key set pinned by
  `tests/backend/library/test_games.py` (its failure message names these places), the [games RPC table](../../.agents/skills/hermretro-dev-architecture/references/contract.md) and [game object](../../.agents/skills/hermretro-dev-architecture/references/game-data.md#the-game-object)
  and the `.agents/skills/hermretro-dev-page/references/player.md` games JSON. `gateway/rpcs.py` drops `updatedAt` before answering.

## Delete

`game_delete` (`gateway/delete_rpcs.py`, the logic `gateway/deletion.py`): `plan` says what each choice would do, `delete` runs one as
a job. A game of the user's own, or one downloaded alone, has one choice, everything; one downloaded with its source
has Game (its ROM: `build/game.gb[c]`, its symbols `build/game.gb[c].debug` and `build/web`), Source (its project
file and source folders; only with its
author's checksum, `rom.published`, and its checked ROM in place) and everything. Every choice also moves, first, the
previous version an installed game keeps for Go back, while no other library game is a copy of it (the same game id):
a copy's Delete leaves that, the update check's entry and the Chromatic records to the other. Everything goes to the
system trash for the selected files (`backend/system/trash.py`, the plan's probe makes no trash folder).
The associated private records are removed separately, including battery saves and backups for Everything.
A game outside the games folder or reached through a link, its previous version's too (`OUTSIDE_GAMES`), one holding
another (`NESTED_GAME`) or one with no usable trash (`NO_TRASH`) is refused.

The review covers the game tree and any owned previous version using file metadata without following links.
It also covers save and backup metadata, the installation and the exact chat targets. Overwrite compares
`filesRevision` with the original file comparison before using the plan. The commit rechecks the plan while
holding the save and capture lock and, for Everything, the games lock. Overwrite rechecks after registering
the replacement too. It excludes just the new copy from that review so a shared public id cannot hide the old
game's previous version. A changed review or a busy chat leaves both games in place.

The order: reserve the game (`game_workers.reserve`: `GAME_BUSY` while another change, an open chat or a page flash
holds it), check everything again (`CHANGED` when the game is not the planned one now; Source's checked ROM read again),
mark any cached reviews for removal, move the game files to the trash, remove its marked reviews, then the records
(`gateway/delete_records.py`; everything: `Registry.remove`, the update check's
entry, the Chromatic records (`device_records.forget`), then `library.game_deleted`, whose listeners remove the build
history and fence the image versions; Game: the recorded builds and `testBuild`; Source: `install.json` becomes a game
alone, `Registry.forget_game_chats`, then `library.game_deleted`; a failed step does not stop the others and ends the
job `DELETE_UNFINISHED`, naming it), then the chats, last (`gateway/delete_chats.py`: the current and former bindings, never
another game's or a pending one's, each conversation as Hermes's own reader says its delete reaches, each row deleted
by its exact id through `hermes sessions delete`, read again just before). A full delete keeps the games folder's lock
from its first move until its records are gone. A failed move or a stop leaves what moved in the trash and the rest in
place: the game's folder moves last, so its card stays and Delete runs again. If the cached reviews cannot be
marked, Delete returns `IO_ERROR` before moving the game. If the reviews cannot be removed after the moves, Delete
names them in `DELETE_UNFINISHED` and the cache retries their removal after the game's folder is gone.


### V3 plugins

`components/packages.py` reads project, built-in and local game packages. Discovery uses
`components/guidance.py` and reads metadata only. The studio's `components/plugin_contract.py` and
the portable converter both read the rules in `engine/examples/v3/assets/art/hermretro/compiler/api.json`.
The studio always uses its installed copy. `components/plugin_plan.py` resolves dependencies and
checks conflicts without writing. `components/game_plugins.py` checks the project's lock against
the last conversion and applies authorized changes with rollback. The explicit project script generates C and the lock in a staging area. The game includes
the source of every installed package. A build needs no personal catalog.
