# Prefabs and waves

```python
bird=g.prefab("bird",role="enemy",behavior="patrol",health=2)
g.spawn(bird,at=(48,20),health=5)
bird.on("pressed & J_B","other->state ^= 1")
g.wave("flock",bird,at=(120,28),live=3,every=45,count=8)
```

* `bird.configure(speed=2)` changes inherited values, preserving spawn overrides. A marker places an instance per matching tile.
* `bird.on` runs after global rules per awake, enabled instance. Use `other` for that instance. Rules default to events. Other phases include update, before_movement, after_collision and animate.
* `bird.react("flee",health=1)` uses a maximum health. Near checks both axes. Seen checks sight within distance. Use `when="a->state"` for C conditions and `hr_sees(a,x,y)` for sight.
* Seek searches 9×9 tiles. Tune with `g.use("encounters",expansions=2,noise_ticks=96)`.
* A wave reserves `live` slots, retries when full and counts launches in `flock`. Omit count for endless waves. `g.pool(4)` reserves four native `hr_spawn` slots.

[Patrol and distraction](actors.md)
