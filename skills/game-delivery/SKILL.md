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

Use this skill in the main conversation once the agreed work is complete. During Plan reviews follow
hermretro:game-planning instead. A build alone opens nothing for the user.

1. Check the agreed scope against the game. Playtest the latest ROM with hermretro:rom-debugging.
   Fix defects and honor open checks. Use `unfinished` only for an authorized preview, first-level review or genuine blocker.
2. Use `chromatic_game_info` to complete or update the title, tagline, description, cover, verified
   button actions and one to three genres. Set `genresFromUser` only for genres the user named.
   Keep approved art. Write a missing README.md or replace starter README text with the game's objective, controls and how to play.
   Preserve the user's own documentation.
3. Show the game with `chromatic_present_game` and submit one `chromatic_build_report`.
   If a replay error requires evidence or an unbound F1 needs a passing finishRun, report first and
   present that same ROM after acceptance. Follow the [tool details](../game-development/references/tools/handing-over.md)
   for refusals and [player recovery](../game-development/references/studio.md#browser-previews) for a missing emulator.
4. Report changes with asset paths, what you tested and gaps. Include each open test ID exactly once
   with its actual result. Use questions for player feedback and up to four suggestions. Keep your reply
   to one or two sentences.

Delivery stays local. For an explicit sharing request use hermretro:hermretro-game-uploading.
Leave screenshot choices, rights confirmation and submission to the user in Share.
