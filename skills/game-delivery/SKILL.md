---
name: game-delivery
description: "Present a tested game, update its card and report changes."
version: 1.0.0
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, game-delivery]
    related_skills: [hermretro:rom-debugging, hermretro:game-planning, hermretro:hermretro-game-uploading]
---

# Deliver the game

Deliver completed work in the main conversation. During Guided reviews follow hermretro:game-planning.
Building alone opens nothing.

1. Verify scope. Playtest the latest ROM with hermretro:rom-debugging. Fix defects and honor open checks.
   Describe any unfixable blocker in the report summary and stop without presenting. Use `unfinished` on reports only
   when required, on presentations only for requested previews or first-level review.
2. On first delivery and revisions, use `chromatic_game_info` to supply missing or inaccurate title, tagline,
   description, verified controls and one to three genres. Set `genresFromUser` only for user-named genres.
   Keep existing cover art, approved scope and user documentation unless asked. Supply new art when in scope.
   Without a cover, save the other fields separately. Studio can capture a local thumbnail.
   Replace missing or starter README.md with the objective, controls and how to play.
3. Show the tested game with `chromatic_present_game` even with incomplete cards. Benchmarks require complete cards including cover.
   Submit one `chromatic_build_report`. If replay errors require evidence or unbound F1 needs a passing finishRun,
   report first and present the same ROM after acceptance. See [refusals](../game-development/references/tools/handing-over.md)
   and [player recovery](../game-development/references/studio.md#browser-previews).
4. Report changes with asset paths, tests, gaps and up to four suggestions. Include each open test ID exactly
   once with its actual result. Each feedback question's `check` must match a different exact `untested` line or check ID.
5. Reply in one or two short sentences about changes and blockers. Skip test lists, retries and suggestions.
   For art edits, name the change. Image checks never count as gameplay.

Delivery stays local. For explicit sharing requests use hermretro:hermretro-game-uploading.
Leave marketplace screenshot choices, rights confirmation and submission to the user.
