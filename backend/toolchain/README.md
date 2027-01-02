# backend/toolchain

Standard-library-only toolchain provisioning, worker runtime management, install progress/recovery, and
first-run state storage. Shared by `backend/broker` (which runs without Hermes) and `backend/setup` (which owns
the Hermes-side Setup page RPCs, tools, hooks, profile management, and factory reset).

## Modules

- `original.py` — Stage and recheck verified Chromatic 1.0.35 files. The separate studio copy substitutes
  only the host installer and adds the pinned emulator wheel lock from `upstream/`. The server,
  authoring operations and game files remain byte-identical to the released worker.
- `hardware_files.py` verifies the host's `hardware/` notices, device resolver and recorder metadata.
  These files remain available when no game engine is installed.
  Only the listed files enter the cache. The proprietary CLI, drivers and native capture helpers stay out.
- `provision.py` — Install the ModRetro CLI with its receipt, independently of the worker runtime.
- `recorder.py` — Optional Mac recorder, reviewed GitHub release pins, verified staging, worker leases and removal.
- `cli_cache.py` — Verify a standalone CLI or adopt a previously accepted one while preserving rollback copies.
- `prepared_copies.py` — Stage verified worker runtimes by manifest identity and prune obsolete, unused versions.
- `copy_lease.py` — Per-copy lease file descriptors held by running workers so a copy is never pruned or replaced while in use.
- `progress.py` — Staged installs report activity and measured archive bytes from the engine journal, and `broker_python` identifies the broker's base CPython for private playtesting environments. Earlier journals fall back to `download_bytes(root)`, which counts files in `downloads/` and `cache/`. Compiler progress includes the six verified dependencies.
- `player_runtime.py` — Read the verified runtime from the installed compiler or the first-run download cache. Build the demo with the checked SDK on first use.
- `recovery.py` — Install journal, failure classification and hints, free-space checks, and cancel settling.
- `seed.py` — Reuse native tool downloads and the emulator cache on first install. Skip source archives and Yarn.
- `first_run_store.py` — Locked read/write storage and admission records for the local first-run verification state.

## What it adds

- RPCs: none (exposed through `backend/setup`).
- Tools: none (exposed through `backend/setup`).
- Hooks: none.
- Events emitted: none. Listens to: none.

## Front door

`backend.toolchain`: `install_progress`, `broker_python`, `download_bytes`, `seed_toolchain_cache`, `prepare_original`, `select_engine`, `hold_copy`,
`COPY_LEASE_VARIABLE`, `prune_prepared_copies`, `first_run_admission`, `first_run_needs_repair`, `save_first_run`,
`FirstRunError`, `write_journal`, `read_journal`, `recovered_install`, `classify`, `explain`, `foreign_lock_hint`,
`free_space`, `settled`, `lock_path`, `lock_started`, `worker_left`, `activity_mark`, and the submodules
`copy_lease`, `first_run_store`, `player_runtime`, `prepared_copies`, `progress`, `provision`, `recorder`, `recovery` (each lists in
`__all__` the names other features use). Standard library
only (`backend.system` only; never imports `backend.hermes`, `backend.setup`, or any Hermes-side module).

## Tests

`tests/backend/toolchain/` (provision, prepared copies, copy leases, install progress, the install classification,
folder sizes, the broker's Python). The broker's page install is in `tests/backend/broker/test_toolchain_install.py`;
first-run storage is tested through Setup's first run (`tests/backend/setup/`).
