# Enemy behavior

```python
from hermretro import Game
g=Game(alarms=0)
g.player(at=(16,56))
watch=g.enemy("watch",at=(72,56),behavior="patrol",distance=16)
watch.react("guard",seen=True,after=6,linger=24,enter="++alarms")
watch.react("investigate",alerted=True)
g.controls(a="hero.x=72; hero.y=40",b="hr_noise(72,24,96)",phase="input")
g.test("sight","a:5",sync=True).expect(alarms=0).then(
    "-:3",alarms=1,actors={"watch":{"behavior":"guard"}})
g.test("lure","b:1 -:45",sync=True).expect(
    actors={"watch":{"behavior":"investigate","x":72,"y":24}}
).then("-:100",actors={"watch":{"behavior":"patrol","y":56}})
g.build()
```

Use pixels or a marker tile, optionally `room=`. Combine conditions with `watch.react("flee",near=12,seen=True)`.

* The first ready reaction wins. The example guard needs six consecutive sightings, then stays
  on guard for 24 more updates after losing sight. Set `after` to 1–255 (default 1) and `linger`
  to 0–255 (default 0). Each instance counts awake updates. A fresh match restores the full linger time.
* A rule waiting for enough matches lets later rules run. Once it wins, it resets later rules.
  With no winner the starting behavior resumes. The behavior still uses its own range and target.
* Use `enter` and `leave` for one action each time the selected rule changes, even between rules
  with the same behavior. The old rule leaves before the new one enters, before movement.
  Use `other` for the instance in actions and `a` in a `when` condition. To start a [script](tasks.md)
  once, pass the action returned by `g.task(...,start=False)` as `enter`. Removal and room changes
  discard the rule without a leave action.

For a unique placement use `ref=g.actor_ref("watch",room="yard")` then `g.on("stage==ROOM_yard",f"{ref}.hidden=1")`. Guard by room because another scene reuses the slot.

Noise alerts for 90 awake updates within the radius on both axes. Investigation follows sound. Guards and ambushers prioritize sight. Play audible effects separately.

Also try vertical, chase, follow, orbit, wander, turret, formation, boss, still, seek or `watch.path([(48,32),(88,32)])`.

Use `watch.collisions(world=True,actors="!ghost")` to pass through other actors while ghost is set. Each switch accepts a boolean or C condition checked every update. World controls terrain and hazards. Actors controls contacts, hits, plates, crates and rides. Both preserve movement, drawing and room limits. For one instance call `hr_collisions(&actors[i],1,0)` instead.

[Reactions, prefabs and waves](prefabs.md) · [Poses](animation.md) · [Combat](combat.md)

Use `g.actor("dial",at=(8,8),pinned=True)` for a screen sprite. It stays awake and ignores collisions by default.
Use `always_awake=True` to keep a world actor active offscreen. `persistent=True` remembers a collected actor.

Use `surface="solid"` to block the player from every side or `surface="platform"` to
allow jumping up through the actor. A platformer can ride either on an AI path or
scripted move. The actor keeps its own role, animation and interaction. Disable actor
contacts to pass through. Players and crates have their own collision rules.
Studio flags 1 and 2 are available to native code as `HR_SURFACE_FLAG1` and
`HR_SURFACE_FLAG2` in the actor's `surface` byte.

## Interactions

For a whole area, use `g.zone("pier","++visits",at=(0,96),size=(240,48),leave="++departures")`.
The first overlapping zone in the room wins. Crossing into another runs its entry before the old exit.
Use `button="a"` to repeat entry on a fresh press or `camera=True` to follow the viewport.
Check `zone="pier"` or `hr_zone=0` outside. Zones need no actors of their own. Use `g.trigger`
for independent overlaps, swept crossings, guards or art.

Use `g.npc("ada","WAIT",at=(28,40),button="b",reach=8,facing=True)` to talk from nearby.
For a switch use `g.trigger("bell","++rings",button="a",at=(24,40),priority=2,when="ready")`.
Declare fields first. The action can read `other` or call a game helper.

* A button picks one eligible target per press. Higher priority wins, then first placement.
  A listener with `consume=False` runs before selection finishes and shares the press.
  Earlier input bindings, pause or restart may already own it.
* Without a button a trigger runs on each touch. Use `edge="enter"` or `edge="leave"` for one
  update per crossing, `once=True` to collect it permanently. Set `consume=True` or a
  positive priority to select a single automatic interaction. An NPC defaults to A.
* `edge="enter_or_press",button="up"` also fires on fresh Up presses while inside.
  `view_enter` and `view_leave` track camera overlap independently of the player.
* Zero reach uses swept contact. Positive reach extends current hitboxes in pixels on all
  sides or only forward with `facing=True`. It does not test intervening terrain.
