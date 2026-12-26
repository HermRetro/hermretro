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

Start with `chromatic_project_create {"name":"Dusk","template":"c","select":true}` or resume with `chromatic_project_inspect {"summary":true}`. Keep existing formats.

Write `assets/art/make.py` to generate editable C. `Game` packs rooms, actors, triggers, controls and tests. Use `g.native` for custom code or write `src/main.c` directly. Both can use `Paint` and goal search.

```python
from studio import Game,Paint,scene,motif,sprite_flat
p=Paint(160,144,"241737 583855 feb669")
scene("dusk",p.sky([0,1,2]).image)
sprite_flat("moth",fly=motif("1..1 1221 .11.","fff393 ff7052",scale=2))
g=Game(x=16,y=72,wind=1)
g.on("tapA","wind=-wind")
g.on(1,"x=clamp(x+dx,4,155); y=clamp(y+wind,6,128)")
g.on("x>142 and y<32","win()")
g.draw("moth_fly",mirror="wind<0")
g.hud("SUNRISE",when="won")
g.check("turn","a:4",wind=-1,screen=True)
g.write()
```

After edits in `assets/art/`, run `chromatic_project_script {"script":"assets/art/make.py"}`. Keep hand edits outside `src/baked/`. Read `success` and `routeChecks` from `chromatic_rom_build {}`. Record an ending check with `chromatic_emulator_run {"romPath":"<path>","verify":"finish"}` or play manually per hermretro:game-delivery.

[Rules and C](references/studio.md) · [Art](references/art.md) · [Checks and replay](references/play.md) · [Runtime](references/runtime.md) · [Sound](references/sound.md) · [Design](references/design.md)
