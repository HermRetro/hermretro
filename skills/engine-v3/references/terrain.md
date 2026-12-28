# Dynamic terrain and puzzles

## Materials and imports

Use `g.terrain("i", ["11111111"]*8, "ice", name="frost")` to add a tile.
Choose material flags separated by spaces from solid, ledge, hurt, water, ice, ladder, breakable, left, right,
rise, fall, bounce, mud, metal, rope and trigger. Use `g.world.connected("r",pattern,edge=3)` for connected paths.
For bespoke art, pass `variants={mask:pattern}` to g.terrain. North, east, south and west count as 1, 2, 4 and 8.
Native actions use `hr_get(x,y)`, `hr_at(x,y) & MAT_ICE`, `hr_put(x,y,TERRAIN_frost)` and TERRAIN_empty.
Coordinates are pixels. Use `g.use("world",changes=32)` to expand persistent map edits.

```python
yard = g.world.layout(40,20).rect(2,2,10,6,"#",outline=True).stamp(5,7,["."])
yard.road((5,7),(20,9),"r").scatter("ft",chance=8).stamp(6,5,["@"])
g.room("yard",yard)
```

Register r, f and t as terrain or markers. Layout coordinates are tiles. `g.world.biome` accepts a mapping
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

## Puzzles

```python
g.room("lab",["############","#@.Bp..X...#","############"])
g.player(at="@",controller="grid").ability("push")
g.crate(at="B")
g.puzzle.undo(steps=16)
g.puzzle.plate("pad",at="p",roles="crate")
g.puzzle.switch("lever",at=(3,1),reach=4)
g.puzzle.connect("both","pad","lever",delay=3,hold=6)
g.puzzle.gate("shutter","both",at="X")
```

Path review assumes gates with a passable open tile can open. Verify the puzzle on the ROM.
Use marks or tile coordinates and optional room names. A plate counts centers of visible
players and crates by default. Set roles and minimum to change that. Switches toggle
with A within eight pixels by default. Use `signal("power","hr_at(24,40) & MAT_TRIGGER")`
for a custom condition. Combine with `how="any"`, "all", "one" or "not". Delay filters
short pulses. Hold extends release. Both count updates. Use `latch=True` to stay on until reset.

For a warehouse puzzle, `g.puzzle.undo(steps=16, button="b", fields=["bags"])`
restores the player, the last pushed crate and the named game fields. Omit fields to
restore just the positions. Use a grid player and still crates of the same cell size.
Walking and waiting spend no history. A tap during a push cancels it. Read
`push_depth` or use `g.on("push_started", ...)` and `g.on("push_undone", ...)` for effects.
Gates resample the plates. Room entry, reset and save loading clear push history.
For world changes, carrying, throwing or pulling use `g.rewind` instead.

Each named output is a game field. A gate uses solid # and empty . by default. Set
size=(width,height), closed and opened to customize it. Check puzzle_waiting for
obstructions, puzzle_refused for a full change log. Include switches and latches
in save fields to keep their state. Gate collision follows saved terrain.

## Temporary room memory

Use `room.buffer` for work arrays needed in one room. Give each a unique name.
Use `u8` (default), `i8`, `u16`, `i16` or `bool`. The return value is the C name.

```python
dock = g.room("dock")
loft = g.room("loft")
dock.buffer("ripples", 240)
loft.buffer("sparks", 96, "i16")
g.on("stage == ROOM_dock && (pressed & J_A)", "BUF_ripples[0] = 32")
```

These share 240 bytes. Only access each array in its own room. It starts at zero
on every entry, including loads. Rewind restores it. Use game fields or plugin state
for values that should survive a visit to another room.
