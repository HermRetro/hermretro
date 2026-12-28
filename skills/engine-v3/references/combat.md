# Combat, animation and bosses

```python
from hermretro import Game
g = Game(score=0)
g.room("store", ["."*20]*18)
p = g.player(at=(16,56), health=4)
p.attack("shot", speed=6, damage=2, button="a", cooldown=10)
g.combat.block(button="b", parry=5)
g.enemy("sentry", at=(88,56), behavior="still", health=2).drop("score",5)
g.check("fire","a:4 -:26",score=5,lost=0,overflow=0)
g.build()
```

Use `enemy.on_defeat(g.burst("sparks","other->x","other->y"), g.sfx("pop","7>3 5 v6-1"))`
to run effects once on the instance that fell, after drops and before removal. Multiple
instances of the same prefab can trigger separate effects in the same frame.

## Damage and animation

`actor.pose("glow",when="powered")` overrides the pose while powered. The last matching rule wins. Use None to hide an actor and its layers while animation, movement and contacts continue.

`attack("melee", reach=12)` uses the facing direction. Both styles accept damage, button, cooldown,
telegraph, charge, combo, repeat, hitstop, element, status and duration. For shots set sprite, speed and lifetime.
Use `direction="up"` for a fixed upward shot even while strafing. Other fixed directions are down, left
and right. With auto, players fire in the facing direction and enemies aim at the player on launch.
Use `.resist(fire=50)`. Elements include normal, fire, ice, electric, water. Statuses include poison, stun, slow, burn.
Guard with B to deflect a bolt during the parry window. `g.use("combat",slots=12)` sets the shared shot pool.
A ranged enemy starts firing within its distance. Override just that range with
`enemy.attack("shot", reach=144)` to keep a short patrol. Lifetime and speed still limit travel.
A ranged enemy gets a warning delay. `g.boss("rook",at="R",health=9).attack("shot")` accelerates as health drops.

```python
g.sprite("raise", "...1.... ..111...")
g.art.swap("swing","raise","141934 99d4e1 5af5dd ffffff")
p.animation("idle","raise")
p.animation("attack","raise swing raise",speed=[6,8,4],loop=False,then="idle",
            sockets={"tip":[None,(8,0),None]},boxes={1:[]})
p.layer("swing",socket="tip")
p.attack("melee",window=1,damage=2)
```

Clip frame numbers start at 0. `window=1` or `window=(1,2)` uses actual frame delays for windup and hits.
Pass `events={1:"++score"}` to run C once while entering that frame. The live frame field is one-based after display.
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

## Large machinery and bosses

```python
g.player(at=(36,56)).attack("melee", reach=18)
m = g.machine("mill", ["#"*13]*9, at=(7,4))
m.part("arm", offset=(-8,40), behavior="vertical", distance=12)
m.weakpoint("core", offset=(-4,24), health=2).drop("broken")
m.variant("open", [" "*13]*3 + ["..."+" "*10] + [" "*13]*5)
g.on("broken == 1", "if (" + m.show("open") + ") broken = 2")
```

The body uses terrain symbols at a tile position in the first room, or pass room by name. Components
take pixel offsets and normal actor options. Give weak points their own health, attacks, clips and boxes.
A space in a variant restores the original body cell, a dot clears it. Use `m.show()` to reset the body.
The call returns zero if the room differs or the full change will not fit. Size the persistent tile log
with `g.use("world", changes=32)`. Inspect `machine_writes` and `machine_refused`.

## Waves

`bird=g.prefab("bird",role="enemy",behavior="patrol",health=2)` defines a reusable actor.
Use `g.wave("flock",bird,at=(120,28),live=3,every=45,count=8)` to release up to eight birds.
Each placement reserves three slots, starts empty, and retries when full. Omit count for an
endless wave. Gate it with `when="alarm"`. Field flock counts launches since entering the room.
Use `g.spawn(bird,at=(48,20),health=5)` for an immediate instance. A later
`bird.configure(health=3,speed=2)` updates inherited settings and keeps the explicit five health.
