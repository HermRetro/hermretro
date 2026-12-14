# backend/build

The Build page's work on a game: its Plan first session, its playtests and its build reports. All of it needs Hermes
and sits in `gateway/`; the root half is its front door (`plan_stages`, `plan_checks`, `playtest`, `pipeline`,
`finish_run` and `recordings` move here from `backend/catalog/` in a later step).

## What it adds

- RPCs (`gateway/build_rpcs.py`): `build`.
- Tools (`gateway/tools.py`): `chromatic_playtest` (`gateway/playtest_tools.py`: binds test-plan checks to recordings
  and replays them through the engine, `gateway/playtest_run.py`), `chromatic_build_report` (`gateway/report_tools.py`,
  held to the game's test plan and the last playtest run by `gateway/report_plan.py` and
  `backend/catalog/plan_checks.py`, its finishable run's recording read by `backend/catalog/finish_run.py`),
  `chromatic_plan_ask`, `chromatic_plan_review` and `chromatic_plan_progress` (`gateway/stage_tools.py`: a Plan first
  game's planning session, its questions, its current review stage and the build's tasks; `gateway/plan_cards.py`
  checks each stage's card).
- Hooks (`gateway/hooks.py`): `pre_tool_call` — holds a Plan first game's tools while its session waits for the user,
  project creation until the brief is approved and the build report until every stage is
  (`backend/catalog/plan_stages.py`).
- Events emitted: `library.build_reported` (through `announce.build_reported` of `backend.library.gateway`: a build card
  was accepted). Listens to: none.

## Front door

`backend.build` and `backend.build.gateway` export nothing.

## Tests

`tests/backend/build/`.
