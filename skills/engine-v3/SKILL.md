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

Build one playable interaction first. Stay on this page until a specific edit needs a lookup. Players, controls and endings are optional.

* Resume with `chromatic_project_inspect {"summary":true}`. Preserve existing work.
* Create once with `chromatic_project_create {"name":"Dusk","template":"c","select":true,"foundation":"runtime"}`. For plain C choose `"foundation":"bare"` and edit src/main.c.

## First ROM

In a new runtime game adapt this in assets/art/make.py.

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

Run `chromatic_project_script {"script":"assets/art/make.py"}` then `chromatic_rom_build {}`. Keep src/baked generated. Check `verification`, actual frames and a contrasting input.

## Common edits

* **State** — `g.state(energy=3,turns=0,power=0)` declares counters. `g.controls(b=("energy","--energy"),after="++turns")` handles fresh presses with C condition and action. `g.on("held & J_B","++power")` runs while held.
* **Movement** — Place by marker or pixel `at=(16,56)`. Player speed defaults to 2. Start resets with a player. Tiles are 8×8, `#` solid. Try `g.enemy("bat",at=(96,56),behavior="patrol",distance=24)`.
* **Drawing** — `c=g.canvas()` is 160×144. Try `c.rect(0,80,160,64,1).text(8,88,"PIER")` and `g.background("bay",c)` instead of a room. Sprite pixels 0 and . are transparent. `g.draw("spark",8,8,when="lit")` accepts C expressions. HUD rows take eight pixels at the bottom. Reserve digits with `{score:4}`.
* **Testing** — `g.test("tap","right:45").expect(light=2).then("a:4",lit=1)` checks 1–8 fields per step. Use `sync=True` for exact ticks or `screen=True` to capture.

## When blocked

Built-ins activate on use. Search `chromatic_component_search` by mechanic. Get examples with `chromatic_component_inspect {"name":"motion"}` or batch signatures with `{"names":["api:g.enemy","api:actor.pose","api:canvas.palette"]}`. Offline use `g.describe("motion")`.

For unfamiliar mechanics open one [topic](references/topics.md). Add missing capabilities with [project plugins](references/plugins.md).
