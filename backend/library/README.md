# backend/library

The studio's game library: the Games page, the game tools, jobs, game workers and Delete. All of it needs Hermes and sits in `gateway/`; the root half is its front door. Shared registry and project code lives in backend/catalog.

## What it adds

- RPCs (`gateway/rpcs.py`): `games`, `game_build_status`, `game_image`, `game_thumb`, `presentations` (the
  player/captures/skins RPCs live in `backend/player/rpcs.py`); and, the studio profile only, `game_delete`
  (`gateway/delete_rpcs.py`). What the studio-only RPCs of the Games page share (the profile check, the params, a job
  under a request id) is `gateway/studio_rpcs.py`, the jobs themselves `gateway/jobs.py`.
- Tools (`gateway/tools.py`): `chromatic_present_game`, `chromatic_game_info`.
- Hooks (`gateway/hooks.py`): `pre_llm_call` — `make_chat_context` tells a studio chat with no game the kind of game it
  makes (the creator and rules for either kind). `game_context` builds the Build conversation's context, which
  contributions declares with its guidance for a downloaded game's source (`backend/contributions/hooks.py`): it tells a
  game's Build conversation which game it works on and the rules of its kind (`workflow.KIND_RULES`, by
  `project.written_in_c`), a New Game conversation how to start the kind its pending record names
  (`bindings.NEW_PROJECT`), and a Plan first game's where its planning session is (it also notes the user's answer
  there); `post_compaction` — a conversation that moved into a new session keeps its game or New Game record and its
  kept kind there (`note_alias`), before that session's first turn; `pre_tool_call` — blocks Hermes's `write_file` and
  `patch` (`gateway/file_guard.py`) from writing into a game's `.hermretro/` (wherever a link takes it), into a library
  game's folder from any chat but that game's own conversation, and into a game without its source
  (`ownership.editable`: an install without its source). The game is the deepest library folder holding the path,
  matched by file-system identity (`backend/catalog/ownership.py`); `..` is read both by spelling and through links; a
  patch is read with Hermes's V4A grammar, a delete or move by its directory entry. Relative and `~` paths are refused
  (Hermes reads them against the chat's own working folder, which is not plugin API), and so is every write while
  `games.json` cannot be read. A terminal command is not parsed, so a shell command is not checked.
- Events emitted: `library.build_reported` (`game`: the game's id, `None` when the chat has no project; `assets`: the
  images the card shows, which assets keeps), `library.game_moved` (an installed game's edited copy moved to its own
  folder, Keep both; `old`, `new`: its library ids), `library.game_deleted` (Delete removed a game or its source; `id`,
  `root`, `part`). Build and install announce the first two through `gateway/announce.py`, so their names stay
  those a released gateway emits while it loads this version's listeners. Listens to: none.

## Front door

The library owns game operations, RPCs, tools and the `library.*` events. `backend.library` exports nothing.
`backend.library.gateway` exports what the features above it use: the studio RPC helpers (`answered`,
`answered_with_ctx`, `bad`, `broadcast`, `game_param`, `game_root`, `registered_root`, `request_id`, `started`), the
errors (`DeleteError`, `InstallError`, `JobError`), `game_context`, and the modules `announce`, `delete_rpcs`,
`deletion`, `game_workers` and `jobs`, each with its own `__all__`.
Shared registry, project and installation operations come from [the catalog](../catalog/README.md#front-door).
Benchmark storage and chat policy come from [runs](../runs/README.md).

## Tests

`tests/backend/library/`.

Read-only paths use `host.try_connect` to reach an already running broker. The tests use
`FakeBrokerClient` from `tests/support.py` and guard against starting the broker or invoking the engine.

## Keeping a game made elsewhere

`backend/catalog/keep.py`, `keep_project(source, where, title, build=None, origin=None)`: a project folder that is not the library's (a benchmark
run's game) becomes one of the user's own games. The caller hands over the folder as an open descriptor it reached
through no link. The folder was written by a model, so the copy trusts nothing in it: every folder and file is
opened from its parent's descriptor without following a link, only plain files with one name are copied (a link, a
hard link, a pipe or a device is `NOT_PLAIN`), and the whole is held to an installed game's limits (`TOO_BIG`;
`TOO_MANY`, which counts folders as well as files, as they are listed; `TOO_DEEP` past 24 folders). The agent's playtest
recordings and other evidence (`artifacts/`, `LEFT_OUT`) are left out, neither read nor counted: nothing a kept game plays
or shows reads them, and its playtest state reads as it did in the run (`chromatic_playtest` replays no check whose
recording is gone: it keeps its result). The copy is made in a staging folder of the games folder under
`changes_open()` (never during a factory reset), must hold a project file (`NO_PROJECT`), loses any record of an
install or a publish, gets what every game of the library has (`layout.ensure`) and is moved into place whole under
a free folder name. The caller may name where the project came from (`origin`, kept with the copy as
`.hermretro/kept-from.json`, never taken from the source; `kept_from(root)` reads it): a keep asked again with the
same origin answers the copy the earlier one made, found by that record whatever game id the copy was given, and
makes no second one. A game whose id the library already holds otherwise is `ALREADY_KEPT`.
It is then registered with the build record the caller gave, its paths moved to the copy; a copy the registry could
not take is removed again (`NOT_KEPT`). A keep that fails leaves nothing in the games folder.
Tests: `test_keep.py`.

