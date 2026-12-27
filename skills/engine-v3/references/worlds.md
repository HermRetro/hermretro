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
A door wins by default. Use `to="hall",destination=(24,40)` for other rooms, in pixels.
Add `push=True` and a door with `to="return"` for a temporary visit. A player needs a start in each room.

`r.path("@","D",blocked="#^")` finds a tile path. `r.inputs` maps it to D-pad input for an 8-pixel grid.
Pass the same speed as the player. A static route ignores other actors, unlocks and scripted changes.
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
