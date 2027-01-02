# backend/setup

Setup prepares the machine and the studio profile. `first_run.py` coordinates the steps and `rpcs.py`
exposes them to the page.

- `profile/` creates and updates the studio (`profile/studio_profile.py`, `profile/studio_settings.py`), and stages, publishes,
  and adopts it (`profile/first_run_profile.py`, `profile/profile_publication.py`).
- The studio uses Hermes’s own provider configuration. Setup can finish without any models.
- `engine_catalog.py` verifies the selection for new projects. `engine_rpcs.py` owns the studio-only
  `engines` RPC. `package_transfer.py` accepts bounded file transfers and GitHub release assets.
  The official download action resolves the archive from the host catalog. It can resume a staged
  prefix, verifies the archive and activates only the selected versions. Arbitrary GitHub imports
  require a development checkout. The first-run wizard uses the same catalog and waits for a selection before starting any compiler.
  A portable engine needs a model and its player. Play only skips authoring and opens Games.
- `reset/parts.py` plans and clears the selected data. `reset/rpcs.py` handles the page's reset requests.
  `broker_stop.py` stops the broker before removal and `downloads.py` removes downloads.
- `releases.py` reads the published releases for the update dialog and `page_art.py` supplies the pictures and deferred CSS in `art/`.

Shared provisioning, runtime copies, install progress and recovery, and first-run storage live in `backend/toolchain/`.

## What it adds

- `recorder_rpcs.py` exposes the studio-only `recorder` RPC for Settings → Chromatic. It never starts a hardware session.
- RPCs (`rpcs.py`): `first_run`, `status`, `plugin_setting` (one of hermretro's own bool settings in `plugin.yaml`'s `config_schema`), `doctor`, `studio_profile`, `install` (`status`, `prepare_start`, `start_admitted`, `cancel`), `remove_tools`, `releases` (hermretro's published releases and their notes, read from GitHub by `releases.py`), `page_art` (the cartridge, Hermes bust, deferred CSS and provider logos, `page_art.py`), and `device_software` (previews the pinned download or installs the reviewed package with explicit terms acceptance; leaves hardware settings and USB alone).
- RPCs (`reset/rpcs.py`): `reset_plan` and `reset` (the factory reset on hermretro's settings page, `reset/parts.py`; its benchmark part empties the Benchmark page's store (`benchmark.reset_places`, under `benchmark.batches_paused`), never while a batch runs (`parts.refusal`, asked before the broker is stopped), then tells the open Benchmark pages; its games part, which also deletes the update cache and what changes kept in `.hermretro-installs/`, is refused with `GAME_BUSY` while an install, update, go back, publish or update check runs, and none starts while it runs: `install.install_locks.changes_paused`).
- Tools (`tools.py`): `chromatic_studio_device_cli`.
- Hooks (`hooks.py`): `pre_tool_call` — asks before downloading ModRetro's CLI (chained after the Hermes layer's hardware approvals).
- Folder sizes: `download_bytes(root)` (`backend/toolchain/progress.py`) counts only the engine's `downloads/` and `cache/` under a
  toolchain root (used for older progress reports and stall detection); `folder_bytes(path)` (`backend/system/safe_io.py`) counts a whole
  file or folder tree, links not followed (what removing the tools freed).
- Events emitted: none. Listens to: none.

The `first_run` RPC reads the local studio and verification record, accepts explicit installation consent,
admits a replayable installer run, publishes its profile and verifies the game tools on the studio route. Its
`adopt` action (`profile/first_run_profile.py`) rebinds a studio profile restored or copied to the same path, only when the
user chooses it on the conflict screen: the record first, then the marker, so every state between them is a conflict.
A folder replaced again before the marker was written, or one from before the record's last adoption, is offered too:
its marker names the folder that adoption began from (`adopted_from`) and, for a record that is not legacy, carries
the record's session.

The `player_runtime` flag in first-run replies identifies gateways that can load player files from
the toolchain. `private_experiments` in first-run and status replies identifies gateways that ignore
old public flags, including the engine switch for new games. A new page with an older studio
gateway requests activation before opening the studio.

First-run uses passive `restart_only` status reads and `progress_only` installer reads. The latter
skip disk estimates and download metadata. Admission and verification keep their own checks.
Fresh profiles can use the Hermes grouped settings writer before publication.

## Front door

`backend.setup`: none (`__all__ = []`). Shared stdlib-only toolchain exports live in `backend.toolchain`.

## Tests

See `tests/backend/setup/`. To find direct uses of provisioning internals and test patches, run
`rg -nU 'provision\.|patch\.object\(\s*provision,' tests/` from the repository root.

## Adding here

Follow [Adding things](../../.agents/skills/hermretro-dev-architecture/references/architecture.md#adding-things) for changes to
RPCs, tools, hooks, events or listeners. Update the relevant [contract reference](../../.agents/skills/hermretro-dev-architecture/references/contract.md)
and this README with the tests.

The [setup](../../.agents/skills/hermretro-dev-architecture/references/setup.md) and [maintenance](../../.agents/skills/hermretro-dev-architecture/references/maintenance.md)
references cover the setup and reset handlers. Emit any install event when a gateway-side status read
observes completion, once per run. Workers and the broker do not emit page events.
