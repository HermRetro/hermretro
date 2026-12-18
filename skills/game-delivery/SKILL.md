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
hermretro:game-planning instead. Look up delivery tools here, once testing is done. A build alone opens nothing for the user.

1. Check the agreed scope against the game. Playtest the latest ROM with hermretro:rom-debugging.
   Fix defects and honor open checks. Describe any unfixable blocker in the report summary and stop without presenting.
   Use `unfinished` on the report only if the gate requires it.
   Present with `unfinished` only for a user-requested preview or the first-level review.
2. Fill missing or inaccurate fields with `chromatic_game_info` on first delivery and revisions. Include the title,
   tagline, description, verified button actions and one to three genres. Set `genresFromUser` only for genres the user named.
   Keep existing cover art, approved scope and user documentation unless asked to change them.
   Supply a new cover when in scope. If unavailable, save the other fields separately. Studio can use a local
   gameplay thumbnail. A missing cover or incomplete card must never delay local presentation.
   For a missing or starter README.md, write the game's objective, controls and how to play.
3. After each tested delivery, show the game with `chromatic_present_game` and submit one `chromatic_build_report`.
   If a replay error requires evidence or an unbound F1 needs a passing finishRun, report first and
   present that same ROM after acceptance. Follow the [tool details](../game-development/references/tools/handing-over.md)
   for refusals and [player recovery](../game-development/references/studio.md#browser-previews) for a missing emulator.
4. Report changes with asset paths, what you tested and gaps. Include each open test ID exactly once
   with its actual result. Each feedback question's `check` must match a different exact `untested` line or check ID.
   Offer up to four suggestions. Reply in one or two sentences.

Delivery stays local. For an explicit sharing request use hermretro:hermretro-game-uploading.
Leave marketplace screenshot choices, rights confirmation and submission to the user.
