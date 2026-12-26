---
name: engine-v2
description: "Build games with the editable HermRetro V2 runtime."
version: 1.0.0
license: MIT
metadata:
  hermes:
    tags: [chromatic, game-boy, gbdk, c, authoring]
    related_skills: [hermretro:game-design, hermretro:game-delivery, hermretro:pixel-art, hermretro:rom-debugging, hermretro:deployment]
---

# HermRetro V2

1. Create with `chromatic_project_create {"name":"Your game","template":"c","select":true}`. Resume with `chromatic_project_inspect {"summary":true}`. Keep existing games in their original format.
2. After approvals, try one original action in `src/main.c` within five minutes. Use temporary art and a real goal. The starter demonstrates `chromatic_rom_build {"quickCheck":{"button":"right","variable":"x"}}`. Adapt the button and state. Check `success`, `routeChecks` and the picture.
3. Revisit the full design. Give each area a decision, a way to learn it and a payoff. Include a reachable ending and a quick retry.
4. Edit or replace any runtime file. Read `src/core.h`. Each tick, read `held` and `pressed`, update the world, call `spr` per actor, then `frame()`.
5. Edit `assets/art/make.py`. After changes under `assets/art/`, run `chromatic_project_script {"script":"assets/art/make.py"}`. Inspect `assets/preview.png` and the ROM. Keep hand edits outside `src/baked/`.
6. Play each challenge, losses and recovery. Recheck with recorded input on the final ROM. Follow hermretro:game-delivery.

* [Play and diagnose](references/play.md) for saved routes, screenshots, variables, build errors and replay.
* [Runtime](references/runtime.md) for scrolling, actors, camera, dialogue, animation, memory and saves.
* [Artwork](references/art.md) for painted backgrounds, sprites, lettering and palettes.
* [Sound](references/sound.md) for instruments, sections, layers and effects.
* [Game design](references/design.md) for optional ideas, pacing, variety and a finish pass.
