---
name: game-delivery
description: "Present a tested game, update its card and report changes."
version: 1.0.0
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, game-delivery]
    related_skills: [hermretro:rom-debugging, hermretro:hermretro-game-uploading]
---

# Deliver the game

Deliver completed work in the main conversation.

1. Verify scope. Playtest the latest ROM with hermretro:rom-debugging. Fix defects and honor open checks.
   For a requested finish, report F1 with a continuous final-ROM run. If unverified, name the gap
   and mark report and preview `unfinished`. For broken builds, describe the blocker in the report summary and stop without presenting.
2. Use `chromatic_game_info` to correct title, tagline,
   description, verified controls and one to three genres. Set `genresFromUser` only for user-named genres.
   Keep existing cover art, approved scope and user documentation unless asked. Supply new art when in scope.
   Without cover art, save other fields separately.
   Replace missing or starter README.md with any `cover.png` image, a Download link to `build/game.gbc`
   (or `build/game.gb`), objective, controls and how to play. Never link or name `docs/`.
3. Show the tested game with `chromatic_present_game` even with incomplete cards. Benchmarks require complete cards including cover.
   Submit one `chromatic_build_report`. If replay errors require evidence or unbound F1 needs a passing finishRun,
   report first and present the same ROM after acceptance. Check the returned next step on refusal.
4. Report changes with asset paths, tests, gaps and up to four suggestions. Include each open test ID exactly
   once with its actual result. Each feedback question's `check` must match a different exact `untested` line or check ID.
5. Reply in one or two short sentences about changes and blockers. Skip test lists, retries and suggestions.
   For art edits, name the change. Image checks never count as gameplay.

Delivery stays local. For explicit sharing requests use hermretro:hermretro-game-uploading.
Leave marketplace screenshot choices, rights confirmation and submission to the user.
