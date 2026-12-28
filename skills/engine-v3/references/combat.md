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

Use `enemy.on_defeat(g.burst("sparks","other->x","other->y"), g.sfx("pop","7>3 5 v6-1"))`
to run effects once on the instance that fell, after drops and before removal. Multiple
instances of the same prefab can trigger separate effects in the same frame.

## Damage

`attack("melee", reach=12)` uses the facing direction. Both styles accept damage, button, cooldown,
telegraph, charge, combo, repeat, hitstop, element, status and duration. For shots set sprite, speed and lifetime.
Use `direction="up"` for a fixed upward shot even while strafing. Other fixed directions are down, left
and right. With auto, players fire in the facing direction and enemies aim at the player on launch.
Use `.resist(fire=50)`. Elements include normal, fire, ice, electric, water. Statuses include poison, stun, slow, burn.
Use `combo=3` for a three-attack damage chain. The step resets after 60 updates. Read `combo` in a combat-only game. With [scoring](scenes.md#independent-clocks-and-scoring), read `attack_combo` for damage and `combo` for the score multiplier. Use `HR_ATTACK_COMBO` in C for damage in either case.
Guard with B to deflect a bolt during the parry window. `g.use("combat",slots=12)` sets the shared shot pool.
A ranged enemy starts firing within its distance. Override just that range with
`enemy.attack("shot", reach=144)` to keep a short patrol. Lifetime and speed still limit travel.
A ranged enemy gets a warning delay. `g.boss("rook",at="R",health=9).attack("shot")` accelerates as health drops.

[Time a hit to a pose](animation.md) · [Hitboxes](animation.md#hitboxes) · [Enemy waves](actors.md#reuse)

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
