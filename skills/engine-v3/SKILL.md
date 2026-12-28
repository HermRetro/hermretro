---
name: engine-v3
description: "Create editable games and reusable native game plugins."
version: 1.0.0
license: MIT
metadata:
  hermes:
    tags: [chromatic, game-boy, gbdk, c, authoring]
    related_skills: [hermretro:game-design, hermretro:game-delivery, hermretro:pixel-art, hermretro:rom-debugging, hermretro:deployment]
---

# HermRetro V3

Start with the requested experience and exclusions. A self-running scene can have no player, buttons, text, score or ending.

Create once with `chromatic_project_create {"name":"Dusk","template":"c","select":true,"foundation":"runtime"}`.
For plain GBDK and your own loop choose `"foundation":"bare"` and edit src/main.c. [Check bare C](references/play.md#bare-c) with play-routes.json.
On return use `chromatic_project_inspect {"summary":true}`. Preserve the existing game.

For the runtime replace assets/art/make.py. Include only the systems you need.

```python
from hermretro import Game
g = Game("Lanterns")
g.room("park", ["."*20]*7 + ["..@...*....*........"] + ["."*20]*10)
g.player(at="@")
g.pickup("light", at="*")
g.hud("LIGHTS {light}/2")
g.check("both", "right:44", light=2, overflow=0)
g.build()
```

* Convert edits with `chromatic_project_script {"script":"assets/art/make.py"}`. Keep hand edits outside src/baked unless you [own the unit](references/plugins.md#own-generated-c).
* Build with `chromatic_rom_build {}`. Check verification, inspect failures and replay the finished ROM. Check idle when it matters.
* Search `chromatic_component_search` by mechanic. Inspect `{"name":"motion"}` with `chromatic_component_inspect` for calls, defaults and a tested example. Use names for a short batch. Topics include api:game, api:art, api:maps and api:checks. Offline use `g.describe("motion")`.
* Built-ins activate on use. Use `g.state(score=0)` and `g.controls(a="++score")` for button actions. Use `g.native(code, phase="update")` for per-tick C and `g.helper(file="board.c")` for functions in assets/art. Reusable extensions live in assets/plugins.
* Color is the default. Use `Game(target="compatible")` for both monochrome and color.

[States and controls](references/controls.md) · [Movement and racing](references/movement.md) · [Actors and combat](references/actors.md) · [Worlds and puzzles](references/worlds.md) · [Art and effects](references/art.md) · [HUD and dialogue](references/interface.md) · [Sequences](references/scenes.md) · [RPG](references/rpg.md) · [Cards and tactics](references/strategy.md) · [Sound](references/sound.md) · [Saves](references/saves.md) · [Plugins](references/plugins.md) · [Checks and debugging](references/play.md) · [Experimental peripherals](references/peripherals.md)
