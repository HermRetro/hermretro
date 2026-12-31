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

Build and test one interaction first. Read only the page you need.

* Resume with `chromatic_project_inspect {"summary":true}`. [Check uses](references/resources.md) before bulk edits.
* Create once per chat with `chromatic_project_create {"name":"Dusk","template":"c","select":true,"foundation":"runtime"}`. Keep `hr_run()` for [C hooks](references/native.md). For your own loop choose `"foundation":"bare"` at creation and follow [src/main.c](references/bare.md).

## Runtime

Edit `assets/art/make.py` or seed with `chromatic_component_add {"names":["recipe:platformer"]}`. Also try cursor, pointer, shooter, bookmark, undo or tasks.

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

Run `chromatic_rom_build {"convert":true}`. Read `verification` and the screen. `prove` checks that A changed `lit`. Player and endings are optional.

## Common edits

* **Input** — `g.state(energy=3,turns=0)` declares counters. `g.controls(b=("energy","--energy"))` guards the C action. `g.on("held & J_B","++turns")` runs while held.
* **Actors** — Pixels or 8×8 markers. `#` is solid. Speed 2, Start retries by default. `g.enemy("bat",at=(96,56),behavior="patrol",distance=24)`.
* **Art** — `c=g.canvas()` is 160×144. Try `c.rect(0,80,160,64,1).text(8,88,"PIER")` then `g.background("bay",c)`. Painted walls need [materials](references/art.md). Sprites fit 80×64. Dots are transparent. HUD rows fit 20 cells.
* **Tests** — `g.test("tap","right:45",screen=[0,1]).expect(light=2).then("a:4",lit=1)`. `.until(lit=1)` stops on a match. Use `sync=True` for exact ticks.

## Lookups

`chromatic_component_search {"query":"grid cursor","limit":1}` returns `calls` or `inspect`. Batch with `chromatic_component_inspect {"names":["encounters","api:g.enemy","api:actor.pose"]}`. One name shows options. Open a [topic](references/topics.md) or [write a plugin](references/plugins.md).
