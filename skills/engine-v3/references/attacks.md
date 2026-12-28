# Hit on a specific frame

For a timed strike, give the player an attack clip and choose which frame can connect. This example verifies the hit and a miss.

```python
from hermretro import Game
g = Game(hits=0)
g.sprite("raise", "...1.... ..111... .2121... .1111... .2222... .1..1...")
g.art.swap("swing","raise","141934 99d4e1 5af5dd ffffff")
p = g.player(at=(20,64))
p.animation("idle","raise")
p.animation("attack","raise swing raise",speed=[6,8,4],loop=False,then="idle",
            sockets={"tip":[None,(8,0),None]},boxes={1:[]})
p.layer("swing",socket="tip")
p.attack("melee",window=1,damage=2)
g.enemy("target",at=(34,64),health=2,behavior="still").drop("hits")
g.check("strike","a:4 -:26",hits=1,overflow=0,screen=True)
g.check("miss","left:6 a:4 -:26",hits=0)
g.build()
```

Clip frame numbers start at 0. `window=1` or `window=(1,2)` uses actual frame delays for windup and hits.
Pass `events={1:"++swings"}` with a declared swings field to run C once while entering that frame. The live frame field is one-based after display.
Use `boxes={1:[(0,0,4,4)]}` for a small contact area and an empty list to disable contact.
A socket contains one offset per frame or None to hide the layer. `p.layer("hat",offset=(0,-6))` works on every clip.

[Poses and hitboxes](animation.md) · [Damage](combat.md)
