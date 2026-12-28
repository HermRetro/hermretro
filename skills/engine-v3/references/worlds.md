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

For a handmade level use `r=g.room("workshop", ["##########","#@.k...D.#","##########"])`. Keep row lengths equal. A dot is empty, # solid, = one-way, ^ harmful and ~ water. Each marker becomes empty when used for spawning. Limit spawns with `room=`. With a player, use the same marker once per room or add a start with `g.spawn("player",room="hill",at=(24,24))`.

## Tiles and doors

* `g.terrain("i", ["11111111"]*8, "ice", name="frost")` defines a tile. For variants and external levels see [materials and imports](terrain.md#materials-and-imports).
* A door wins by default. Use `to="hall",destination=(24,40)` in pixels for a change of room. Pair `push=True` with a door to `"return"` for temporary visits. For a scripted finale set `ending=True` on the room.
* Both `requires` and `when` must pass if set. A locked door sets `refused` on contact. Use `block=True` for a solid gate or `open_sprite="lit"` for a new pose. For one knock use `g.on("refused",knock,edge="rise")` where knock is a sound action. Use `edge="fall"` on release.

## Plan the route

`r.path("@","D",blocked="#^")` finds a tile path. Use `r.inputs` after placing the player for D-pad inputs from rest. It considers player size and grid steps. Override with `speed=3` or `body=(16,12)`. Static paths ignore actors, ice and scripted changes. Test both lock states on the ROM.

`g.world.strict=True` makes warnings fail conversion. A near_ledge hint flags a jump short by up to three pixels. The 20×18 room cache uses up to 4096 ROM bytes. Set `g.world.screen_cache` to 0–12000.

[Changing terrain](terrain.md#simulate-terrain) · [Puzzles](puzzles.md) · [Room memory](native.md#temporary-room-memory)
