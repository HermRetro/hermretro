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

## Guided session

Keep the selected engine. Ask only about major open decisions that change the core play, overall look
or feel. Handle details, implementation and routine fixes yourself. Batch 1–3 related choices in
`chromatic_plan_ask` with 2–3 real
[`Name|effect|candidate` choices](references/review-tools.md) each, best first.
Start with reusable art or exact game text. If the choice needs gameplay, offer the brief first.
Stop without repeating them. Discuss questions without editing or dismissing a card.

## Workflow

Show a short brief with `chromatic_plan_review`. Create one project only after the user approves.
Build in any order. Use the chosen files in `art/guided/` listed in `docs/game/GAME-BRIEF.md`.
Offer a major choice and a tested sample unless delegated. Earlier picks count. To combine them,
use `chromatic_present_game` with `unfinished` then `chromatic_plan_ask`. Otherwise review `level` separately.
Only the user approves. Follow `nextStep`. For longer jobs, `chromatic_plan_progress` tracks tasks
and changed details. See [tool examples](references/review-tools.md) as needed.

On edits, keep prior picks. Apply precise requests directly. Offer [choices](references/review.md)
only when the change leaves a major decision open. Verify the result and follow hermretro:game-delivery.
