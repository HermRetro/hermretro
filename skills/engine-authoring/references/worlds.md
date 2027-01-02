# Rooms and paths

```python
from hermretro import Game
g=Game(seed=9)
r=g.world.dungeon("workshop",width=20,height=18,rooms=5,extras="k")
g.player(at="@",controller="grid")
g.pickup("key",at="k")
g.door("gate",at="D",requires={"key":1})
g.route("finish",(r.inputs("@","k")+" -:4",{"key":1}),
        (r.inputs("k","D")+" -:12",{"won":1,"lost":0}))
g.build()
```

* For handmade rooms use equal rows in `g.room("den",["#######","#@.k.D#","#######"])`. Dot empty, # solid, = one-way, ^ harmful, ~ water. Spawn markers become empty. Place one player start per room.
* Doors win by default. To travel set `to="hall",destination=(24,40)` in pixels. Both `requires` and `when` must pass. `block=True` makes a locked door solid. Contact sets `refused`.
* `r.path("@","D")` follows solid tiles and one-way faces. Use `blocked="#^"` to replace
  those rules with a list of blocked symbols. `r.inputs` considers body size and grid steps
  from rest. Check actors, ice and scripted changes on the ROM.

## Mazes with ordered objectives

Use `g.world.maze` when every route to the exit must cross the same markers in order.
The builder connects all passages, puts the exit at a dead end farthest from the start
and spaces `via` markers along the solution. For a key and a shutter, record the walk
before the gate stamps its closed tile.

```python
from hermretro import Game
g=Game(seed=17)
r=g.world.maze("vault",via="kX")
g.player(at="@",controller="grid")
g.pickup("key",at="k")
g.door("exit",at="D")
walk=r.inputs("@","D")
g.puzzle.signal("power","key")
g.puzzle.gate("shutter","power",at="X")
g.check("escape",walk+" -:8",key=1,shutter=1,won=1,overflow=0)
g.build()
```

The default 20×18 map fits one screen. Give width and height in tiles, at least 5 each.
Passages fit an 8×8 grid player. Markers sit at least two tiles apart.
Keep `wall`, `floor`, `entrance`, `exit_mark` and each
`via` symbol distinct. Give a room its own `seed` from 1 to 65535 or reuse the game seed.
Generation runs at build time, so the cartridge stores an ordinary room.

[Terrain and imports](terrain.md) · [Gates, visits and route checks](puzzles.md#doors-and-visits) · [Room memory](buffers.md)
