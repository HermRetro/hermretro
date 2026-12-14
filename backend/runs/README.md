# backend/runs

The broker, plugin tools and Benchmark page share this standard-library package.
It has no gateway registrations. The page drives runs and handles reset in [the Benchmark feature](../benchmark/README.md).

- `store.py`, `batches.py` and `deletions.py` own the setup, batches and deletion records.
- `sessions.py` and `kinds.py` identify running chats, their destinations, allowed tools, project types, and
  registry routing (`in_benchmark`, `registry_dir`: ordinary games use the library, benchmark games keep their own
  records beside the game, and other folders inside Benchmark have no registry).

The front door exports `store`, `batches`, `deletions`, `sessions` and `kinds` (each lists in `__all__` the names
other features use), along with the `in_benchmark` and `registry_dir` routing functions and the policy functions
other features use. Tests live in `tests/backend/runs/`: `test_store.py`, `test_batches.py`, `test_sessions.py` (what
a run's chat reaches) and `test_kind_reach.py` (the same for either kind of game). See the [Benchmark reference](../../.agents/skills/hermretro-dev-architecture/references/benchmark.md) for the page contract.
