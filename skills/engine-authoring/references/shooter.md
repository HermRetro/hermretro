# Hold the channel

```python
from hermretro import Game
g=Game("Channel")
g.room("sky",["."*28]*18)
g.sprite("wing","2....... 12..1... 132211.. 13333331 132211.. 12..1... 2.......")
g.shooter(at=(16,64),sprite="wing",scroll=1,every=3).recovery(36,knockback=0)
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

Set `direction` to right, left, down or up. Start near the opposite edge for reverse travel.
With `follow_arrival=True`, a room entry direction sets the scroll axis until the next room.
Scroll advances in pixels every `every` updates. Set `scroll_paused=1` for a boss or check
`scroll_end` when the view reaches the last screen. Use `movement="rail"` for cross-axis movement,
`aim="move"` to turn, `walls="hurt"` for damage or `walls="pass"` to ignore terrain.
With `aim="strafe"`, releasing a side direction returns aim to the scroll heading.
Adjust `fire={"cooldown":6}` or use `fire=False` and equip a different attack.
Check `guarding`, `shield_wait` and `scroll_wall` for contact bits.
To handle wall hits yourself, set `wall_group=2` and use `g.shots.target("player",0,hits={2:"++scrapes"})`.

[Weapons](combat.md) · [Waves](prefabs.md)
