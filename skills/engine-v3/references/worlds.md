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

[Terrain and imports](terrain.md) · [Gates, visits and route checks](puzzles.md#doors-and-visits) · [Room memory](buffers.md)
