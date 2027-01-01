# Weapons and bosses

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

* Melee uses facing and reach. Shots take sprite, speed, lifetime. Auto follows player facing or aims enemies at the player on launch. Set `direction="up"` for fixed fire. B parries during the guard window.
* Actors normally ignore further damage for 36 updates including impact, with six updates of knockback. Use `pod.recovery(6,knockback=0)` for a stationary target that can take successive shots. A recovery of zero permits multiple hits on the same update.
* For a timed shield use `g.combat.shield(frames=20,cooldown=60,parry=3)` in place of block. A B press starts protection from enemy attacks. Draw the effect while `guarding` is nonzero and show ready when `!guarding && !shield_wait`. Parry covers the first three updates here. Holding B never retriggers.
* Both weapons accept damage, button, cooldown, telegraph, charge, repeat, hitstop, element, status and duration. Use `.resist(fire=50)`. Elements include normal, fire, ice, electric, water. Statuses include poison, stun, slow, burn.
* `combo=3` chains three attacks and resets after 60 updates. Read `combo` for damage. With [scoring](scenes.md#independent-clocks-and-scoring) read `attack_combo` for damage and `combo` for points. C always has `HR_ATTACK_COMBO`.
* `g.use("combat",slots=12)` sizes the shared shot pool. Enemies warn before firing within patrol distance. Use `enemy.attack("shot",reach=144)` for longer range. Speed and lifetime still limit travel.
* `g.boss("rook",at="R",health=9).attack("shot")` accelerates when hurt. `enemy.on_defeat(g.burst("sparks","other->x","other->y"),g.sfx("pop","7>3 5 v6-1"))` runs once per instance after drops, before removal.

## Scripted shots

Use collision groups for switches, return fire and bullet patterns. Keep `.attack("shot")` for weapon damage and parries.

```python
from hermretro import Game
g=Game(opened=0)
g.player(at=(16,48))
g.actor("switchPlate",at=(72,72))
g.shots.target("switchPlate",1,hits={3:"opened=1"})
g.shots.define("spark",speed=3,group=3,mask=[1])
g.controls(a=g.shots.fire("spark",target="switchPlate"))
g.check("switch","a:4 -:40",opened=1,flights=0,flight_drops=0)
g.build()
```

* `aim="facing"` follows the player. Use `aim="up"`, an angle (0 up, 64 right, 128 down, 192 left), or an angle field name. Use `source="turret"` for another actor. Offset the launch in pixels with `offset=(x,y)`.
* `mask` lists receivers, 0 for player and 1–7 for actors. `hits` maps incoming groups to C actions or returned task calls. `touch=` handles direct contact with the player. Shots pass through terrain.
* A shot stops on the first hit. Set `pierce=True` to hit each target once per crossing or `pierce="repeat"` for every collision check. Use `speed=0` for a stationary hazard.
* `g.shots.load(0,"spark")` equips a slot during play. Fire it with `g.shots.fire(0)`. Empty slots return 0. Room entry clears flights and equipment. `g.use("projectiles",slots=8)` raises the default of five simultaneous shots.
* For dense volleys, `g.use("projectiles",spread="two")` or `"four"` spreads hit checks over updates. Each shot checks its whole path, including the last segment. Hits can arrive up to three updates later. Use `"every"` (default) for fast moving targets.
* Supply one sprite, a frame list, or a map of all four directions to frames. `period` and `life` count updates. Speed accepts sixteenths of a pixel. `advance` moves the starting point along the ray.

[Hit timing](attacks.md) · [Hitboxes](animation.md#hitboxes) · [Waves](prefabs.md) · [Machines](machines.md)
