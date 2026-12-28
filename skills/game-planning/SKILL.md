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

Start one small working piece in the selected engine. Build in any order. Let the player shape each
major choice before extending the game in that direction. Ask one question when its examples are ready.
Use `chromatic_plan_ask` with a topic and two or three real [alternatives](references/review-tools.md).
Recommend one. Reuse the chosen material. Decide routine details and honor clear requests.

Use the game's art, playable routes, sounds or actual writing. Let the player name the game, choose
its cover and shape the opening as those decisions arise. Keep explicit choices, including direct entry.
Use the exact label for a reserved topic. HermRetro keeps decisions in `docs/game/GAME-DESIGN.md`.
Stop when a playtest opens. Otherwise, unless delegated, present the tested slice with `chromatic_present_game` and `unfinished`,
then combine play with a question or use `chromatic_plan_review` at `level`.
Use `chromatic_plan_progress` for optional tasks and changed details. Follow `nextStep`. Leave cards open for discussion.

Continue [Guided decisions](references/review.md) on edits. Verify changes. Follow hermretro:game-delivery.
In a saved session requesting a brief, finish its existing reviews before creating a project.
