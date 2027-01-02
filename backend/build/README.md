# backend/build

The Build page binds a conversation to a game and its selected engine. The registry reads
saved Guided games as direct chats. It keeps earlier reviews as inactive history in
`archivedReview` and persists the change on the next regular save. This feature owns the test
plan's checks (`plan_checks.py`), their bindings to recorded attempts and the last run's results (`playtest.py`,
`.hermretro/playtest.json`, each result tied to its ROM, binding and check words), the finishable run's recording
(`finish_run.py`), the gate `chromatic_present_game` and `chromatic_build_report` hold a game to and what a build left
to replay (`pipeline.py`: its ROM the last build of its sources, its bound checks and any open F1 passed on it), and
which recordings are kept (`recordings.py`: the broker prunes the rest once it finds the game idle,
[retention rules](../../.agents/skills/hermretro-dev-architecture/references/playtesting.md)). What needs Hermes sits
in `gateway/`.

## What it adds

- RPCs (`gateway/build_rpcs.py`): `build`.
- Tools (`gateway/tools.py`): `chromatic_playtest` (`gateway/playtest_tools.py`: binds test-plan checks to recordings
  and replays them through the engine, `playtest_run.py`), `chromatic_build_report` (`gateway/report_tools.py`,
  held to the game's test plan and the last playtest run by `gateway/report_plan.py` and
  `backend/build/plan_checks.py`, its finishable run's recording read by `backend/build/finish_run.py`).
- Events emitted: `library.build_reported` (through `announce.build_reported` of `backend.library.gateway`: a build card
  was accepted). Listens to: none.

## Front door

`backend.build` exports `pipeline` (`state` and `after_build` give presentation, Build and Benchmark the same verdict
and outstanding checks), `authoring` (HermRetro parent only, optional iteration advice, safety copies and replay repair),
`modes` and `recordings`, each with its own `__all__`, and `replay_build` for optional replay after a successful build. `backend.build.gateway` exports nothing.

## Tests

`tests/backend/build/`.
