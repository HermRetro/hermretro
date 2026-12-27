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

Create once with `chromatic_project_create {"name":"Dusk","template":"c","select":true,"foundation":"runtime"}`.
For plain GBDK choose `"foundation":"bare"`. Own the loop in C when that fits.
On return use `chromatic_project_inspect {"summary":true}` for the last conversion's plugins, actors, rooms, estimated costs and check names.
Use `Game(target="compatible")` to support monochrome Game Boy and color. The default is color only.
The V3 template follows the target automatically. Bare C uses gbdk.json.

Start from the requested experience. Include only what suits the game. A passive world, an endless game or a single gesture needs no menu, scoring or ending.
After editing assets/art/make.py run `chromatic_project_script {"script":"assets/art/make.py"}`.
Build with `chromatic_rom_build {}`. Verify the defining behavior early and retest the finished ROM.

The runtime starts with an editable example. Replace assets/art/make.py with your game. Native rules use C expressions and GBDK button masks.

```python
from hermretro import Game
g = Game(seed=7, taps=0)
g.use("drift", speed=2)
g.sprite("bug", "..1..1.. ...11... .233332. 23333332 .233332. ..1..1..")
g.draw("bug", "hrp_drift_x", "hrp_drift_y")
g.on("pressed & J_A", "++taps")
g.check("tap", "a:4 -:6", taps=1)
g.build()
```

Use `chromatic_component_search` by mechanic, then inspect by name. For an original mechanic write g.native(code, phase="update") or create a reusable plugin. In C, held, pressed and released are button masks. Keep hand edits outside src/baked.

[Plugins](references/plugins.md) · [Graphics](references/art.md) · [Checks](references/play.md) · [Sound](references/sound.md) · [Saves](references/saves.md) · [RPG systems](references/rpg.md) · [Scenes](references/scenes.md) · [Worlds](references/worlds.md) · [Movement](references/movement.md) · [Actors](references/actors.md)

[Card games](references/strategy.md)

[Experimental peripherals](references/peripherals.md)
