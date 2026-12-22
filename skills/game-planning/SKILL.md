---
name: game-planning
description: "Plan games, review stages and define acceptance tests."
version: 0.3.1
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, planning, game-design]
    related_skills: [hermretro:game-design, hermretro:game-delivery, hermretro:pixel-art, hermretro:rom-debugging]
---

# Plan a game together

Keep the selected engine. Never create projects for questions.
Use hermretro:game-design for mechanics and progression throughout the game.
Before proposing scope, identify mechanics that need custom code. Preserve the requested gameplay
and plan within the selected engine.

## Guided session

In Guided, open [review instructions](references/review.md) with
`skill_view("hermretro:game-planning", file_path="references/review.md")`.
See [tool examples](references/review-tools.md) when needed. Before brief approval, look up only the next Guided tool. Ask unresolved questions with
`chromatic_plan_ask` or show the brief with `chromatic_plan_review`. Keep the plan panel current.
Follow `nextStep` after each question set or review card. Only the user approves on the Build page.

Create nothing until brief approval. Then create one project and work on the current stage and any delegated
stage before it. HermRetro keeps the approved brief and choices in `docs/game/GAME-BRIEF.md`. Preserve selected
art and tuning. Use hermretro:pixel-art for artwork.
Only the first level review presents an unfinished game. Never submit a report during review.

## Workflow

Show each card as soon as its own work is ready, then do what `nextStep` allows while the user decides.
After approvals or Finish for me, maintain `chromatic_plan_progress`, finish the entire brief and use
hermretro:game-delivery.
