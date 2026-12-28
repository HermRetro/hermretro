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

Keep the selected engine. Before a new brief, let the player design this particular game.
Use `chromatic_plan_ask` with 1–3 independent questions per round. Adapt to each reply.
Cover the open topics and the game's own big decisions. For open ideas aim for 4–6 design
choices including play and look, plus name, cover and start. Use fewer for a specific request.
Offer 2–3 real
[`Name|effect|candidate` choices](references/review-tools.md) each, best first.
Use original art, screens or exact game text. Handle details and routine fixes yourself.
Follow `nextStep`. Discuss questions without editing or dismissing a card.

## Workflow

Keep the brief to concept and scope. Reserve only major decisions needing a build in `brief.topics`.
Use `[]` if fully specified. Create one project only after the user approves `chromatic_plan_review`.
Build in any order. As you start a major open design, show alternatives before building it out.
Ask each reserved topic and new major choice when its examples are ready. Group only related choices
ready together. Compare level layouts before expanding, handling once you can show real play.
Pass its exact label in `topics` per question or `topic` on a comparison. Reuse `art/guided/` from `docs/game/GAME-BRIEF.md`.
Offer an early tested sample unless delegated. Use `chromatic_present_game` with `unfinished` then
`chromatic_plan_ask` to combine play and a choice, or review `level` separately.
Only the user approves. Follow `nextStep`. For longer jobs, `chromatic_plan_progress` tracks tasks
and changed details. See [tool examples](references/review-tools.md) as needed.

On edits, keep prior picks. Apply precise requests directly. Offer [choices](references/review.md)
only when the change leaves a major decision open. Verify the result and follow hermretro:game-delivery.
