# backend/hermes

The Hermes layer: the one door to Hermes itself (`api.py`, every Hermes name in `USED`; `api.broadcast(event, payload)` tells the page's windows `plugin.hermretro.<event>`, Hermes's plugin event bridge; `api.chat_footprints` reads what deleting a chat reaches and whether Hermes's idle rule refuses it with Hermes's own reader (and its turn leases and compression locks read-only), `api.delete_chat` deletes one exact chat with the SDK or the targeted CLI for another profile, `api.chat_usage` reads what a chat has spent so far (its tokens, model calls and cost) with the same reader; those three are in `api_chats.py`, part of the same door, and `api.py` answers them; `api.on_gateway` runs calls on a profile's gateway over its own interface, and `finite_chat.py` drives one finite chat over it: make the session, submit a prompt, ask for its receipt, cancel it), how features declare what they add (`declare.py`), the helpers every feature's Hermes side shares and the engine tool handler (`host.py`), the engine's pinned tool contracts (`contracts.py`), result shaping (`results.py`), shared replay handling (`playtesting.py`), where a chat stands after a compaction (`chat_state.py`) and the helpers any feature's tool uses (`tool_args.py`: `tool_error`, `tool_project`). Importing it hands Hermes's answer for its home to `backend.system` (`__init__.py`).

The shared studio profile supplies the voice. `workflow.py` holds universal rules and renders a game's engine,
scope, active review and approved choices from the library. A benchmark gets the same engine rules from
`backend/benchmark/driver.py`. The skills under `skills/` own procedures. Use `game-design` for gameplay,
`game-planning` for reviews and documents, `rom-debugging` for playtests and `game-delivery` for the card,
presentation and report. Successful builds return evidence and player state. Failures still give recovery steps. A lost broker reply or an unknown dispatch state returns
`OUTCOME_UNKNOWN` with `dispatched: null`. Only a confirmed refusal or failure before dispatch can report
`dispatched: false`. Check an interrupted hardware operation using its original request ID.

## SDK registration

`sdk.py` translates the existing declarations into Hermes SDK tools, hooks, middleware,
skills, the system prompt and page RPCs. Only the studio gets the agent declarations.
The Desktop package lives at the repository root. Setup links `skills/` into the studio
as a second SDK package sharing the same backend. Legacy studio links still resolve
through the root. Both packages use the same settings schema and installation.
The SDK provides storage, inline image checks, event delivery and same-profile deletion.
The host reader remains authoritative for compaction totals and the complete set of
chats and active leases affected by deletion.
The setup callback owns the handlers for that activation. Presentation, contribution and publishing
register their schemas and approval actions up front. Their implementations load on first use after
approval and scope checks. A per-activation cache checks the package revision before and after loading
each deferred tool or page RPC. A changed revision prevents dispatch.
`dispatch.py` matches an approval
request to Hermes's continuation by session, call ID, tool and arguments. The matching
handler can consume that continuation once. No token goes into a public tool schema.

## Engine isolation

Each [registered release](../system/README.md#hermretro-engine-api-v1) has a studio policy and an authoring entry. [`backend/system/engines.py`](../system/engines.py) holds what its chats may
call: tools, accepted arguments, worker defaults, project format. [`authoring.py`](authoring.py) holds what their agent
reads: rules, guide pages, tool text, replies and tips. Change an engine there, or in the adapter its entry names
(`chromatic.py` for ModRetro, `c_tools.py` for the C engines). Other code asks for a property of the chat's engine and
never compares which one it is (`tests/repo/test_engine_choice.py`). `tests/backend/hermes/test_modretro_recorded.py`
holds a copy of what a ModRetro chat gets, so work on another engine cannot change it unnoticed.

The current game, pending chat
or benchmark owns the selection. A delegated session follows its parent through compaction. `catalog.py` filters
model requests and deferred discovery without mutating the shared tool registry. `scope.py` checks calls before
approval and again at plugin dispatch. The broker checks the saved engine for studio calls, and tells the bundled worker what
that chat's agent lacks (`engines.withheld`), so the worker's advice names only what it can call.

`guides.py` assigns each shared reference to an audience and filters both direct reads and
Hermes's sibling and file listings. Keep common pages neutral. Put authoring procedures in
the selected engine's guide. `test_guide_access.py` checks all pages against the tool policy.
Benchmark reminders use the run's saved limit and the model call count when Hermes supplies it.

### HermRetro V3

An opt-in C runtime with its own authoring guide and portable game plugins. New games capture the
selected profile. The engine enables conversions and compiled game checks only for a matching
descriptor version and broker capability. Existing games retain their original profile.

### HermRetro V2

The private development choice keeps the C format and binds a new game to the V2 guide.
The broker passes the saved engine's runtime version in worker metadata. The selected C template
comes from `engine/examples/v2/` only for that version. Compilation checks both the capability and
`"hermretro": 2` in `gbdk.json`. A file in a game cannot opt an existing chat into the runtime.
A chat that already owns a V2 game keeps it through default changes and rotation.
See [playtesting](../../.agents/skills/hermretro-dev-architecture/references/playtesting.md) for isolated
routes and [build checks](../../.agents/skills/hermretro-dev-architecture/references/build-workflow.md#c-compile-checks-and-bank-budgets)
for conversions, compiler checks and reuse.

### Original ModRetro

This experimental choice runs the unchanged Chromatic 1.0.35 server. A Build It chat can make a blank
GB Studio game, Workshop, the optional Wrecklight template or a single-file GBDK game. Wrecklight needs
the matching source tree in `templates/wrecklight` under the dependency cache. Its title renderer uses
`chromatic_engine_call` with operation `native_graphics_update` and the upstream inputs. The host
reserves hardware and dependency installation for Settings and approved device actions.

Original's first standalone `rom_build` takes a workspace `sourcePath` and optional `colorMode`.
The host saves the relative file and mode in `gbdk.json` and binds the `original_modretro_c` workflow
to the same release. Reopening restores that recipe. A pathless rebuild sends the saved source to
the upstream compiler. The multi-file C template remains specific to the modified engine.

The [local package and optional Codex import](../system/README.md#distribution-and-verification)
use the same byte checks. The host checks all 81 published tool records at launch. A missing or
changed release stops authoring. The compiler, emulator, library and Desktop player belong to the studio.

### ModRetro Chromatic compatibility

The native catalog uses the 1.0.35 MCP `tools/list` snapshot in
[`chromatic-1.0.35.json`](../system/chromatic-1.0.35.json). Keep each tool's name,
description and inputSchema in server order. Verify updates against the published server,
the native skill pages and `tests/backend/hermes/test_chromatic.py`. The shared worker
still has its own independent contract. Keep additions there out of ModRetro.

- `chromatic.py` adapts the tool prefix, references, player and replies. The studio owns project
  selection and the canonical ROM. Discovery stays inside the selected game. The optional Wrecklight
  sample and its title-specific renderer need a separate source project. The studio adds
  `project_resource` for native file reads, revision-checked edits, reusable scripts and prefabs.
  `graphics_grid` runs the sprite diagnostic normally provided by a desktop script.
  On a vision-capable route, the tool middleware restores the studio's serialized image results
  so the model sees PNG frames. Text-only chats keep the saved file references.
- A new ModRetro Build It conversation can create a multi-file C game with `template:"c"`
  or build one C file in its reserved source folder with `sourcePath`. Before compiling,
  the first build keeps the file and a `gbdk.json` recipe for the same target (DMG by default).
  Both use the saved `modretro_c` profile. In an existing game a `sourcePath` build
  remains a separate probe and leaves the library ROM alone.
- `backend/system/modretro.py` limits calls to the native options and restores full responses,
  opt-in source debugging and four samples per held-button step. The broker selects
  those defaults from the chat binding and sets `hermretro/modretro` in request metadata.
  Guided can replay its checks internally. Build It uses the native preview actions in the studio player.
- The main authoring guide is `game-development/SKILL.md`. The other four native entry pages
  live at `references/chromatic.md` under pixel-art, rom-debugging, setup and deployment.
  The chat's skill index and linked pages follow its engine and Recorder availability.
  Build It uses the player and ordinary chat for delivery.
  Guided and benchmarks keep their own review and reporting procedures. Studio file access,
  project ownership, hardware approval, toolchain preparation and recording retention still apply.

The HermRetro C guide groups built-ins by task in its final optional section. Keep the section heading
and index in sync with the catalog. The component-free trial omits that section. The guide lists reference
pages instead of all template paths. Explicit source reads still use the same engine policy.
HermRetro multi-name tool descriptions use signatures for large authoring schemas. A single-name
lookup gives all fields and limits. The actual callable schemas retain the same validation.
The optional `kit:search_batches` component checkpoints short, successful script runs in the game.
A timeout or failed script discards that run's changes.

For HermRetro, `file_feedback.py` shortens successful single-file patch diffs and exact repeated reads in the outgoing model request. Each read still runs. A duplicate needs the original arguments and full result in the same context. The stored transcript stays intact.

In a Guided chat, `stage_context.py` shortens the work behind settled stages and uses `design_cues.py` to
attach timely suggestions to successful tool results in the parent's outgoing request. Drafts can
prompt layout comparisons. Handling waits for actual emulator progress. Later steps in that turn
skip reminder processing. See the
[Guided session](../../.agents/skills/hermretro-dev-architecture/references/build-workflow.md).

File tools use the current project only, except that a Guided GB Studio chat may also read GB Studio's own C. The studio blocks unrestricted shell and code tools.
`chromatic_project_script` runs a Python helper from `scratch/` or `art/` on a temporary copy, offline, using
bubblewrap at `/usr/bin/bwrap` with user namespaces on Linux or `/usr/bin/sandbox-exec` on macOS.
A missing or unusable sandbox refuses the helper. After success, the gateway checks the binding, plan,
file ownership and source contents again before publishing regular files. Only the game converter
can retire obsolete, unchanged generated files. Other deletions stay in the copy.

In a V3 parent chat, `chromatic_rom_build {"convert":true}` first runs the same offline
[project converter](../../engine/examples/v3/assets/art/make.py) with no arguments. `build_options.py` validates the request before conversion.
The broker checks the converted folder's path and identity against the selected game before compiling.
For a type or value error, the compact reply points to the call in the script.
Use `"detail":"full"` for the traceback. An unsuccessful conversion skips compilation. If compilation fails, the converted files remain.
Use the separate project script tool for reviewed plugin upgrades or script arguments.

## What it adds

- RPCs: none.
- Tools (`tools.py`): every engine tool in `engine/contract/tools.json`, each as `chromatic_<name>`. `chromatic_graphics_reduce` first has its picture made one the engine can take (`picture_source.py`): one outside the game, a JPEG or WebP (read with Hermes's Pillow), or a PNG not named `.png`, goes in the call as a PNG's bytes (`sourcePng`, an argument the agent's schema leaves out), and the engine keeps it beside the output as `<output>.source.png`. Nothing is written before the broker lets the call through.
- In a selected ModRetro game, `chromatic_graphics_grid` can copy the bundled sprite chart, stage a generated image or evaluate a keyed grid. The studio supplies the template or reads the bounded image through the same chat's delivery grant, checking the file identity before and after reading. The agent never supplies `sourcePng`. Project PNGs stay inside the worker. Every output is a new file under `art/`. Only GB Studio games offer the optional sprite shade mapping.
- Hooks (`hooks.py`): `pre_tool_call` (hardware approvals; `image_generation.py`: Hermes's `image_generate` is blocked while the `image_generation` setting, "Image generation in the studio", is off, always in a benchmark run's chat, and in every studio chat while a `python tools/dev bench run` goes, each of which holds a lock on `paths.bench_lock()`), `subagent_start`, `subagent_stop`; `post_compaction` (`chat_state.py`: after a context compaction, the next engine result starts with `hermretroContext` unless a successful ROM build puts `buildRef` first for history matching. The context includes the project, last build, emulator ROM and frame, recording and current game guidance where bound).
- Skills and the prompt section (`prompt.py`): every `skills/<name>/SKILL.md` with the matching `SKILL_DESCRIPTIONS` entry for the Hermes index, and the `hermretro.guide` section.
- Events: none.

## Front door

A shared layer: features import the modules its `__init__.py` lists in `__all__` (its docstring names the same list): `api`, `declare`, `finite_chat`, `host` (shared helpers, called as `host.<name>` so one test patch reaches every module), `playtesting`, `results`, `tool_args` and `workflow`; never another of its modules or a name starting with an underscore. The layer itself reaches features only through their front doors. Hermes is imported only in `api.py` and `api_chats.py`.

## Tests

`tests/backend/hermes/`; registration as a whole: `tests/backend/hermes/test_registration.py`.

## Adding here

Follow [Adding things](../../.agents/skills/hermretro-dev-architecture/references/architecture.md#adding-things) for changes to
RPCs, tools, hooks, events or listeners. Update the relevant [contract reference](../../.agents/skills/hermretro-dev-architecture/references/contract.md)
and this README with the tests.

Plugin-owned tools belong to the feature that implements them. This layer's `TOOLS()` in
`backend/hermes/tools.py` builds engine tools from their pinned schemas. See `tests/repo/test_lockstep.py`
for the checks on registration and page labels. To declare a Hermes-layer event, first add
`EVENTS: dict[str, str] = {}` to this feature's `__init__.py`. Listeners here import `host` from `.`.
