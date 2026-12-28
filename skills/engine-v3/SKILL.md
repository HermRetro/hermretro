---
name: engine-v3
description: "Build V3 games, test ROMs and write native game plugins."
version: 1.0.0
license: MIT
metadata:
  hermes:
    tags: [chromatic, game-boy, gbdk, c, authoring]
    related_skills: [hermretro:game-design, hermretro:game-delivery, hermretro:pixel-art, hermretro:rom-debugging, hermretro:deployment]
---

# HermRetro V3

Prove one interaction early. Player, controls and endings are optional.

* Resume with `chromatic_project_inspect {"summary":true}`. [Check uses](references/resources.md) before bulk edits.
* Start with `chromatic_project_create {"name":"Dusk","template":"c","select":true,"foundation":"runtime"}` for built-ins and native plugins. Choose `"foundation":"bare"` for your own C loop in `src/main.c`.

## First ROM

Edit `assets/art/make.py`. For tested starts use `chromatic_component_inspect {"name":"recipe:platformer"}` or recipe:shooter, recipe:bookmark, recipe:undo, recipe:pointer, recipe:tasks.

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
g.check("dock","right:45 right+a:30",lit=1,won=1,overflow=0,screen=True)
g.build()
```

Run `chromatic_rom_build {"convert":true}` or `{}` for bare C. Check `verification`, a negative case and the visible result.

## Common edits

* **Input** — `g.state(energy=3,turns=0)` declares counters. `g.controls(b=("energy","--energy"))` pairs a C guard and action. `g.on("held & J_B","++turns")` runs while held.
* **Actors** — Use pixels or markers on 8×8 tiles. `#` is solid. Player defaults include speed 2 and Start to retry. `g.enemy("bat",at=(96,56),behavior="patrol",distance=24)`.
* **Art** — `c=g.canvas()` is 160×144. Try `c.rect(0,80,160,64,1).text(8,88,"PIER")` then `g.background("bay",c)`. Painted walls need [materials](references/art.md). Sprites fit 64×64. Dots are transparent. HUD rows fit 20 cells.
* **Tests** — `g.test("tap","right:45",screen=[0,1]).expect(light=2).then("a:4",lit=1)` captures both steps. Use 1–8 fields per step. For exact ticks use `sync=True` without screens.

## Lookups

Search by mechanic with `chromatic_component_search`. Built-ins activate on use. Batch examples and signatures in `chromatic_component_inspect {"names":["encounters","api:g.enemy","api:actor.pose"]}`. Ask for one name to see options. Open one [topic](references/topics.md) or [write a plugin](references/plugins.md).
