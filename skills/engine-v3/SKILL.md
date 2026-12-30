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

Prove one interaction early. Player and endings are optional.

* Resume with `chromatic_project_inspect {"summary":true}`. [Check uses](references/resources.md) before bulk edits.
* Start `chromatic_project_create {"name":"Dusk","template":"c","select":true,"foundation":"runtime"}`. Keep `hr_run()` for [C hooks](references/native.md). Use `"foundation":"bare"` to own `src/main.c`.

## First ROM

Write `assets/art/make.py` or seed a fresh runtime with `chromatic_component_add {"names":["recipe:platformer"]}`. Also try cursor (grid), pointer, shooter, bookmark, undo or tasks.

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
g.test("dock","right:45 right+a:30",screen=True).expect(lit=1,won=1,overflow=0).prove("a",field="lit")
g.build()
```

Run `chromatic_rom_build {"convert":true}` or `{}` for bare C. Check `verification` and the screen. Here `prove` replays without A to confirm the input mattered.

## Common edits

* **Input** — `g.state(energy=3,turns=0)` declares counters. `g.controls(b=("energy","--energy"))` pairs a C guard and action. `g.on("held & J_B","++turns")` runs while held.
* **Actors** — Use pixels or 8×8 tile markers. `#` is solid. Defaults are speed 2 and Start to retry. `g.enemy("bat",at=(96,56),behavior="patrol",distance=24)`.
* **Art** — `c=g.canvas()` is 160×144. Try `c.rect(0,80,160,64,1).text(8,88,"PIER")` then `g.background("bay",c)`. Painted walls need [materials](references/art.md). Sprites fit 64×64. Dots are transparent. HUD rows fit 20 cells.
* **Tests** — `g.test("tap","right:45",screen=[0,1]).expect(light=2).then("a:4",lit=1)`. `.until(lit=1)` stops when lit becomes 1. Use `sync=True` for exact ticks.

## Lookups

Try `chromatic_component_search {"query":"grid cursor","limit":1}`. Use `calls` or `inspect`. Batch with `chromatic_component_inspect {"names":["encounters","api:g.enemy","api:actor.pose"]}`. One name shows options. Open a [topic](references/topics.md) or [write a plugin](references/plugins.md).
