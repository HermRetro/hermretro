# backend/contributions

Contributing to a game downloaded with its source: pull requests to its author, their reviews and checks, and syncing
a merged release. It needs Hermes throughout, so it has no `gateway/` of its own.

## What it adds

- RPCs (`contribution_rpcs.py`, the studio profile only): `game_contributions`.
- Tools (`tools.py`): `chromatic_game_contribute` (`chat.py`).
- Hooks (`hooks.py`): `pre_llm_call` — the Build conversation's context (`build_context`: the library's
  `game_context`, given this feature's guidance for a downloaded game's source); on studio start, schedules the
  background check of due pull requests (`monitor.py`).
- Events emitted: none. Listens to: none.

## Front door

`backend.contributions` exports nothing.

## Tests

`tests/backend/contributions/`.

## Contributing to a downloaded game

The main Build chat uses `chromatic_game_contribute` (`chat.py`) to inspect or propose changes.
The studio-only `game_contributions` RPC consumes the reviewed draft to submit, update, export or build.
The original source is kept as a private archive alongside the install record and travels with its rollback slot.
Legacy GitHub installations can read the pinned revision instead. The ledger in the library belongs to the
original installation. Keep both moves the conversation to the remix and leaves the PRs behind.

Each submission uses an explicit file delta on a dedicated branch, with the commit recorded before changing
the branch. The studio checks due PRs in the background, retries outages and reconciles lost responses by reading
GitHub. Reviews and CI results are data for the next chat turn. A merge never updates local files automatically.
The reviewed sync uses the normal installation swap, keeps independent edits and stops for overlapping changes.
