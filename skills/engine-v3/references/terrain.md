# Terrain, imports and simulation

## Materials and imports

Use `g.terrain("i", ["11111111"]*8, "ice", name="frost")` to add a tile.
Choose material flags separated by spaces from solid, ledge, hurt, water, ice, ladder, breakable, left, right,
rise, fall, bounce, mud, metal, rope and trigger.

* Add `tagged` to mark tiles for a custom rule. `hr_tagged(x,y)` reads the live mark at a pixel.
* `ledge`, `ceiling`, `wall_left` and `wall_right` block entry through the named face.
  A wall_left tile stops rightward movement. Combine faces as in `"ceiling wall_left"`.
  Use `solid` for a filled tile. Paths check the leading edge of the whole body.
* For a 16px ramp up to the right, place `"rise half_low"` then `"rise half_high"`.
  Reverse the halves for a descent with `fall`. Plain rise or fall spans one tile.

Use `g.world.connected("r",pattern,edge=3)` for connected paths.
For bespoke art, pass `variants={mask:pattern}` to g.terrain. North, east, south and west count as 1, 2, 4 and 8.
Native actions use `hr_get(x,y)`, `hr_at(x,y) & MAT_ICE`, `hr_put(x,y,TERRAIN_frost)` and TERRAIN_empty.
Coordinates are pixels. Use `g.use("world",changes=32)` to expand persistent map edits.

```python
for mark, ink in zip("rft", "123"):
    g.terrain(mark, [ink*8]*8)
yard = g.world.layout(40,20).rect(2,2,10,6,"#",outline=True).stamp(5,7,["."])
yard.road((5,7),(20,9),"r").scatter("ft",chance=8).stamp(6,5,["@"])
g.room("yard",yard)
g.player(at="@")
```

Layout coordinates are tiles. `g.world.biome` accepts a mapping
of marks to terrain arguments. `g.world.load("port","assets/port.csv",{0:".",1:"#"})` accepts CSV, a finite
Tiled JSON layer or an embedded LDtk IntGrid. For a marker PNG use RGB tuples as keys.
`g.world.import_rooms("assets/rooms.json")` reads a rooms array. Each object has name and rows and can set
controller, actors (existing prefab type plus spawn arguments), and doors (name, to and door arguments).

[Layers, collision and foregrounds](layers.md) · [Simulate terrain](materials.md)
