# backend/build

The Build page's first builds, playtests and build reports. The broker loads the root modules.
`engines.py` describes C and GB Studio. `workflow.py` defines stages, reviews and revisions for both
modes. `work.py` validates the evidence and records delivery. `plan_stages.py` stores the session in
the library, handles approval and keeps legacy planning sessions working. Other modules handle the test plan's checks (`plan_checks.py`), their bindings to recorded attempts and the last run's results (`playtest.py`,
`.hermretro/playtest.json`, each result tied to its ROM, binding and check words), the finishable run's recording
(`finish_run.py`), the gate `chromatic_present_game` and `chromatic_build_report` hold a game to and what a build left
to replay (`pipeline.py`: its ROM the last build of its sources, its bound checks and any open F1 passed on it), and
which recordings are kept (`recordings.py`: the broker prunes the rest once it finds the game idle,
[retention rules](../../.agents/skills/hermretro-dev-architecture/references/playtesting.md)). What needs Hermes sits
in `gateway/`.

## What it adds

- RPCs (`gateway/build_rpcs.py`): `build`.
- Tools (`gateway/tools.py`): `chromatic_playtest` (`gateway/playtest_tools.py`: binds test-plan checks to recordings
  and replays them through the engine, `gateway/playtest_run.py`), `chromatic_build_report` (`gateway/report_tools.py`,
  held to the game's test plan and the last playtest run by `gateway/report_plan.py` and
  `backend/build/plan_checks.py`, its finishable run's recording read by `backend/build/finish_run.py`),
  `chromatic_plan_ask`, `chromatic_plan_review`, `chromatic_plan_progress`, `chromatic_work_status` and `chromatic_work_submit` (`gateway/stage_tools.py`: first builds, questions, reviews and legacy progress; `gateway/plan_cards.py`
  checks each stage's card).
- Hooks (`gateway/hooks.py`): `pre_tool_call` — holds project creation until brief approval,
  writes while the user decides, and final reports until verification
  (`backend/build/plan_stages.py`).
- Events emitted: `library.build_reported` (through `announce.build_reported` of `backend.library.gateway`: a build card
  was accepted). Listens to: none.

## Front door

`backend.build` exports `pipeline` (`state` and `after_build` give presentation, Build and Benchmark the same verdict
and outstanding checks), `documents` (approved project notes), `plan_stages`, `engines`, `workflow`, `work` and `recordings`, each with its own `__all__`. `backend.build.gateway` exports
nothing.

## Tests

`tests/backend/build/`.
