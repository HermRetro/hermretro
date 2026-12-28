# backend/build

The Build page's work on a game: its Guided session, its playtests and its build reports. Its root half, which the
broker loads, keeps a Guided session across builds and edits. `plan_stages.py` handles the active decision,
preferences, tasks and tool restrictions. `plan_state.py` reads stored sessions. `plan_live.py` starts new games
with creation and enforces player reservations and real previews. `decision_types.py` keeps equivalent labels
together and checks the medium. `plan_activity.py` recognizes new work and reserves a playtest.
`gateway/route_preview.py` draws a route from the same points saved for the game. `plan_interview.py` reopens dependent
questions when an answer changes and preserves older interview sessions. `plan_requirements.py` checks outstanding decisions and sample
freshness. `plan_fields.py` validates the inputs and `plan_choices.py` keeps
approved choices, prior decisions and agent notes. The same feature owns the test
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
  `backend/build/plan_checks.py`, its finishable run's recording read by `backend/build/finish_run.py`),
  `chromatic_event_examples` (`gateway/event_examples.py` reads the local GB Studio catalog),
  `chromatic_plan_ask`, `chromatic_plan_review` and `chromatic_plan_progress` (`gateway/stage_tools.py`: a Guided
  game's questions, current review and tasks. `gateway/plan_cards.py`
  checks the visual cards and `gateway/plan_documents.py` keeps the game's brief. `gateway/plan_audio.py` captures ROM excerpts for sound and playtest reviews through the pinned Desktop player in
  `gateway/sound_capture.cjs` and serves its stereo samples through the `build` RPC's `sound` action).
- `gateway/plan_previews.py` prepares original game materials and saves approved files.
  `gateway/preview_repairs.py` groups errors and keeps failed drafts briefly in memory for that same
  chat and review. A correction passes the full validation again. `gateway/draft_art.py`
  handles PNGs, palettes, pixel rows and layouts from a project tile sheet. `gateway/draft_scene.py`
  draws screens and short animations from shared layers and chosen art. `gateway/game_clips.py` uses the same player for gameplay frames
  and the broker's private builds for variations on integer settings in `tuning.py`.
- `gateway/hooks.py` checks the active decision in `pre_tool_call`. A new Guided game waits for
  an approved brief before creation. `plan_topics.py` keeps the user's reserved design choices independent
  of build order. Tasks can reserve a new decision as work starts. A topic can share a card with a playtest.
  Clear edits proceed directly. Open decisions wait for the
  user. Delegation is handled by `plan_stages.py`. The `post_tool_call` hook keeps the approved
  brief with the project created for it.
- Events emitted: `library.build_reported` (through `announce.build_reported` of `backend.library.gateway`: a build card
  was accepted). Listens to: none.

## Front door

`backend.build` exports `pipeline` (`state` and `after_build` give presentation, Build and Benchmark the same verdict
and outstanding checks), `authoring` (HermRetro parent only, optional iteration advice, safety copies and replay repair),
`plan_activity`, `plan_stages`, `tuning` and `recordings`, each with its own `__all__`, and `replay_build` for optional replay after a successful build. `backend.build.gateway` exports nothing.

## Tests

`tests/backend/build/`.
