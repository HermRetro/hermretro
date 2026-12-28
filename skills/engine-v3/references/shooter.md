# Hold the channel

```python
from hermretro import Game
g=Game("Channel")
g.room("sky")
g.sprite("wing","2....... 12..1... 132211.. 13333331 132211.. 12..1... 2.......")
p=g.player(at=(16,64),sprite="wing",controller="fly",health=3,speed=2).recovery(36,knockback=0)
p.attack("shot",direction="right",speed=8,cooldown=8,repeat=True)
g.combat.shield(frames=18,cooldown=40)
pod=g.prefab("pod",role="enemy",behavior="still",health=2).recovery(6,knockback=0)
pod.attack("shot",speed=4,cooldown=45,reach=128,telegraph=26).drop("points")
g.wave("squad",pod,at=(120,64),every=45,live=1,count=3)
g.on("points==3","won=1")
g.hud("A FIRE B GUARD {points}/3")
g.test("burst","a:30").expect(points=1).then("a:130",points=3,squad=3,won=1,overflow=0)
g.check("idle","-:270",points=0,won=0,lost=1)
g.build()
```

Change the pod's health, the gap between shots or the wave size. Keep `direction="right"` to strafe. Read `guarding` for the active shield and `shield_wait` for recovery.

[Weapons](combat.md) · [Waves](prefabs.md)
