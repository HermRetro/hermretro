# Import a GB Studio 4.x game

For one command use `chromatic_component_search {"query":"EVENT_CAMERA_MOVE_TO"}` or
`StudioProject.support("EVENT_CAMERA_MOVE_TO")`. Check actual arguments with a project.

Start a separate V3 runtime game. Put one `.gbsproj`, `project/`, `assets/` and any `plugins/`
in `assets/source.zip`. Include only files you intend to share. The portable converter also accepts
a folder or a project file.

Keep the original `_version` and `_release`. V3 recognizes the older 4.1.0 release 1 and
4.2.0 releases 1–9 formats. Source searches and overrides use the original values.
For old projects, check sprite bounds and text speeds after conversion.

```python
from hermretro import StudioProject
p=StudioProject("assets/source.zip")
report=p.report(limit=3)
if not report["ready"]:
    raise ValueError(report)
g=p.game()
g.check("move","right:3 -:24",hero={"x":80},overflow=0)
g.build()
```

The check assumes the blank starter at tile (9,9). Replace it with one real interaction.
Each `p.game()` gives a fresh copy. Use `p.ids("scene")` for source IDs and
`p.name("variable","0")` for a field name in a check. After conversion trace resources with
`chromatic_component_list {"inventory":{"folder":"game","query":"scene:ID"}}`.

* **Blocked** — Read the first source location and `suggestions` in the short report.
  [Repair sources or map custom plugins](studio-ports.md). Source files stay unchanged.
* **Ready** — Review `p.report()["changes"]` and [check the affected mechanics](studio-checks.md).
  Test both outcomes on the ROM. Successful conversion alone cannot verify play.
