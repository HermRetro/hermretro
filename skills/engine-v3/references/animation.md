# Poses, animation and hitboxes

Use `actor.pose("glow",when="powered")` for a conditional sprite. The last matching rule wins. Use None to hide the actor and layers while movement, animation and contacts continue.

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
Use `p.animation("run",{"up":"back1 back2","down":"front1 front2"})` for directions. The default sprite names
are available at build time. Built-in player clips include idle, run, jump, fall, climb, slide, hang, dash, hurt,
swim and attack. Use `HR_CLIP(&actors[1],CLIP_beetle_idle)` for manual transitions.

## Hitboxes

`p.fit_hitbox(inset=1)` trims transparent margins and one more pixel on all sides. It uses
one stable rectangle inside the overlapping bounds of all base and clip poses, including flips.
Animation frame boxes take priority. Terrain still uses the full body. Check the result with g.debug.
Asymmetric or hollow shapes may need explicit hitboxes.

Use `g.enemy("arch", at=(48,40), width=24, height=24, behavior="still").hitboxes((0,0,24,6),(0,16,24,8))`
to leave a safe opening. Each tuple is (left, top, width, height) within the actor. Contacts and shots use
these rectangles. Terrain still uses the outer body. Fast contacts sweep between positions up to 192 pixels apart.

[Weapons and bosses](combat.md) · [Import sprite sheets](images.md)
