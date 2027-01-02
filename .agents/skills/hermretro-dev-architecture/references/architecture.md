# How hermretro is built

hermretro is one Hermes plugin with two halves. The **agent half** (Python, `__init__.py` + `backend/`) gives
the agent the game-making tools; the **page half** (`desktop/plugin.js`, built from `page/`) is the
hermretro page in Hermes Desktop. The broker routes each conversation to its own engine worker. V3 and legacy workflows use the bundled MCP server under
`engine/`, started from ModRetro's 1.0.34 (how to read its changes: `engine/CHANGES.md`; what was left out:
`THIRD_PARTY_NOTICES.md`; the files: `engine/contract/manifest.json`).

```
Hermes gateway (one process, every profile)                 per user, ~/.hermes/hermretro/
 ├─ Hermes SDK           tools / skills / hooks / prompt     ├─ games/      the user's projects
 │   (only in the "hermretro" profile)  + page RPCs          ├─ library/    the Games shelf
 └─ backend/hermes/host  ── Unix socket ──►  broker ─────────┼─ .cache/    toolchain + pinned runtime
                                              (one per user) └─ run/       socket, token, lock, logs
                                               ├─ engine worker (Node) per conversation lane
                                               └─ player server (loopback) for the page's emulator
```

## Engine releases

