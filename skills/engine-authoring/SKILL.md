---
name: engine-authoring
description: "Build games with HermRetro Engine and test ROMs."
version: 1.0.0
license: MIT
metadata:
  hermes:
    tags: [chromatic, game-boy, gbdk, c, authoring]
    related_skills: [hermretro:game-design, hermretro:game-delivery, hermretro:pixel-art, hermretro:rom-debugging, hermretro:deployment]
---

# HermRetro Engine

Create once with `chromatic_project_create {"name":"Dusk","template":"c","select":true,"foundation":"runtime"}`. Resume with `chromatic_project_inspect {"summary":true}`.

Edit `assets/art/make.py`. Keep `hr_run()`. Test one interaction first.

```python
from hermretro import Game
g = Game("Lanterns", lit=0)
g.room("park", ["."*20]*7 + ["..@...*....*...D...."] + ["."*20]*10)
g.sprite("spark", ".2. 232 .2.", "181730 376182 f2ad42 fffab0")
g.player(at="@")
g.pickup("light", at="*", sprite="spark")
g.controls(a=("light==2", "lit=1"))
g.door("dock", at="D", when="lit", block=True)
g.hud("{light}/2   A IGNITE")
g.check("dark","right:70",light=2,won=0)
g.check("dock","right:45 right+a:30",lit=1,won=1,overflow=0,screen=True).prove("a",field="lit")
g.build()
```

Run `chromatic_rom_build {"convert":true}`. Check `verification` and the screen. `prove` tests whether A changed lit.

* No player required. For [grid movement](references/grid.md) use `g.grid("cell",4,3,walls=[5])`, `g.once("warp","b","cell=0")` and `g.retry()`. Use game_mode, level_id and game_reset for reserved names.
* `g.controls(b=("energy","--energy"))` acts on a press. `g.on("held & J_B","++turns")` runs while held. Declare fields with `g.state(energy=3,turns=0)`.
* [Art](references/art.md) uses 160×144 pixels, 8×8 cells and 20 HUD columns. `c=g.canvas().rect(0,80,160,64,1).text(8,88,"PIER")` then `g.background("bay",c)`.
* Seed a new project with `chromatic_component_add {"names":["recipe:grid"]}` or try recipe:platformer. Batch lookups with `chromatic_component_inspect {"names":["api:g.enemy","api:actor.pose"]}`. One name shows options.

[Topics](references/topics.md) · [Tests](references/play.md) · [Resources](references/resources.md) · [C hooks](references/native.md) · [Plugins](references/plugins.md)

Use `g.helper` and `g.native` for custom C. For full control of the loop choose `"foundation":"bare"` at creation and edit [src/main.c](references/bare.md).
