# Enemy behavior

```python
from hermretro import Game
g=Game()
g.player(at=(16,56))
watch=g.enemy("watch",at=(72,56),behavior="patrol",distance=16)
watch.react("investigate",alerted=True)
g.controls(b="hr_noise(72,24,96)")
g.test("lure","b:1 -:45",sync=True).expect(
    actors={"watch":{"behavior":"investigate","x":72,"y":24}}
).then("-:100",actors={"watch":{"behavior":"patrol","y":56}})
g.build()
```

Use pixels or a marker tile, optionally `room=`. Distant actors sleep. First matching reaction wins, otherwise the starting behavior resumes. Combine conditions with `watch.react("flee",near=12,seen=True)`.

Noise alerts for 90 awake updates within the radius on both axes. Investigation follows sound. Guards and ambushers prioritize sight. Play audible effects separately.

Also try vertical, chase, follow, orbit, wander, turret, formation, boss, still, seek or `watch.path([(48,32),(88,32)])`.

Use `watch.collisions(world=True,actors="!ghost")` to pass through other actors while ghost is set. Each switch accepts a boolean or C condition checked every update. World controls terrain and hazards. Actors controls contacts, hits, plates, crates and rides. Both preserve movement, drawing and room limits. For one instance call `hr_collisions(&actors[i],1,0)` instead.

[Reactions, prefabs and waves](prefabs.md) · [Poses](animation.md) · [Combat](combat.md)
