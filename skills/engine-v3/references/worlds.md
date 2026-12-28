# Maps and routes

```python
from hermretro import Game
g = Game(seed=9)
r = g.world.dungeon("workshop",width=20,height=18,rooms=5,extras="k")
g.player(at="@",controller="grid")
g.pickup("key",at="k")
g.door("gate",at="D",requires={"key":1})
g.route("finish",(r.inputs("@","k")+" -:4",{"key":1}),
        (r.inputs("k","D")+" -:12",{"won":1,"lost":0}))
g.build()
```

For a handmade level use `r=g.room("workshop", ["##########","#@.k...D.#","##########"])`.
Rooms use rectangular strings. Built-ins include dot for empty, # solid, = one-way ledge, ^ harm and ~ water.
Spawning at a symbol replaces every occurrence with empty terrain. Specify room= to limit a spawn.
Set `ending=True` on a room with a scripted finale to tell level review it needs no exit.
Multi-room games can spend up to 4096 ROM bytes on faster entry to 20×18 rooms.
Set `g.world.screen_cache=0` to save space or choose a byte budget up to 12000.
A door wins by default. Use `to="hall",destination=(24,40)` for other rooms, in pixels.
Use `requires={"keys":1}` for placed items. For a scripted lock add `when="hr_equipped(ITEM_ring)"`.
Both conditions must hold if supplied together. Level review checks placed items. Test both states of scripted locks on the ROM.
Add `push=True` and a door with `to="return"` for a temporary visit. A player needs a start in each room.

`r.path("@","D",blocked="#^")` finds a tile path. Use `r.inputs` after placing the player to get D-pad
inputs from rest. It uses the placed player's size. For grid controls it also uses the speed,
step size and first repeat delay. Turns must land on whole steps. Even a large step checks
the tiles in between. Override with `speed=3` or `body=(16,12)` in pixels. Pass the body to
path and reachable explicitly. Static routes ignore actors, ice, unlocks and scripted changes. A near_ledge hint flags a full jump up to three pixels short of a one-way landing. This advisory
allows deliberate near misses in strict mode.
Play it on the ROM. Review level warnings before delivery. `g.world.strict=True` makes warnings fail conversion.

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
