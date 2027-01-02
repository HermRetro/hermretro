# Second jump

```python
from hermretro import Game
g=Game("Updraft")
g.room("roof",["."*20]*7+[".........*.........."]+["."*20]*6+
       ["..@...E.........D..."]+["#"*20]*3)
g.sprite("kite","...1.... ..131... .13331.. 1333331. .12221.. ..121... ...1.... ..2.....")
p=g.player(at="@",sprite="kite",controller="platformer",speed=2,jump_height=28,time_to_apex=14)
p.ability("double_jump")
g.enemy("spike",at="E",behavior="still")
g.pickup("gem",at="*")
g.door("exit",at="D",when="gem",block=True)
g.hud("A JUMP  GEM {gem}")
g.check("walk","right:32",lost=1)
g.check("one","-:8 right+a:32 right:44",lost=0,gem=0,won=0)
g.check("two","-:8 right+a:13 right:1 right+a:30 right:32",gem=1,won=1,overflow=0)
g.build()
```

Change the sprite rows or the map markers. Tune the jump at the player. Swap the spike for a patrol with `behavior="patrol",distance=8`. Keep the three checks and adjust the timing if you move the gem.

[Motion](movement.md) · [Terrain](materials.md)
