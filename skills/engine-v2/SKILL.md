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

Start from the brief. Decide what the player should experience, what must stay absent and how you could tell it worked. Invent the mechanics, timing, viewpoint, art and sound before choosing tools. Keep the user's unusual details, even when they cost more code. Include only the structure the design calls for.

Create once with `chromatic_project_create` and `{"name":"Dusk","template":"c","select":true,"foundation":"runtime"}`. Choose the foundation that fits. On return use `chromatic_project_inspect {"summary":true}` and keep existing work.

* **bare** gives you GBDK `src/main.c` and `gbdk.json`. Own `main()`, timing, rendering, input and data. No library or conversion required.
* **runtime** supplies an empty `game() BANKED` in `src/main.c`, editable C helpers and replaceable art. Use any subset. Omit foundation only to start with the example.
* With the runtime you can write art alone in `assets/art/make.py`, generate C parts with `studio.Game`, inject native code, run your own loop or take over the source. No input required. Use `g.loop(start="immediate", restart="manual")` to let rules run freely. After art script edits run `chromatic_project_script {"script":"assets/art/make.py"}`. Keep hand edits outside `src/baked/`.

For a specific reusable piece, `chromatic_component_search` accepts a query. Inspect the source before adopting it. Write your own whenever that fits better.

All paths use `chromatic_rom_build {}`, symbols, debugging, optional `play-routes.json` and live play. Test the defining behavior early, then verify the complete brief on the latest ROM. Check waiting as deliberately as input. Report real compromises and uncovered behavior. A missing helper is a reason to write your own code.

[Rules and C](references/studio.md) · [Art](references/art.md) · [Checks and replay](references/play.md) · [Runtime and storage](references/runtime.md) · [Sound](references/sound.md) · [Design](references/design.md)
