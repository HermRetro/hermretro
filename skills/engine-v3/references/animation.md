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
* Align art and layers to the body with `p.origin(-2,-8)`. Override per room with `p.origin(0,-4,room="dock")`. Add `when="powered"` for a costume. Last matching condition wins.
* For directions pass `{"up":"back1 back2","down":"front1 front2"}` as frames. Add `walk` to reserve `run` for running. Other player clips include idle, jump, fall, climb, slide, hang, dash, hurt, swim, float, push, attack, knockback and blank. In C use `HR_CLIP(&actors[1],CLIP_beetle_idle)`.
* [Attack timing](attacks.md) covers frame delays, events, sockets and layers.

## Playback

Use `g.controls(a=g.playback("owl",frame=2,speed=0),b=g.playback("owl",speed="default"))` to
pause on the third frame and resume. Seeking wraps within the clip and skips frame events.
Positive speeds set ticks per frame. Set `loop=False` to hold the final pose, `True` to repeat or
`"default"` to restore the clip's own ending. Use `clip="idle"` to change tracks. A movement controller
can select another track on its next update. Give `room=` for a placement in a multi-room game.

## Actor effects

In a [task](tasks.md) use `("emote","owl","heart",60)` to bounce the heart sprite above the owl for 60 updates.
Append `(dx,dy)` to position it from the body origin. Simultaneous bubbles wait their turn.
`("flicker","owl",20)` blinks. `("split","owl","in",24,2)` alternates sides, closing 24 pixels in
2-pixel steps. Use `"out"` to reverse it. These leave the body and collisions in place.
Use one named placement in the task's room. `("sprites",False)` hides all objects until
`("sprites",True)` or room entry. Check the busiest row with the bubble visible.

## Hitboxes

Change the movement body with `duck=g.resize("player",8,8,offset=(0,8))`. Use
`g.controls(down=duck,up=g.resize("player",8,16))` for a 16-pixel tall player. Offsets are absolute
from the original body. Drawing stays anchored. The expression returns zero on a wall, outside
the room or during a scripted move. Check this before changing the pose. `clear=False` skips
the wall check. Entering a room restores the authored shape.

`fit_hitbox` trims transparency then the inset, using the overlap of all poses and flips. Frame boxes override it. Check with `g.debug`.

For a safe gap use `g.enemy("arch",at=(48,40),width=24,height=24,behavior="still").hitboxes((0,0,24,6),(0,16,24,8))`. Each box takes left, top, width, height within the actor. Contacts and shots use boxes. Terrain uses the full body. Fast contacts sweep up to 192 pixels.

[Import sprite sheets](images.md) · [Damage](combat.md)
