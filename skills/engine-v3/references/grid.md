# Grid movement and single-use actions

```python
from hermretro import Game
g=Game("Lock",key=0,escaped=0)
g.retry()
g.sprite("orb",".2. 232 .2.")
g.grid("cell",3,2,start=3,walls=[4],gates={2:"key"},
       enter={0:"key=1",2:"escaped=1"},when="!escaped",
       sprite="orb",at=(44,54),step=32)
g.once("warp","b","cell=1",when="key && !escaped")
g.hud("KEY {key} B {warp} OUT {escaped}")
g.test("wall","right:18 b:4").expect(cell=3,warp=1).then("up:12 b:4",cell=1,key=1,warp=0)
g.check("exit","up:8 right:8 -:4 right:8",escaped=1,screen=True)
g.build()
```

Number cells from zero across rows. A new press moves once. A gate checks its C condition before entry. Only the destination action runs, even on teleport. Use `after="--air"` for a cost per successful move. The sprite follows `when` too. Draw separately to keep it visible at the ending.

`g.once` declares a charge and spends it only on an eligible press. `g.retry()` binds Start for games without a player. It restores all declared fields and restart hooks, without reloading rooms or saves. With a player use its built-in restart.
