---
name: engine-v3
description: "Build or change a HermRetro V3 game. Compose gameplay, test a ROM or add native plugins."
version: 1.0.0
license: MIT
metadata:
  hermes:
    tags: [chromatic, game-boy, gbdk, c, authoring]
    related_skills: [hermretro:game-design, hermretro:game-delivery, hermretro:pixel-art, hermretro:rom-debugging, hermretro:deployment]
---

# HermRetro V3

* **Resume** with `chromatic_project_inspect {"summary":true}` for source, controls and checks. Preserve existing work.
* **Create** once with `chromatic_project_create {"name":"Dusk","template":"c","select":true,"foundation":"runtime"}`. For [plain C](references/play.md#bare-c) choose `"foundation":"bare"` and edit src/main.c.

In a new runtime game replace assets/art/make.py. Build the defining moment first. Players, controls and endings are optional.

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

After edits run `chromatic_project_script {"script":"assets/art/make.py"}`, then `chromatic_rom_build {}`. Check `verification`, the 160×144 result and a contrasting input or idle. Keep src/baked generated unless you [take ownership](references/plugins.md#own-generated-c).

## Look up just the missing piece

Built-ins activate on use. Search `chromatic_component_search` by mechanic. Try `chromatic_component_inspect {"names":["motion","api:art","api:g.controls"]}` for short examples or an exact signature. Use `{"name":"motion"}` for details. Offline use `g.describe("motion")`.

* [Controls](references/controls.md) · [Movement](references/movement.md) · [Actors](references/actors.md) · [Combat](references/combat.md) · [Levels](references/worlds.md)
* [Art](references/art.md) · [HUD and dialogue](references/interface.md) · [Scenes](references/scenes.md) · [Sound](references/sound.md)
* [RPG](references/rpg.md) · [Tactics](references/strategy.md) · [Saves](references/saves.md) · [Peripherals](references/peripherals.md)
* [Native C](references/native.md) · [Plugins](references/plugins.md) · [ROM checks](references/play.md) · [Debug](references/diagnostics.md)
