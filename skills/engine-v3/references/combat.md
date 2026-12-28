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

[Hit timing](attacks.md) · [Hitboxes](animation.md#hitboxes) · [Waves](prefabs.md) · [Machines](machines.md)
