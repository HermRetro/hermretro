# Import a GB Studio 4.x game

Search one event by ID or title, e.g. `chromatic_component_search {"query":"studio:Actor Move To"}`.
In a recipe use `StudioProject.support("EVENT_ACTOR_MOVE_TO")`. Check actual arguments with a project.

Start a separate HermRetro Engine runtime game. Put one `.gbsproj`, `project/`, `assets/` and any `plugins/`
in `assets/source.zip`. Include only files you intend to share. The portable converter also accepts
a folder or a project file.

Keep the original `_version` and `_release`. HermRetro Engine recognizes the older 4.1.0 release 1 and
4.2.0 releases 1–9 formats. Source searches and overrides use the original values.
For old projects, check sprite bounds and text speeds after conversion.

Color and mixed projects select `gbc` and `compatible`. Mono defaults to `compatible` for color hardware.
For a single-speed mono cartridge use `StudioProject("assets/source.zip",target="dmg")`.
Check the reported `target`, then verify the busiest scene at that speed.

```python
from hermretro import StudioProject
p=StudioProject("assets/source.zip")
report=p.report(limit=3)
if not report["ready"]:
    raise ValueError(report)
g=p.game()
g.test("move","-:20",sync=True).expect(hero={"x":72}).then(
    "right:3 -:24",hero={"x":80},overflow=0)
g.build()
```

The check waits for the blank starter’s reveal at tile (9,9), then moves one tile.
Replace it with one interaction from the source game.
Each `p.game()` gives a fresh copy. Use `p.ids("scene")` for source IDs and
`p.name("variable","0")` for a field name in a check. After conversion trace resources with
`chromatic_component_list {"inventory":{"folder":"game","query":"scene:ID"}}`.

* **Blocked** — Read the first source location and `suggestions` in the short report.
  [Repair sources or map custom plugins](studio-ports.md). Source files stay unchanged.
* **Ready** — Review `p.report()["changes"]` and [check the affected mechanics](studio-checks.md).
  Test both outcomes on the ROM. Successful conversion alone cannot verify play.