## Captures

Screenshots and videos saved from the player live in `<project>/captures/` (the demo cartridge's in `<library>/captures/demo`): `captures_dir(root, game_id)` and `list_captures(root, game_id)` in `backend/player/captures.py` name the folder and list its media files newest first as `{id, path, kind, createdAt, file}` (`kind` from the `.json` sidecar, else `screenshot` for a PNG and `video` otherwise; `createdAt` an ISO time; there is no size field: `stat` the `path`). The `captures` RPC (`backend/player/rpcs.py`) reads them through `captures.list_captures` and answers `{path, kind, createdAt, url}` for each. The `capture_image` RPC (`backend/player/rpcs.py`) stages an annotation PNG through `captures.save_capture`. The player server's `codex-captures` POST streams into its own stage. Both call `publish_capture` to save the media and sidecar.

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
- a tool: its schema, handler and `Tool(...)` entry in `gateway/tools.py`. A tool that acts on the current game takes the project from `tool_args.tool_project(tool, args, kwargs)` (the `project` argument, else this chat's; a game's Build conversation gets only its own game), answers failures with `tool_args.tool_error(message, code, next_step)` (the next step tells the agent what to do) and reads the library with `host.registry()` (`from ..hermes import host`, looked up at call time so tests can patch it). Import `tool_error` and `tool_project` from `backend/hermes/tool_args.py`, never from `gateway/tools.py`.
- a game in a test: `make_library_game(isolated_home(self), "<name>")` (`tests/support.py`) is ready to present (a
  ROM, a fresh web copy, a complete card); `web=False` gives one with no playable copy, `card=False` one with no card
  (`built=False` drops only the native ROM), and it answers `(game id, root)` either way
  (`tests/backend/library/test_library_fixture.py`). Pictures for the Assets panel: `add_images(root, count)` writes
  real PNGs into `<root>/assets/sprites/` (`folder="backgrounds"` etc.), as `tests/backend/assets/test_asset_list_limit.py` does.
- splitting `gateway/tools.py` past 400 lines: each `<name>_tools.py` holds its schemas, handlers and its own `TOOLS = (Tool(...), ...)`, and `gateway/tools.py` takes them in with `from . import game_tools`. The `TOOLS` order is the order Hermes registers them in: existing tools moved out keep their places (put `*game_tools.TOOLS` where the moved `Tool(...)` entries were: moving `chromatic_game_info` gives `TOOLS = (Tool(PRESENT_TOOL, ...), *game_tools.TOOLS, Tool(BUILD_REPORT_TOOL, ...))`), and a new tool goes last. A tool module imports `tool_error` and `tool_project` from `backend/hermes/tool_args.py`; a name a handler still uses is imported in the module that uses it. Patch dependencies in the module that defines the handler (for example, `mock.patch.object(game_tools, "emit")`).
- a field in the games RPC answer: `describe` (`backend/catalog/shelf.py`), the key set pinned by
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
system trash (`backend/system/trash.py`; the plan's probe makes no trash folder); there is no permanent delete, and a
game outside the games folder or reached through a link, its previous version's too (`OUTSIDE_GAMES`), one holding
another (`NESTED_GAME`) or one with no usable trash (`NO_TRASH`) is refused.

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

