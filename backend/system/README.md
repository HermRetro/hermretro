# backend/system

The machine, shared by every feature and the broker: locations (`paths.py`), cross-process file locking (`locks.py`: `file_lock`, `LockBusy`, `history_lock`), safe filesystem helpers (`safe_io.py`: `same_folder`, `file_sha256`, `atomic_write_bytes`, `atomic_write_json`, `read_nofollow`, `rename_unoccupied`, `remove_tree`, `folder_bytes`), finding Node and other commands
(`node_discovery.py`), an engine folder against its manifest (`engine_tree.py`), the bundled engine and its prepared
copy checked against the engine's manifest (`engine_check.py`), the code fingerprint that retires a broker of other
code (`fingerprint.py`), every Linux/macOS difference and
the supported-system check (`host_os.py`), file identities that are saved and compared after a restart (`file_identity.py`: compared without the device number), events between features (`events.py`), the Hermes home handed over
by the Hermes layer (`hermes_home.py`), private development settings (`experiments.json` defines the controls, `flags.py` reads them and `page/app/flags.js` lists the toggles), the studio profile's name and rule (`profiles.py`: `STUDIO_PROFILE`, `is_studio`, `profile_name`), and the system
trash (`trash.py`: the freedesktop trash on Linux, `NSFileManager` on macOS; Delete's only way to remove a game). Standard library only; it imports nothing of ours outside itself (not even `backend.hermes`).

## What it adds

No RPCs, tools, hooks or events of its own. `events.py` is how features connect: `emit(name, **payload)` in the
owner and `@on(name)` in another feature's `backend/<feature>/listeners.py`. `listeners_ready()` publishes the
complete set together. Failed imports are logged and can be retried, including declarations from modules Python
cached. `emit` reports one failure when loading fails, otherwise the number of callbacks that raised.

Each profile has a `history.lock` alongside its snapshots and asset versions. Writers share it throughout their
changes. History reset needs it exclusively before removing either feature's files, including their per-item locks.

## Front door

A shared layer: features import its modules directly (`from ..system import paths`), those its `__init__.py` lists in
`__all__` (every module today; its docstring names the same list), and never a name starting with an underscore.

## Tests

`tests/backend/system/`.

## Adding here

Only what every feature and the broker need, standard library only. A value only Hermes knows is handed in by
the Hermes layer (as `hermes_home.provide` is), never imported.

## HermRetro Engine API v1

The external API is experimental. The host registers immutable release manifests in `engine_api.py`. Each manifest has an ID, an independent
version, API major, package SHA-256, tool contract SHA-256, adapter, project format, capabilities and output
targets. The registry rejects duplicate ID/version pairs. Versions are opaque. Every lookup must match the
complete pin, including the API and both digests. Games and chats never provide an executable, directory,
contract or download URL.

| ID | Version | Adapter | Project | Output |
| --- | --- | --- | --- | --- |
| `modretro.chromatic` | `1.0.35` | `chromatic-stdio` | `gbstudio` or a single C file | GB or GBC ROM |
| `hermretro.v3` | `3+<manifest identity>` | `hermretro-stdio` | `gbdk` | GB or GBC ROM, optional Analogue Pocket companion |

A platform identifies the output a player must support. It grants no tool or project permissions.
The V3 version is content-derived while its runtime lives in this checkout. The older studio workflows
use the bundled worker and keep their existing policies. Records predating release pins still resolve
through their recorded workflow and format. A new game saves the pin on its first conversation record.
Claiming the project transfers the pin under the library lock. The game owns it across new sessions.
Changing the developer selection applies only to future chats. A missing or incompatible pin stops
authoring until the recorded release is available. There is no automatic upgrade.

### Operations and ownership

The API is the adapter boundary in the host. Workers speak MCP over private stdio. An adapter implements
these operations with the native calls below. The host checks `tools/list` before any project call.
The portable adapter accepts a release-specific vocabulary over the same transport.

| Operation | v1 implementation |
| --- | --- |
| Info | Resolve the manifest in the host and initialize the worker. Compare the complete live tool inventory with the pinned contract. |
| Doctor | `toolchain_doctor` reports local dependencies. The studio owns provisioning. |
| Create | `project_create` with an authorized template and destination, or `project_create_blank` when supported. Validate the returned descriptor and claim only the new game. |
| Open | `project_select` on the owned descriptor. A restarted worker must confirm the same project. |
| Inspect | `project_inspect` with adapter-specific arguments. |
| Build and validate | `rom_build` on the selected game, then verify its canonical file, digest and cartridge in the host. `rom_inspect` supplies further diagnostics. |
| Close | Close the private worker and release its resources. Idle preview closure requires explicit support for the studio's idle probe. |

Capabilities describe available features. Only the intersection of the adapter, the workflow policy in
`engines.py`, the current project, mode and delegation grants is available to an agent. Hermes filters
prompts, discovery, deferred calls and guides separately from execution. The broker resolves a trusted
profile and conversation, checks calls and pins each worker to one release. Client metadata never
selects an engine. Cross-engine conversion, shared installation management and version switching are
outside v1's authoring operations.

A successful verified build records `engineRelease` and `artifacts` on the library's `lastBuild`.
An artifact contains `platform`, `type`, a normalized project-relative `path`, `sha256` and positive
`sizeBytes`. Each target declares its own suffix. The existing primary ROM fields still drive play,
recording and device operations. A companion never replaces the primary ROM.

### Distribution and verification

Register only reviewed immutable releases. Keep source provenance, license and notices with each package.
A distributable archive needs its own pinned hash, a bounded member inventory, per-file verification
and staging in a private directory before atomic publication. Reject links, special files, path escapes,
undeclared payloads and changed bytes. Never bundle proprietary device tools, credentials or registration
files. Keep the launcher and environment under host control. Check a prepared copy before launch and
close a worker whose contract differs. Runtime and contract failures must never start another engine.

The studio can start without a development engine. `gb-contract/` holds the reviewed host contracts
and inventory used in that configuration. Keep them aligned with the release accepted by
`official_engines.py`. A complete archive SHA-256 identifies each privileged adapter before ZIP
parsing. The installer stages it privately, publishes it under the workspace's `extensions/runtimes/`,
and preserves damaged copies on repair. The development tree still supplies V3 when present.

Original first checks the offline runtime (489 files), then a staged local copy, then an unpacked local package under
`<dependency cache>/engine-packages/<original SHA-256>/`. Only if the package is absent does it look in
the optional Codex cache. A damaged local package fails closed. Both sources use the allowlist in
`backend/toolchain/original.py`, including notices. Its digest covers each
relative path, a zero byte and the SHA-256 of that file, in deterministic traversal order. V3 uses the
existing engine file manifest and leased prepared copy. Tool digests use compact sorted-key JSON and
preserve array order. Original compares each name, description and input schema, V3 the full tool records.

### Retention and source sharing

The host saves the exact release requirement in `game.json` at creation and on a verified build.
A newly imported source project can request that release if the descriptor agrees. Existing local
bindings take precedence. A ROM can play without its development engine. Missing source requirements
stop authoring and never instruct the host to fetch or execute anything.

When a V3 worker passes its live contract check, the host keeps the verified file inventory beside its
leased runtime. Cleanup preserves marked copies. A cold start verifies the pin, inventory digest, files,
run bits and live contract before operating on a game with an older release. These copies remain until
explicit removal. A release that has never been staged or has already been removed needs restoration.

### Portable operations and platform services

An experimental `portable-stdio` manifest registers a JSON descriptor, a project format, targets,
and operations with reviewed names, input fields and roles. Hermes exposes one `chromatic_engine_call`
and narrows its choices to the bound release and current project state. Only the host can call the
open operation. No worker supplies its own prompt, skills, tools or executable paths at runtime.

The [SDK](../../sdk/README.md) and host share `extensions/`. Its manifests describe an engine,
a player or both. Packages contain named, hashed files. The workspace registry publishes exact
versions together after checking all dependencies. Only New Game can pick an installed release.
The broker stages verified modules read-only with the host transport and checks the live MCP
contract on each call. The original single-file test adapter supplies its own transport. Bubblewrap on Linux and sandbox-exec on macOS restrict
access to system runtime files, the staged worker, a private temporary folder and one game's `data/`.
Only that data folder and temporary storage are writable. Network, hardware, the host card and other games
are unavailable. Missing isolation stops the call. The two trusted first-party adapters still run the
compiler, emulator and local preview using their existing host permissions. Their package verification
and chat policies do not provide this OS sandbox.

`backend/game/platforms.py` validates cartridge output. `backend/game/portable_build.py` verifies portable artifacts and matches the recorded player. The Game Boy
player owns its controls, save and recording modules and demo source in `player/gb/`. Device approval
stays in the host. The test-only story engine in `tests/backend/broker/test_portable.py` exercises
creation, restart, inspection, building, play and stepping without a cartridge or a Game Boy tool.
It is absent from the production catalog.

### Chromatic 1.0.35 inventory

Run `python -B tools/engine/audit_original.py PLUGIN` on the unpacked distribution. The report lists
each path, byte count, SHA-256, local staging status and review category. The reviewed distribution has
512 files. The 495-file optional local copy includes device artwork and a compiled example.
The published 489-file archive excludes both. The packaging checks validate the 15 sample images
and both source files against the retained artwork inventory.

| Group | Handling for a separate distribution |
| --- | --- |
| Engine and bundled JavaScript | Preserve the Eric Provencher MIT license, third-party notices and bundled JavaScript notices. Recheck any change to the reviewed inventory. |
| Examples | Keep project notices, artwork provenance, GBVM and GBDK notices. Omit the compiled example cartridge. The optional Wrecklight source has its own attribution. |
| Device imagery | Hold all five files in the device artwork directory. Its README and provenance identify supplied product images and photographs. Obtain clearance or replace them before hosting. |
| Native capture | Exclude native helpers and static binaries. The local copy of the notices does not include the full release source and build recipes. |
| Vendor CLI and drivers | Exclude the entire vendor payload. The supplier notice names the official Codex distribution. HermRetro offers the separate device download through Settings. |
| Host integration | Exclude Codex registration and branding. Review host-specific guides and setup instructions separately. |

The approved archive, byte count, source commit and exact release URL live in
`official_engines.py`. Review the public build attestation, inventory and live contract
before adopting a new archive. An installed studio checks portable component digests at
installation and when reopening the registry. The SDK authoring workflow runs from source.
