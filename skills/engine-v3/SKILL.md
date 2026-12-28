---
name: engine-v3
description: "Build or edit a HermRetro V3 game, verify a ROM or extend gameplay with plugins."
version: 1.0.0
license: MIT
metadata:
  hermes:
    tags: [chromatic, game-boy, gbdk, c, authoring]
    related_skills: [hermretro:game-design, hermretro:game-delivery, hermretro:pixel-art, hermretro:rom-debugging, hermretro:deployment]
---

# HermRetro V3

* **Resume** with `chromatic_project_inspect {"summary":true}`. Keep existing source, controls and tests intact unless changing them.
* **New** — `chromatic_project_create {"name":"Dusk","template":"c","select":true,"foundation":"runtime"}`. For [plain C](references/play.md#bare-c) choose `"foundation":"bare"` and edit src/main.c.

Build the defining interaction from this page first. Players, input and endings are optional. Replace assets/art/make.py in a new runtime game.

```python
from hermretro import Game
g = Game("Lanterns")
g.room("park", ["."*20]*7 + ["..@...*....*...D...."] + ["."*20]*10)
g.player(at="@")
g.pickup("light", at="*")
g.door("dock", at="D", requires={"light":2})
g.hud("LIGHTS {light}/2")
g.check("dock", "right:70", light=2, won=1, overflow=0, screen=True)
g.build()
```

* Use markers or pixels `at=(16,56)`. Tiles are 8×8, `#` solid. Default player speed is 2. Start resets with a player.
* For a fresh press use `g.state(ink=2)`, `g.controls(a=("ink","--ink"))` and `g.check("use","a:8",ink=1)`. Pairs are C (condition, action).

Run `chromatic_project_script {"script":"assets/art/make.py"}` then `chromatic_rom_build {}`. Check `verification`, the 160×144 frame and a contrasting input or idle. Keep src/baked [generated](references/plugins.md#own-generated-c).

## Look up only what blocks the edit

Built-ins activate on use. Search `chromatic_component_search` by mechanic. Batch signatures with `chromatic_component_inspect {"names":["api:g.sprite","api:actor.pose","api:canvas.rect"]}`. For an example use `{"name":"motion"}` or offline `g.describe("motion")`.

* [Buttons](references/controls.md) · [Movement](references/movement.md) · [Enemies](references/actors.md) · [Maps](references/worlds.md)
* [Pixels](references/art.md) · [HUD](references/interface.md) · [Cutscenes](references/scenes.md) · [Sound](references/sound.md)
* [RPG](references/rpg.md) · [Tactics](references/strategy.md) · [Saves](references/saves.md) · [Devices](references/peripherals.md)
* [C](references/native.md) · [Plugins](references/plugins.md) · [Checks](references/play.md) · [Debug](references/diagnostics.md)
