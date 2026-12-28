# Actors, attacks and clips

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

`g.prefab("beetle",role="enemy",behavior="patrol",health=2)` creates a reusable type.
Use `room.spawn("beetle",at="E",health=4)` or `g.spawn("beetle",at=(32,40))`. Each instance gets its own timers.
Actors sleep beyond the view margin. `g.pool(4)` reserves four extra slots for native `hr_spawn`.
Choose patrol, vertical, chase, flee, follow, orbit, wander, guard, ambush, turret, formation, investigate,
boss or seek. For a route use `g.enemy("bat",at="F").path([(48,32),(88,32)])`.
`hr_sees(a,x,y)` tests sight. To distract a patrol, give it a sound to follow.

```python
watch = g.enemy("watch", at=(72,56), distance=16)
watch.react("investigate", alerted=True)
g.controls(b="hr_noise(72,24,96)")
```

Noise reaches enemies within the radius on both axes. An investigator follows the most
recent sound even in sight of the player, then rejoins its patrol. Guards and ambushers
prioritize sight. The timer counts 90 awake updates. Tune it with
`g.use("encounters",noise_ticks=120)`. Trigger sound effects separately.

Use `enemy.on_defeat(g.burst("sparks","other->x","other->y"), g.sfx("pop","7>3 5 v6-1"))`
to run effects once on the instance that fell, after drops and before removal. Multiple
instances of the same prefab can trigger separate effects in the same frame.

## Change behavior in play

```python
scout = g.enemy("scout", at="E", behavior="seek", distance=96, health=3)
scout.react("flee",health=1).react("still",near=12,seen=True)
```

The first matching rule wins. Health means at or below the given value. Near checks both
axes in pixels. Seen checks sight within the actor's distance, alerted tests the hearing timer,
and when takes a C condition with `a` pointing to this instance. Conditions on one rule must
all match. Each instance returns to its starting behavior when no rule matches. Use
`g.test("hurt","a:12").expect(actors={"scout":{"behavior":"flee"}})` after setting up damage.
Seek searches nine by nine nearby tiles, sharing work across enemies. Tune the per-update
limit with `g.use("encounters",expansions=2)` and measure late frames.

## Rules for each instance

```python
moth = g.actor("moth", at="m")
moth.on("pressed & J_B", "other->state ^= 1")
moth.on("other->state && other->y > 8", "--other->y")
```

Use `other` for the matching instance. Rules run in order for each awake, enabled instance after
global rules in that phase. Default events. Also accepts update, before_movement, after_collision
and animate. Use g.on for a single global action, regardless of how many moths are awake.

## Doors and feedback

```python
g.pickup("keys", at="*")  # One instance at each * in this room.
gate = g.door("dock", at="D", requires={"keys": 2}, block=True, open_sprite="lit")
gate.pose(None, when="won")
g.on("refused", g.sfx("knock", "6>11 8 v9-1"), edge="rise")
```

Define the lit sprite first. A locked door sets refused while touched. With block=True it also stops
the player. Without a destination, an unlocked door sets won. Use to="garden" for a room change.
Use `actor.pose("glow", when="powered")` to override a pose while a condition holds. The last matching
rule wins. None hides the actor and its layers. Animation, movement and contacts continue.

By default g.on runs every matching update. Use edge="rise" to run once when the condition becomes
true, or "fall" when it becomes false. The first previous value is false. Each handler samples once
at its position in the chosen frame phase. Restart clears the previous value and rewind restores it.

## Damage and animation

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
