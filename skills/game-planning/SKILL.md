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

Keep the selected engine. On new games and edits, help the user shape what they will see, hear and do.
Offer a recommendation with a concrete effect on play. Use `chromatic_plan_ask` to batch related choices.
Act on clear directions. Answer advice requests without editing or dismissing an open card.

## Workflow

Show a short brief with `chromatic_plan_review`. Create one project only after the user approves.
HermRetro saves the brief and choices in `docs/game/GAME-BRIEF.md`. Build in any order.
Offer a tested sample early. Use [reviews](references/review.md) at decisions that matter.
Only the user approves. Follow `nextStep`. For longer jobs, `chromatic_plan_progress` tracks tasks
and changed details. See [tool examples](references/review-tools.md) as needed.

Keep agreed choices on later edits. Verify the requested behavior and follow hermretro:game-delivery.
