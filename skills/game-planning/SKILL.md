---
name: game-planning
description: "Plan games, review stages and define acceptance tests."
version: 0.3.1
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, planning, game-design]
    related_skills: [hermretro:game-development, hermretro:c-game-development, hermretro:pixel-art, hermretro:rom-debugging]
---

# Plan a game

Stay with the selected project and engine. Never create a game to answer a question.
Load only the page for the assignment, e.g.
`skill_view("hermretro:game-planning", file_path="references/review.md")`.

## Planning session

- **Build it**. Choose a distinctive mechanic and look where the user leaves room. Propose one brief.
- **Plan first**. Ask about open decisions. Offer distinct designs at each visual review.

Use the [review fields](references/review.md). Wait for Build page approval before creation.
A chat message cannot approve a card.

## Workflow

Recover the current assignment with `chromatic_work_status`. Follow `nextStep` after each call.
Stop for a question or review. For automatic work before delivery call `chromatic_work_submit` with the stage,
revision and summary and continue immediately. Skipping reviews keeps the work due.
For changed scope propose a replacement brief and wait. Preserve unchanged wording and IDs.

During an active first build the backend records approvals and choices and maintains
`GAME-BRIEF.md`, `BACKLOG.md`, `DECISIONS.md` and `TEST-RESULTS.md` under `docs/game/`.
Author only the [test plan](templates/TEST-PLAN.md) there. New first builds require
`docs/game/TEST-PLAN.md` under `projectRoot`. Map every promise in a Markdown table with
`ID` (prefer T1, T2…), `Requirement` (`R1` or `R1, R2`) and `Then` (observable outcome).

Before expanding, play the core loop on the ROM. Use the controls, try a failure or blocked action
where applicable, recover and reach the objective. Check [level design](references/game-design.md)
and [solvability](references/solvability.md). Update affected tests after revisions.
[Replay](../rom-debugging/references/plan-replay.md) passing checks on the latest build.
Use state for mechanics, inspected frames for appearance and player feedback for feel.
Each requirement without state needs its own `visualReason` at verification.
At delivery follow the outstanding calls in order. Never repeat accepted calls.

## Other games

- Older conversations follow their approved list or legacy plan. Use `chromatic_plan_progress`
  only when legacy context requests it. For edits keep existing checks current. When asked to plan
  a change, wait for approval before implementing it.
- Only when explicitly unattended with no interactive review, decide the design, create the project
  and record your own approval. Maintain the [brief](templates/GAME-BRIEF.md),
  [backlog](templates/BACKLOG.md), [decisions](templates/DECISIONS.md) and test plan yourself
  when no live workflow manages them. Build and test the agreed scope. Silence never grants
  approval. Unattended work cannot authorize hardware or publishing.
