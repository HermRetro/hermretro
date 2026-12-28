# Layered rooms

Add grids in draw order. They share the room's dimensions. A dot keeps the cell underneath. Change `empty` to another marker or use `None` to paint every cell.

```python
from hermretro import Game
g=Game()
g.terrain("v",["3333....","33......"]*4)
r=g.room("arch",["."*20]*18)
def strip(x,marks):
    return g.world.layout(20,18).stamp(x,5,[marks])
r.layer("vines",strip(3,"vv"),ink=0,priority=True)
r.layer("fence",strip(4,"#"),role="collision")
r.layer("people",strip(1,"@....d"),role="markers")
g.player(at="@")
g.check("stop","right:18 -:10",hero={"x":24},screen=True)
g.build()
```

| role | Effect |
| --- | --- |
| art (default) | Replace the picture only. Use `ink=0` for transparent pixels in a shared palette. |
| terrain | Change the picture and material. |
| collision | Change the material alone. Use terrain symbols or `materials={"x":"solid", "o":""}`. |
| markers | Supply positions for spawns, doors and goals. Multiple grids can share a point. Move all base spawn marks into these grids. |

The build flattens up to 16 extra layers. On GBC, `priority=True` puts **all nonzero inks in the resulting tile** in front of sprites. Use whole tiles for animation. `hr_get` reads the underlying terrain, `hr_at` reads flags, and `hr_put` replaces the complete cell, decoration included. Check initial flags with `r.material(x,y)` in tiles. Layered paths avoid solid cells by default. Pass `blocked="#^"` to select symbols.

For finite orthogonal Tiled maps, use `g.world.load("bay","assets/bay.tmj",{0:".",1:"s"},layer_name="Ground",layers={"Walls":{"legend":{0:".",2:"#"},"role":"collision"}})`. Legends use global IDs. Flips rotate the artwork. Mirror a slope horizontally or supply explicit collision for other rotations. Flatten offsets, tint and parallax first. For embedded LDtk IntGrids use `level="Town"` or a zero-based level number. Room JSON accepts a `layers` list of name, rows and layer options.
