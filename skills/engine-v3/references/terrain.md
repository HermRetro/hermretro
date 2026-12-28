# Terrain, imports and simulation

## Materials and imports

Use `g.terrain("i", ["11111111"]*8, "ice", name="frost")` to add a tile.
Choose material flags separated by spaces from solid, ledge, hurt, water, ice, ladder, breakable, left, right,
rise, fall, bounce, mud, metal, rope and trigger. Use `g.world.connected("r",pattern,edge=3)` for connected paths.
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

## Simulate terrain

```python
g.room("yard", ["s..~..ftt.", "..........", "##########", "!www.ww..."])
g.simulate(sand="s", water="~", fire="f", fuel="t", wire="w", live="W", source="!")
g.on("pressed & J_A", "hr_put(0,24,TERRAIN_empty)")
```

Supply only the materials you need. Define their tiles first for custom art. Otherwise
the simulation provides them. Use wire, live and source together. Fire burns out and
ignites adjacent dry fuel. Water quenches fire. Sand can sink through water. Power only
reaches connected wires. Test live wires with `hr_at(x,y) & MAT_TRIGGER` using the default art.

Set `room="yard", area=(2,3,8,4)` for a tile rectangle within a larger room. The default
is the whole room. One rectangle per room, a shared legend and up to 128 cells total.
Each cell may need one persistent change. Set g.use("world",changes=...) to leave extra
space for other edits. An exhausted log refuses a whole patch and sets material_blocked.
Enter another room to suspend this pass. Re-enter to continue from the actual map.

`pause=2` waits two updates after each pass. A pass reads, resolves and publishes
over multiple updates. An outside edit cancels stale work. Set `g.use("materials",work=6,writes=6)`
to tune the per-update work and the maximum patch size. Watch material_steps,
material_changes, late and overflow. Use five or more writes with fire.

[Plates and gates](puzzles.md) · [Room buffers](native.md#temporary-room-memory)
