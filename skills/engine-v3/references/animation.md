# Poses and hitboxes

```python
from hermretro import Game
g=Game()
g.sprite("wing","1...1 12.21 .333. ..2..")
g.sprite("fold","..1.. .121. .333. ..2..")
p=g.player(at=(20,64),sprite="fold")
p.animation("run","wing fold",speed=5)
p.fit_hitbox(inset=1)
g.check("fly","right:24",overflow=0,screen=True)
g.build()
```

* `p.pose("wing",when="powered")` overrides the sprite. Last match wins. None hides the body and layers while movement, animation and contacts continue.
* After a default player animation, add `p.animation("run","wing fold wing",speed=3,when="powered")`. Last match wins. The new track can change frame count, events and hitboxes.
* For directions pass `{"up":"back1 back2","down":"front1 front2"}` as frames. Players choose idle, run, jump, fall, climb, slide, hang, dash, hurt, swim or attack. In C use `HR_CLIP(&actors[1],CLIP_beetle_idle)`.
* [Attack timing](attacks.md) covers frame delays, events, sockets and layers.

## Hitboxes

`fit_hitbox` trims transparency then the inset, using the overlap of all poses and flips. Frame boxes override it. Check with `g.debug`.

For a safe gap use `g.enemy("arch",at=(48,40),width=24,height=24,behavior="still").hitboxes((0,0,24,6),(0,16,24,8))`. Each box takes left, top, width, height within the actor. Contacts and shots use boxes. Terrain uses the full body. Fast contacts sweep up to 192 pixels.

[Import sprite sheets](images.md) · [Damage](combat.md)