Use the [Engine API v1 specification](../../../../backend/system/README.md#hermretro-engine-api-v1).
The host owns registration and targets in `backend/system/engine_api.py`, workflow permissions in
`backend/system/engines.py` and scoped guidance in `backend/hermes/authoring.py`. The local Original
ModRetro adapter runs the unmodified 1.0.35 server. `backend/broker/routing.py` selects the release for
a worker. A new adapter must pass the same library, scope, contract and restart checks.

The external interface is experimental. For a portable worker, declare the descriptor and typed
operations on a reviewed manifest. The broker owns open and the gateway checks each operation
against the chat's saved release. Follow `tests/backend/broker/test_portable.py` for a non-ROM
example and test that the sandbox denies network, private files and writes to engine files.
The shared Game Boy player uses `player/gb/`. Keep platform validation in
`backend/game/platforms.py` and keep development releases out of player selection.

## Map

Every folder in the repository.

| Folder | What it holds |
|---|---|
| `backend/` | Python backend, one folder per feature |
| `backend/system/` | Locations, file locking (`locks.py`), safe filesystem I/O (`safe_io.py`), and every Linux/macOS difference (stdlib only) |
| `backend/hermes/` | Everything that touches Hermes: tools, hooks, prompt, contracts, results, SQLite chat reads (`api_chats.py`) |
| `backend/toolchain/` | Stdlib-only toolchain provisioning, verified worker runtimes, install recovery, and first-run storage (shared by `broker/` and `setup/`) |
| `backend/broker/` | The per-user broker process and its engine workers, composed from collaborator classes (stdlib only) |
| `backend/setup/` | Setup page RPCs, first-run flow and removal, with `profile/` for the studio and `reset/` for factory reset |
| `backend/game/` | One game on disk: project files, the game card, the layout, releases, playback and saves |
| `backend/library/` | The game library: the registry, the shelf and the Build binding; the Games page's RPCs and jobs, the game tools and hooks, game workers and Delete (in `gateway/`) |
| `backend/install/` | Installing a game from a link or files: links, checks, locks, the previous version and the update check; its updates, going back and Keep both (in `gateway/`) |
| `backend/build/` | The Build page's planning, playtesting and build reports: the plan, test-plan checks, the build gate and recordings; their tools (in `gateway/`) |
| `backend/publish/` | Publishing a game to GitHub or a folder: `gh` and Git setup; the rest in `gateway/` |
| `backend/contributions/` | Contributing to a downloaded game: pull requests to its author, their reviews, syncing a merged release |
| `backend/device/` | Install on Chromatic from the Games page: which ROM may be flashed and the flash records; storing what the page records of a Chromatic; its RPCs in `gateway/` |
| `backend/assets/` | Game images for the Build page and their kept versions |
| `backend/history/` | Build history: a snapshot of a game after each build, and restoring one |
| `backend/runs/` | Benchmark storage, per-run registry routing and chat policy |
| `backend/benchmark/` | The Benchmark page, run tracking, startup recovery and keeping a run's game (`keep.py`) |
| `backend/player/` | The loopback server and RPCs (`player`, `skins_folder`, `captures`, `capture_image`) for the page's emulator, and a game's captures on disk |
| `page/` | Source of the Hermes Desktop page and the player frame script |
| `page/app/` | The page shell (registry, nav, page view, stylesheet) and the areas only it uses (`options/`, `reset/`) |
| `page/core/` | The plumbing pages, areas and the shell share (page events and slots, RPC names, backend calls, routing) |
| `page/areas/` | The studio-wide features pages use (games, models, player, chromatic, update, setup), each behind its `index.js` door |
| `page/pages/` | One folder per page, its tabs and areas inside |
| `page/shared/` | UI parts, styles, art and player helpers every page uses (imports nothing above it) |
| `page/frame/` | The script injected into the emulator frame |
| `page/backgrounds/` | What pages draw behind them, one folder each (`hermretro-dev-backgrounds`) |
| `desktop/` | Generated page bundle (plugin.js) that Hermes Desktop loads |
| `art/` | Static assets the backend sends the page (`page_art`) rather than the bundle carrying them: the cartridge, the Hermes bust, the provider logos (`art/providers/`) and the generated deferred stylesheet (`art/page.css`) |
| `player/` | The browser player served to the page, its device art and the generated frame script |
| `player/web/` | ModRetro's web player (vendored) |
| `player/skins/` | The emulator's device skins, one folder each (`skin.webp`, `skin.json`) (`hermretro-dev-skins`) |
| `engine/` | hermretro's engine, started from ModRetro's; changed in its `src/` modules (`src/entry.js` is the server's own); `dist/server.js` is built from them (`node tools/engine/bundle.mjs`) |
| `engine/CHANGES.md` | Where the engine came from and how to read hermretro's changes to it (`git log -- engine`); the engine has no version of its own |
| `engine/contract/` | The engine's tool contracts and file manifest; with `engine/CHANGES.md`, the record of the engine, outside its manifest and copies |
| `skills/` | Skills the plugin gives the agent |
| `skills/game-development/` | Building GB Studio games and finding tool cards |
| `skills/c-game-development/` | Building games in C with GBDK |
| `skills/deployment/` | Getting a game onto a Chromatic |
| `skills/game-planning/` | Planning documents and interactive reviews |
| `skills/game-design/` | Mechanics, difficulty, controls and progression |
| `skills/game-delivery/` | Game card, presentation and report |
| `skills/hermretro-game-uploading/` | Publishing a game to GitHub, step by step |
| `skills/pixel-art/` | Drawing sprites and backgrounds |
| `skills/rom-debugging/` | Finding faults in a built ROM |
| `skills/setup/` | Setting up the toolchain and device |
| `profile/` | Files for the hermretro studio profile |
| `tests/` | Tests, mirroring the code layout; support.py holds the shared temp-folder helpers |
| `tests/backend/` | Python unit tests, one folder per backend feature |
| `tests/page/` | Page tests in jsdom, each in the folder of `page/` whose behaviour it asserts; their harness and the browser preview |
| `tests/engine/` | The engine's tests, run with `node --test`, and Python tests of what it ships, in a folder per part of the engine (`build/`, `scripts/`, `contract/` ...) |
| `tests/tools/` | Tests of `tools/`, one folder per tool folder |
| `tests/repo/` | Repository-wide checks: names in lock step, version, file sizes, portability, documents |
| `tests/acceptance/` | The real-engine run through the broker |
| `tools/` | Developer tools; check.py runs every check |
| `tools/check/` | check.py's modules: its command line, one module per check, and their helpers |
| `tools/bundle/` | Builds page/ into the generated files and lints it (ESLint config and the boundary rules) |
| `tools/ci/` | Clean install, toolchain preparation and Hermes API checks used by CI |
| `tools/engine/` | Engine helpers: manifest, schema reconciliation (`--write`), the event catalog, the bundle built from the engine's modules (`bundle.mjs`) |
| `tools/debug/` | Debugging helpers for a running gateway |
| `tools/dev/` | The development loop against the local Hermes: live checkout, plugin reload, page watch and live preview (python tools/dev); a folder per tool it runs: `bench/` (the benchmark), `studio/` (the sandbox: a private Hermes with a scripted model and a headless browser), `mockup/` (mockups shot in the sandbox) |
| `tools/review/` | How a change is reviewed: the process, the rules, the review brief, and the code of `python tools/dev review` |
| `tools/npm/` | Unified pinned npm tools for page bundling, engine bundling, ESLint, acorn, and jsdom |
| `tools/py/` | Pinned Python tools for development only (ruff) and their settings |
| `.agents/skills/` | The development skills: how to work on hermretro (`.claude/skills` links here) |
| `.github/` | CI workflows, templates and community files |
| `.github/workflows/` | CI, integration and nightly workflows |
| `.github/actions/` | Shared workflow steps |
| `.github/ISSUE_TEMPLATE/` | Issue forms |

## The agent half

The backend is one folder per feature (`backend/features.py` lists them in registration order). Each feature
**declares** what it adds to Hermes in its own folder, **exposes** what other features may use in its front door
(`__init__.py`: `__all__`, and the events it emits in `EVENTS`), and **reacts** to other features in
`listeners.py`. `backend/system/` (the machine) and `backend/hermes/` (everything that touches Hermes) are shared
layers. Each feature's `README.md` lists its RPCs, tools, hooks and events.

| Feature | Declares | Front door / events |
|---|---|---|
| `backend/hermes/` | the engine tools (`tools.py`), `pre_tool_call` (hardware approvals), `subagent_start`, `subagent_stop`, `post_compaction` (where a chat stands after a compaction, `chat_state.py`, carried by the next engine result) (`hooks.py`), the skills and the `hermretro.guide` section (`prompt.py`) | features may import `api`, `declare`, `finite_chat`, `host`, `playtesting`, `results`, `tool_args` and `workflow` (its `__all__`): `host.py` (shared helpers: data folder, profile, library, the chat's project, broker client, and for a hook `tool_result_payload` and `library_game_for`), `declare.py`; `api.py` is the one door to Hermes (with `api_chats.py`, a profile's chats, whose names it answers) |
| `backend/toolchain/` | nothing (stdlib-only shared layer) | `install_progress`, `broker_python`, `download_bytes`, `seed_toolchain_cache`, `prepare_original`, `select_engine`, `hold_copy`, `prune_prepared_copies`, `first_run_store`, `check_game`, `player_runtime`, `provision`, `prepared_copies`, `recovery`, `progress`, `copy_lease`, `recorder` (each with `__all__`); no events |
| `backend/setup/` | RPCs `first_run`, `engines`, `status`, `plugin_setting`, `doctor`, `studio_profile`, `install`, `remove_tools`, `releases`, `page_art`, `device_software` (`rpcs.py`), `recorder` (`recorder_rpcs.py`), `reset_plan`, `reset` (`reset/rpcs.py`); tool `chromatic_studio_device_cli`; `pre_tool_call` (the CLI download's approval); `@on_studio_start` (`hooks.py`) | nothing (`__all__ = []`); no events |
| `backend/game/` | no registrations | one game on disk: `descriptors`, `project`, `layout`, `game_card`, `release`, `play` and the rest (each with `__all__`); `file_sha256`, `game_id`, `valid_id`, `game_project_file`, `BUILD_SOURCES`, `DIRECT_PLAYER_RECEIPT`, `GIF_MAGIC`, `PNG_MAGIC`; no events |
| `backend/library/` | RPCs `games`, `game_build_status`, `game_image`, `game_thumb`, `presentations`, `game_delete`; tools `chromatic_present_game`, `chromatic_game_info`, `chromatic_project_script`; `pre_tool_call` (the game files guard), `pre_llm_call` (a new chat's kind), `post_compaction` (`gateway/`) | `Registry`, `Access`, `brief_hint`, `opening_hint`, `BindingError`, `public_session`, `bindings`, `reset_places`, `engine_access`, `compatible_engine`, `workspace`, `project_scripts`, `read_source`, `write_source`, `remove_source`, `COMPONENT_ART_FILES`; `backend.library.gateway`: the studio RPC helpers, `DeleteError`, `InstallError`, `JobError`, `game_context`, `announce`, `delete_rpcs`, `deletion`, `game_workers`, `jobs`; `library.build_reported`, `library.game_moved`, `library.game_deleted` |
| `backend/install/` | RPCs `game_inspect`, `game_install`, `game_update`, `game_go_back`, `game_check_updates`, `game_updates`, `game_jobs`; `@on_studio_start` (the install review cache) (`gateway/`) | the `install_*` modules other features use (each with `__all__`) and `SwapError`; `backend.install.gateway`: `baseline`, `install_steps`, `install_swap`, `install_update`, `projects`; announces `library.game_moved` |
| `backend/build/` | RPC `build`; tools `chromatic_playtest`, `chromatic_build_report`, `chromatic_event_examples`, `chromatic_plan_ask`, `chromatic_plan_review`, `chromatic_plan_progress`; `pre_tool_call` (the plan stage guard), `post_tool_call` (a new game's approved brief) (`gateway/`) | `authoring`, `pipeline`, `modes`, `plan_activity`, `plan_stages`, `tuning`, `recordings` (each with `__all__`), `replay_build`; announces `library.build_reported` |
| `backend/publish/` | RPCs `game_share`, `game_share_setup`; tool `chromatic_game_publish`; `pre_tool_call` (every push's approval), `@on_studio_start` (expired reviews) (`gateway/`) | `publish_github` (with `__all__`); `backend.publish.gateway`: `publish_copy`, `publish_git`, `publish_scan`, `reviews` |
| `backend/contributions/` | RPC `game_contributions`; tool `chromatic_game_contribute`; `pre_llm_call` (the Build conversation's context), `@on_studio_start` (due pull requests) | nothing; no events |
| `backend/device/` | RPCs `device_install`, `device_recording` (`gateway/`) | `device_records`, `flash_rules` (each with `__all__`); no events |
| `backend/assets/` | RPCs `asset`, `asset_info`, `asset_restore`, `assets`; `post_llm_call`, `post_tool_call` (kept image versions) | `reset_places`; listens to `library.build_reported`, `library.game_moved`, `library.game_deleted` (the fence, `fence.py`) |
| `backend/history/` | RPCs `builds`, `build_restore`, `build_review`, `build_preview`; `post_tool_call` (a snapshot after each build); listens to `library.game_moved`, `library.game_deleted` | `reset_places` |
| `backend/runs/` | no registrations | `batches`, `deletions`, `kinds`, `sessions`, `store` (each with `__all__`), `EMULATOR_ONLY`, `StoreError` and the chat policy (`session_of`, `in_benchmark`, `registry_dir`, `destination`, `made_in` and the refusals); no events |
| `backend/benchmark/` | flagged page RPCs, run tracking and startup recovery | `reset_places`, `reset_refusal`, `batches_paused`, `StoreError` |
| `backend/player/` | RPCs `player`, `skins_folder`, `captures`, `capture_image` (`rpcs.py`) | the loopback player server (`CAPTURES_DIR`, `DEMO`, `DEMO_ID`, `PlayerError`, `capture_root`, `captures_paused`, `clips` (with `__all__`), `get_server`, `guest_url`, `screenshot_bytes`) |
| `backend/broker/` | nothing (a separate process) | the client (`LOG_FILES`, `ensure_broker`, `try_connect`, `game_hold`, `test_build`, `attach_rom`, `discard_rom`, `page_flash_request`, `BrokerUnavailable`, `BrokerNotRunning`, `BrokerRestarting`, `OtherCopyBusy`) |
| `backend/system/` | nothing | a shared layer, its `__all__` the modules features may import (all of them): `paths.py`, `node_discovery.py`, `engine_api.py`, `engine_tree.py`, `engine_check.py`, `fingerprint.py`, `host_os.py`, `events.py`, `hermes_home.py`, `trash.py` (the system trash) and the rest |

Both entry points collect every feature's declarations (`backend/hermes/declare.py`) in `features.py` order:
the page's RPCs in every profile; tools, skills, hooks and the prompt section only in the `hermretro` profile. A
hook several features declare is registered once and calls each in feature order (`declare.chain`).
`tests/backend/hermes/test_registration.py` checks what each profile gets and that what Hermes runs is usable
(callable handlers, each hook once, skills under their folder names, the guide within its limit);
`tests/repo/test_lockstep.py` checks the manifest names the tools and hooks that register.

The root SDK package serves Desktop. New studios link the nested `skills/` package,
whose manifest lists its sorted capabilities. It shares the installing checkout's backend
and keeps its skill files within its own package. Existing studio links to the root still
work. Both entries enforce the serving profile during activation. `backend/hermes/sdk.py` declares the two
packages separately. Setup uses the serving profile to bind legacy studio links and keeps
each activation’s handlers separate until unload.
The model sees the pinned tool schemas. Use `Tool.approval_actions` for operations within a
tool that require an approval, keeping the same actions as its hook. The engine's hardware
policy lives in `host.py`. The SDK checks the request again in execution middleware and
at dispatch. Keep the check local to each activation so a reload cannot resume an old approval.
Hermes 1.1.0 is the first stable release with the Python Plugin SDK and the minimum supported version.

How features may connect is checked by `tests/repo/test_boundaries.py`: a module imports the standard library,
its own feature, the shared layers, and another feature only through its front door's `__all__`;
imports must be acyclic over halves (below), including imports through Hermes.

**The door rule.** A door exports names. It may export a whole module only by `from . import <module>`, when that module
declares its own `__all__` (after its imports), and another feature uses only names in it (`game.project.valid_id`); a
door imports no underscore name. Every name a door or such a module lists is used by another feature, so a door does not
grow: drop a name when its last outside use goes (its own feature imports it from the module that defines it). Another
feature's door or module is used by its names, never handed on whole, and a module of ours that it imports is reached
from where it is listed (`from ..system import safe_io`, not `paths.safe_io`). No name starting with an underscore is
reached from another feature or listed in an `__all__`: a name another feature needs is public where it is defined. A
name that stands for another feature's door or module is bound only by that import in its file (no local, parameter or
second import of that name), because the check reads names, not scopes. The shared layers say what features may use:
`backend/system/__init__.py` and `backend/hermes/__init__.py` list in `__all__` the modules features may import, and
their docstrings name the same list ("Features may import ..."); a feature imports no other module of theirs and no
underscore name, and uses those it imports by their names, never handed on whole. The plugin's own `__init__.py` counts
as the Hermes layer.

**Halves.** A feature the broker loads keeps what needs Hermes in `gateway/`, a package with its own front door
(`backend/<feature>/gateway/__init__.py`, with `__all__`; the feature's `EVENTS` stay in its root front door). Its
root half never imports a `gateway/`, `backend.hermes` or the broker's client, and its root front door stays
standard library only: importing `backend.install.gateway.installs` runs `backend/install/__init__.py` first. A
gateway imports its own root half freely, module to module, and another feature, or another feature's gateway, only
through a front door (`from ...library.gateway import JobError`). The halves, bottom to top: the root halves (`publish`,
`game`, `install`, `build`, `device`, `library`), then `broker`, `hermes`, `player`, then the gateways
(`library.gateway`, `publish.gateway`, `install.gateway`, `build.gateway`, `contributions`, `device.gateway`), then
`benchmark` and `setup`. A feature with nothing the broker loads (`contributions`, `assets`, `history`) has no
`gateway/`. Registration reads a feature's `tools.py`, `hooks.py` and `prompt.py`, and events its
`listeners.py`, from its `gateway/` when it has one (`features.declarations`); RPC files anywhere under the feature.
`backend/system/` imports nothing above it (Hermes's answer for its home is handed down through
`system/hermes_home.py` when `backend.hermes` is imported); events are declared once by their owner, emitted only
by it, and listened to from `listeners.py`.

So a value (a constant, a function, a class) that another feature reads is imported into the owner's front door
`backend/<owner>/__init__.py` and listed in its `__all__`, and the reader writes `from ..<owner> import NAME` (inside
the owner, `from .module import NAME`). Importing it from the module that defines it
(`from ..<owner>.module import NAME`) fails the boundary test, even when the module is public-looking.

### Adding things

| To add | Touch |
|---|---|
| an RPC | `backend/<feature>/rpcs.py` (in its `gateway/` when it has one): `@rpc("name") def rpc_name(ctx)`, and the feature reference linked from `.agents/skills/hermretro-dev-architecture/references/contract.md`. Then `node tools/bundle/bundle.mjs` (regenerates `RPC_<NAME>` in `page/core/rpc-names.js` and the factory index in `backend/hermes/rpc_index.py`. The studio loads modules with startup callbacks, status and first-run during registration. Other page handlers load on first use after checking the code fingerprint). |
| a plugin tool | `backend/<feature>/tools.py` (in its `gateway/` when it has one; a gateway's `tools.py` may gather the `TOOLS` of its `<topic>_tools.py` modules): schema, handler, `Tool(SCHEMA, handler, step_words=(…))` in `TOOLS`. An expensive optional implementation can use `Tool(SCHEMA, load=loader, …)`. Its zero-argument loader returns the handler on first use under the activation's revision checks. Keep the schema and approval actions available at registration. List the tool in `skills/plugin.yaml` under `provides_tools`. Rebuild the page for `page/core/tool-words.js` (generated from `Tool.step_words`, with None for a hidden step). Update the feature reference linked from `.agents/skills/hermretro-dev-architecture/references/contract.md`. A tool about the selected game resolves the project with `tool_project(tool, args, kwargs)`, then its library game with `host.library_game_for([root])`, and answers failures with `tool_error(message, code, next_step)` (`from ..hermes.tool_args import tool_error, tool_project`); `tool_project` keeps a game's Build conversation to its own game. A tool that calls engine tools does so as the chat with `host.engine_call(tool, args, kwargs)` (the broker's response and the chat's note after a compaction; `backend/build/gateway/playtest_tools.py`) |
| a split of a big `rpcs.py` | Move each decorated handler to `rpcs.py` or `<topic>_rpcs.py` anywhere under that feature. Gateway and generator share recursive discovery in `backend/features.py` (`rpc_files`). Give each name one declaration. |
| a tool, rule or guide page for one studio engine | the engine's entry in `backend/system/engines.py` (what its chats may call) or `backend/hermes/authoring.py` (what their agent reads), never a check of which engine it is elsewhere (`tests/repo/test_engine_choice.py`). ModRetro's recorded copy (`tests/backend/hermes/test_modretro_recorded.py`) is written anew only when ModRetro is meant to change |
| a hook | `backend/<feature>/hooks.py` (in its `gateway/` when it has one): `@hook("name")`, or a `HOOKS` tuple of `(name, callback, needs_ctx)` where callbacks keep a set order; a name no feature hooked before also goes in `skills/plugin.yaml` `provides_hooks`. A `post_tool_call` hook reads an engine tool's result with `host.tool_result_payload(result)` (the JSON text or the multimodal envelope's summary, as a dict) and finds its library game with `host.library_game_for(paths)` (`(game id, root)` of the game containing the first matching path; `backend/history/hooks.py` passes the result's `projectRoot`, the `projectPath` argument and the chat's project). A test of a chained hook asserts only the relative order it needs, so a feature's new callback does not break it |
| an event | the owner's front door `EVENTS` + `emit(...)` where it happens: something the broker does is announced from the gateway side (the broker stays standard library only and emits nothing), in the RPC or hook that first learns of it, once per occurrence; listeners in `backend/<other>/listeners.py` (in its `gateway/` when it has one) with `@on(...)`. A listener goes in each feature that reacts (not `broker` or `system`, which stay standard library only) |
| state a listener keeps | a module-level value in the feature's own module (where the listener lives, or the module it calls), with a reader function beside it (listeners run in the emitting process, so this value is per process: the gateway, a plugin host and a turn process each hold their own); export the reader in the front door's `__all__` only when another feature reads it (then as the row below). Not on `host` or another feature's module. State another process must read (the broker, the player, another Hermes process) is a file under `backend.system.paths.hermretro_home()`, written atomically with `paths.write_json_atomic(path, data)` (a temp file beside it, then `os.replace`), not module state |
| a name exported from a feature's front door (a value other features read) | import it in the owner's `backend/<owner>/__init__.py` (or, from its Hermes side, `backend/<owner>/gateway/__init__.py`) and add it to `__all__`; a whole module only when it declares its own `__all__` and readers use only those names (`tests/repo/test_boundaries.py` checks these, and that another feature uses every name listed); by hand also: that docstring's "Front door:" line when it says nothing is exported, the owner README's `## Front door` line, and the owner's "Front door / events" cell in the table above. Readers import `from ..<owner> import NAME` |
| a module split or renamed inside a feature | as "Splitting a module" below: the feature README's module list (its opening paragraph) and any mention in `.agents/skills/hermretro-dev-architecture/references/architecture.md`; `tests/repo/test_doc_pointers.py` fails on a backtick-quoted `backend/` or `page/` path that no longer exists |
| a feature | `backend/<name>/` with `__init__.py` (docstring, `__all__`, `EVENTS`), `README.md` and its declaration files; if the broker loads any of it, what needs Hermes in `gateway/` with its own `__init__.py` (docstring, `__all__`); one line in `backend/features.py` (registration order: a tool's place and a hook callback's place in its chain follow it); its line in the Map above and its row in the table above; tests in `tests/backend/<name>/` (with an empty `__init__.py`), each importing the feature (`tests/repo/test_tests_mirror.py`). |
| a module of `backend/system/` or `backend/hermes/` that features use | its name in that layer's `__init__.py` `__all__` and in the docstring's "Features may import" list, and the layer README's `## Front door` line |

Each feature's row in the table above lists what it registers: a new RPC or tool goes in its Declares cell and a new
event in its Front door / events cell, along with the feature's README.

**Splitting a module.** The new module goes next to the old one in the same feature folder
(`backend/<feature>/<new>.py`). Update every caller to import from it, or, when tests or other features still use the
moved names through the old module, import them back there with `# noqa: F401 - re-exported`. Move the moved code's
tests to `tests/backend/<feature>/test_<new>.py`. Then change the feature README's module list and any doc that
names the old module for the moved code (`tests/repo/test_doc_pointers.py` checks the paths they name); `git grep`
the old module's path too, for comments and docs that name it without backticks. Splitting or renaming, the new
module's name can shadow a local or parameter of the same name in its users (`from . import progress` in a function
with a `progress` variable): `git grep -w <new>` across `backend/`, `tools/` and `tests/`
and rename those locals first. A split can rename log lines: the
modules that log with `logging.getLogger(__name__)` (`backend/player/server.py`, `backend/system/events.py`,
`backend/hermes/host.py`) name their logger after the module, so moved code logs under the new name; say so in the
pull request body. The rest log through `host.logger` and keep its name.

Other modules worth knowing: `backend/library/gateway/studio_rpcs.py` (what the Games page's studio-only RPCs share: the
profile check, the params, a job under a request id), `backend/library/gateway/deletion.py`, `delete_records.py` and `delete_chats.py`
(Delete: the trash, then the records, then the chats, as Hermes deletes them), `backend/device/flash_rules.py` (which ROM Install on
Chromatic may flash), `backend/device/device_records.py` (the page flash records and flash receipts),
`backend/broker/page_flash.py`, `flash_follow.py` and `flash_receipts.py` (the broker's Install on Chromatic: its
session, single-use confirmation, followed write and Check), `backend/library/gateway/jobs.py` (the long changes to one game, run beside the RPC that starts
them, in memory: one admission per request id, the RPC's context carried to the job's thread),
`backend/library/gateway/game_workers.py` (`reserve(root, workers)`: the game id and library path locks without waiting, then the broker's hold),
`backend/install/gateway/install_swap.py` (the change of a game's folder in its own `recovered/` folder), `backend/install/install_previous.py` (the previous
version kept for Go back), `backend/system/profiles.py` (the studio profile's name and rule; `host.serves_studio(ctx)`
for a studio-only RPC), `backend/hermes/contracts.py` (pinned tool contracts → Hermes schemas),
`backend/hermes/results.py` (a broker answer → a tool result, images saved), `backend/toolchain/provision.py`
(ModRetro's pinned CLI), `backend/toolchain/cli_cache.py` (standalone installation),
`backend/toolchain/prepared_copies.py` (verified worker runtimes), `backend/setup/downloads.py` (removal),
`backend/broker/broker.py` (contracts, identity and collaborators),
`dispatch.py` (tool calls), `lane.py` (the lane table, engine workers and writer leases), `selection.py` (project
ownership), `installed.py` (installed games' conversations and `test_build`), `holds.py` (games reserved while their
files change), `control.py` (control operations, idle workers and recording cleanup), `toolchain_install.py` (the page's
toolchain install and the prepare lock shared with chats), `page_flash.py` (the page's Install on Chromatic and
the hardware lock shared with chats), `lifecycle.py` (admission, shutdown, retirement and notices), `server.py`
(the user-only Unix socket), `client.py` (finds or starts the broker and refuses a stale one),
`backend/system/paths.py` (every location, the version), `backend/system/fingerprint.py` (the code fingerprint).

Modules the broker imports stay standard-library only: the broker runs as `python -m backend.broker` with a
minimal environment and no Hermes on its path, so nothing it reaches may import `backend/hermes/`, a feature's
`rpcs.py`, `tools.py`, `hooks.py` or `listeners.py`, or emit events (`tests/repo/test_broker_imports.py` walks its
imports; there are no exceptions).

**Why a broker.** Engine workers are expensive (about 300 MB each), a project may only have one writer, and
Hermes runs many chats (and profiles) in one gateway process. One broker per user owns all of that; the
gateway talks to it over a private Unix socket with a token. A client replaces it when the backend's code on disk
changes (the fingerprint covers every Python file under `backend/`, `__init__.py`, `plugin.yaml`, the engine's
`package.json` and manifest, and the pinned `tools.json`: what the plugin reads as it loads (and the engine's
`package.json`, which released gateways hash), so an engine change
retires it too; a prepared engine copy holds exactly the engine its process loaded, checked before it is published),
and likewise when
its handshake shows its new workers cannot start (`node_ok` is false and the client found a different Node,
or `temp_ok` is false while the
client's TMPDIR would work): it asks `{"op": "shutdown", "replace": true}`. The broker's life is one state under its
lane table lock (`broker.lanes.lock` in `backend/broker/lane.py`). `BrokerLifecycle` uses this lock for serving,
retiring and stopping. Its condition for completed requests and the control handler's condition for completed
recording cleanup both use this lock. Work (a call, the page's install start,
doctor) is admitted under that lock and counted until its answer has been written. Retiring, it admits nothing
(`RESTARTING`) and answers `RETIRING` (the client raises `BrokerRestarting`; an engine tool call waits for the new
broker up to two minutes in all, `backend/hermes/host.py`) until nothing it must finish runs: admitted work, the
page's install, and for up to 15 minutes engine work whose outcome is unknown (a call that timed out), a recording a
call started, a Chromatic a worker writes to or records (it asks each worker, since both go on after their call was
answered) and a browser preview someone records or saves in (it asks the engine to close each preview itself first).
Idle workers do not keep it (a worker it started would run the new engine against the contracts it loaded,
`ENGINE_PIN_MISMATCH`): they close with it, and each of their conversations is told on its first call to a later
broker (`notices.json` in the run folder, kept until a call's answer has carried it). A plain shutdown (Setup's
removal, another copy) is decided under the same lock and refused while anything runs or a worker lives. A broker
from before `replace` answers it busy and is never dispatched to (`BrokerRestarting` that does not wait). The broker
reads its fingerprint once, at start, and its handshake names it as `loaded_code_fingerprint`; the client compares
that with the files on disk now, so a broker an update rewrote underneath is told apart from a new one. The
handshake's `loaded_fingerprint` is the same code by the releases' rule (`fingerprint.release_fingerprint`: `backend/` and
`plugin.yaml` only), the field their clients compare: a gateway of a release, not yet restarted after an update, keeps
the broker the new files start instead of shutting each one down.

## The page half

`page/` is the source: `app/` (the shell), `core/` (the plumbing), `areas/` (the studio-wide features), one folder
per page under `pages/` with its tabs and areas inside, `shared/` and `frame/`, joined by import aliases (rules in [The page's source](../../hermretro-dev-page/references/source.md#the-pages-source)).
`tools/bundle/bundle.mjs` builds `desktop/plugin.js` (the page), `art/page.css` (deferred styles served by
`page_art`) and `player/frame-shim.js` (injected into the emulator frame). Hermes's loader evaluates one ESM
file that may import only the SDK and React. Installs run no build step, so the built files are committed
and CI proves they match the source.

Pages declare themselves: `page/pages/index.js` lists them (one line each), each page's `index.js` is its
descriptor and front door, and the shell (`page/app/`) builds the nav, routing, tab bars and stylesheet from
that list. Pages connect only through what another page exposes: its front door's exports, page events
(`core/events.js`) and UI slots (`core/slots.js`); ESLint (`python tools/check.py lint`) enforces the import
boundaries. How to add a page, tab, event or slot: [Adding to the page](../../hermretro-dev-page/references/adding.md#adding-to-the-page).

The page talks to the backend only through `plugin.hermretro.*` RPCs (names in `page/core/rpc.js`, generated
from the backend's `@rpc` declarations; shapes in `.agents/skills/hermretro-dev-architecture/references/contract.md`). Build chats are ordinary Hermes sessions in the `hermretro` profile, driven through
the gateway (`page/pages/build/chat/`), never in another profile (`core/routing.js` `studioTarget()`).

## Where state lives

All of hermretro's own per-user state is in `~/.hermes/hermretro/` (see the README), shared by every profile and
left alone by plugin updates and removal. The engine adds one folder of its own once a Chromatic is used:
`~/.codex-gb-studio/chromatic/` (device-operation journal). The broker leases a manifest-verified runtime at
`.cache/engine-runtime-<identity>/` for every worker, including delayed Python imports. A device CLI is provisioned
independently with its own receipt under `.cache/engine-cli-<target>-<archive digest>/`. The server inherits the
leases, so repair and removal refuse while a worker still uses those files. Earlier paired receipts and engine
directories remain usable on downgrade. Treat a legacy copy with no lease file as occupied except during removal
with the broker stopped.
Downloaded games keep, beside the games, `<games>/.hermretro-installs/`: the id and games locks, `previous/<id>/` (the
version Go back restores) and `recovered/<folder>-<UTC time>/` (each change's own folder, removed once it holds
nothing of the user's: what a failure or a stop left, named by `RECOVERY_NEEDED`); the update check's cache is
`<library>/updates.json` (with `updates.lock` and `updates.batch.lock`), and `run/changes.lock` keeps the factory
reset and every change of the games apart. The gateway keeps a private, bounded archive of recently inspected
payloads, and of those an update asked about, under `<hermretro home>/install-reviews/`, with its inventory in
memory. Jobs are in the gateway's memory only. `<hermretro home>/device/` holds
what this computer put on a Chromatic (`page-flash.json`, `flashes.json`, written by the broker and, to forget a
deleted game, by Delete in the gateway, under the records' lock: `backend/device/device_records.py`). Delete moves to
the system trash (`backend/system/trash.py`), and fences a deleted game's image versions in the profile's
`asset-versions/deleted.json`. Per-profile state (saved frames, asset versions) is in that profile's
`plugin-data/hermretro/`. The benchmark's prompts, lineups and batches (each run's records and the game it made) are in
`<hermretro home>/benchmark/` (`backend/benchmark/README.md`), apart from the library. Nothing is written into the plugin folder.

A file identity that is saved and compared after a restart (a record, a marker) is made with
`backend/system/file_identity.py` (`inode`, `stamp`) and compared with `file_identity.same`, never `==`: btrfs
renumbers a subvolume's `st_dev` when it is mounted, so the saved device number is kept (released code reads that
shape) but never compared. Capture copies carry it in their names and receipts the same way: `capture_staging` finds
them by the captures folder's inode and the stage's, and keeps a receipt whose stage is not in the folder it cleans.
A comparison inside one process keeps the whole stat (`os.path.samestat`).

## What runs where

| Process | Started by | Lives |
|---|---|---|
| Gateway | Hermes | The plugin's Python is imported here |
| Broker | first tool call or page install | Until idle 10 min, with conversation state kept for at least 30 min after worker use; own systemd scope on Linux when the gateway is a service |
| Engine workers | the broker, per conversation lane | Ordinary workers close after five idle minutes, or after one idle minute when more than four workers live. Active work is protected. Engine previews get two idle hours and must confirm closure is safe. |
| Player server | the broker's lane / the page | With its lane |
