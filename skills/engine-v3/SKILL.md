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

Build and test one interaction first, using this page. Player, controls and endings are optional.

* Resume with `chromatic_project_inspect {"summary":true}`. Preserve existing work.
* Create with `chromatic_project_create {"name":"Dusk","template":"c","select":true,"foundation":"runtime"}`. For plain C use `"foundation":"bare"` and edit `src/main.c`.

## First ROM

For runtime, edit `assets/art/make.py`.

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

Run `chromatic_rom_build {"convert":true}` after runtime edits or `{}` for bare C. Check `verification`. Test a negative case. Inspect frames for readability and feedback.

## Common edits

* **Input** — `g.state(energy=3,turns=0)` declares counters. `g.controls(b=("energy","--energy"),after="++turns")` pairs a C guard and action. `g.on("held & J_B","++turns")` runs while held. Use `edge="rise"` to fire once.
* **Actors** — Use markers or pixels. Tiles are 8×8. `g.room` treats `#` as solid. Player defaults include speed 2 and Start to retry. `g.enemy("bat",at=(96,56),behavior="patrol",distance=24)`.
* **Art** — `c=g.canvas()` is 160×144. Try `c.rect(0,80,160,64,1).text(8,88,"PIER")` then `g.background("bay",c)`. Painted walls need [materials](references/art.md). Sprites fit 64×64. Zero and dots are transparent. `g.draw("spark",8,8,when="lit")` accepts C expressions. HUD rows fit 20 cells and cover eight pixels. Reserve digits with `{score:4}`.
* **Tests** — `g.test("tap","right:45",screen=[0,1]).expect(light=2).then("a:4",lit=1)` captures both steps. Use IDs like `first_run`, 1–8 fields per step and `sync=True` without screens for exact ticks.

## When stuck

Look up only missing details. Combine an example and signatures in `chromatic_component_inspect {"names":["encounters","api:g.enemy","api:actor.pose"]}`. Ask `{"name":"api:g.player"}` for forwarded options. For more, open one [topic](references/topics.md). Offline use `g.describe("motion")`.

Built-ins activate on use. Search `chromatic_component_search` by mechanic. Extend with [project plugins](references/plugins.md).
