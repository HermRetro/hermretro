# Actors and reactions

Coordinates are pixels. A marker such as `"E"` places an instance on every matching tile. Limit placement with `room=`. Actors sleep beyond the view margin.

```python
from hermretro import Game
g = Game()
g.player(at=(16,56))
watch = g.enemy("watch", at=(72,56), behavior="patrol", distance=16)
watch.react("investigate", alerted=True)
g.controls(b="hr_noise(72,24,96)")
g.test("lure","b:1 -:45",sync=True).expect(
    actors={"watch":{"behavior":"investigate","x":72,"y":24}}
).then("-:100",actors={"watch":{"behavior":"patrol","y":56}})
g.build()
```

## Behavior

Choose patrol, vertical, chase, flee, follow, orbit, wander, guard, ambush, turret, formation, investigate, boss, still or seek. For waypoints use `bat.path([(48,32),(88,32)])`.

`bat.react("flee",health=1).react("still",near=12,seen=True)` tests rules in order. The first match wins, otherwise the starting behavior resumes. Combine conditions on one rule to require all. Health is a maximum, near checks both axes, seen tests sight within distance. Use `when="a->state"` for custom C. `hr_sees(a,x,y)` tests sight. Seek searches 9×9 tiles. Tune shared work with `g.use("encounters",expansions=2)`.

`hr_noise(x,y,radius)` alerts enemies in range on both axes for 90 awake updates. Tune with `g.use("encounters",noise_ticks=96)`. Investigation follows the latest sound even in sight of the player. Guards and ambushers prioritize sight. Trigger audible effects separately.

## Reuse

```python
bird=g.prefab("bird",role="enemy",behavior="patrol",health=2)
g.spawn(bird,at=(48,20),health=5)
bird.on("pressed & J_B","other->state ^= 1")
g.wave("flock",bird,at=(120,28),live=3,every=45,count=8)
```

`bird.on` runs after global rules per awake, enabled instance. Use `other` for that instance, `g.on` for one global action. Rules run in events by default. Other phases are update, before_movement, after_collision and animate. A wave reserves `live` slots, retries when full and counts launches in `flock`. Omit count for an endless wave. `bird.configure(speed=2)` updates inherited values, preserving spawn overrides. Use `g.pool(4)` to reserve four native `hr_spawn` slots.

[Doors and pickups](worlds.md) · [Poses and hitboxes](animation.md) · [Weapons and bosses](combat.md) · [Player movement](movement.md)
