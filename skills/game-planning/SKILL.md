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

**Build it** decides open details and proposes one brief. **Plan first** asks about unresolved
choices first. Use the [review fields](references/review.md) and wait for Build page approval
before creation. A chat message cannot approve a card.

## Workflow

Recover the current assignment with `chromatic_work_status`. Follow `nextStep` after each call.
Stop for a question or review. For automatic work before delivery call `chromatic_work_submit` with the stage,
revision and summary and continue immediately. Skipping reviews keeps the work due.
For changed scope propose a replacement brief and wait. Preserve unchanged wording and IDs.

During an active first build the backend records approvals and choices and maintains
`GAME-BRIEF.md`, `BACKLOG.md`, `DECISIONS.md` and `TEST-RESULTS.md` under `docs/game/`.
Author only the [test plan](templates/TEST-PLAN.md) there using the absolute path from
`projectRoot`. Map approved requirements (R1, R2…) to new tests (T1, T2…). Preserve existing IDs.
Use [level design](references/game-design.md) and [solvability](references/solvability.md) for layouts.
After revisions update affected tests, rebuild and [replay](../rom-debugging/references/plan-replay.md).
At verification link each requirement to passing checks. Include state where possible or give
`visualReason` for frame-only coverage. Keep human feedback separate.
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
