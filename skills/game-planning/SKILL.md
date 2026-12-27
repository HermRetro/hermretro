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

Keep the selected engine. Before making a game, use `chromatic_plan_ask` for 1–3 open design choices.
Offer 2–3 `Name|short concrete effect` examples each, best first. Desktop draws previews locally.
Stop without repeating them. Discuss questions without editing or dismissing a card.

## Workflow

Show a short brief with `chromatic_plan_review`. Create one project only after the user approves.
HermRetro saves the brief and choices in `docs/game/GAME-BRIEF.md`. Build in any order.
Offer a creative choice from the approved brief and a tested sample unless delegated. To combine them,
use `chromatic_present_game` with `unfinished` then `chromatic_plan_ask`. Otherwise review `level` separately.
Only the user approves. Follow `nextStep`. For longer jobs, `chromatic_plan_progress` tracks tasks
and changed details. See [tool examples](references/review-tools.md) as needed.

Before later edits offer [choices](references/review.md) or a single proposal for a precise request.
Keep prior picks. Verify the requested behavior and follow hermretro:game-delivery.
