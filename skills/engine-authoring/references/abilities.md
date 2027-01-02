# Tuning movement

* Place one start per playable room. A marker gives the tile's top left. Reversing at full speed crosses zero velocity.
* `swim` adds buoyancy. Hold A with dive. `fly` uses momentum and friction in sixteenths of a pixel.
* `gravity` accepts gravity_direction left, right, up or down. A jumps. Select with invert rotates gravity.
* `vehicle` uses A or Up for acceleration, Down for reverse, Left and Right for steering and B for braking.
* B can dash, run, pull while backing away, carry or throw with a direction. Throw requires carry. Avoid conflicting bindings.
* `hr_restart()` takes priority over `hr_retry()` after events. For long jumps use a [retry fade](scenes.md#room-transitions). A checkpoint retry preserves progress. Restart resets declared fields.
* Check `hero={"x":32,"y":40}`, grounded, facing, hanging, carrying (255 empty), dashing, heading, lost or won.

[Movement example](movement.md) · [Timing](timing.md) · [Ghosts and rewind](racing.md#ghost-recording-and-rewind)

## Fine controls

```python
from hermretro import Game
g=Game()
g.room("shed",["."*20]*17+["#"*20])
p=g.player(at=(32,128),controller="platformer",jump_button="b",air_turn_frames=4)
p.ability("double_jump",extra=2,strength=75).ability("run",button="a",style="toggle",speed=3)
g.test("jump","-:4 b:2",sync=True).expect(jumps=1).then(
    "-:3 b:2",jumps=2).then("-:3 b:2",jumps=3,overflow=0)
g.build()
```

* Inspect `motion` for ranges, `api:actor.movement` or `api:actor.ability` for defaults. Use `turn_frames`, `stop_frames` or their
  `air_` equivalents to change direction or brake. Disable midair steering with `air_control=False`.
  `brake_turn=True` stops you for one update before reversing direction.
  `face="horizontal"` ignores vertical turns. `face="fixed"` keeps the spawn facing.
* `p.ability("run",ramp="smooth")` accelerates to walking speed before running.
  `ramp="instant"` reaches run speed immediately.
* `jump_button=None` or `drop_button=None` disables that action. `drop_jump=True` requires
  Drop and a new Jump together on a ledge. `drop_edge="tap"` accepts either chord order.
  `drop_edge="hold"` accepts a held combination. `jump_cut` is the percentage of launch velocity
  retained at most on release. `jump_hold` applies `hold_speed` in pixels or `hold_gravity`
  in sixteenths for extra updates instead of the standard ascent table.
* `p.ability("dash",button="b",axis="horizontal",from_state="ground",jump_after=2)`
  permits jumping out of the dash from its third update. Use `require_input=True` to require
  a direction and `gravity=True` to keep falling. `object_button` selects carry and pull.
* Set `wall_jump` with `limit` per landing, `kick` speed and `frames` of control lock.
  Set `climb` with `speed`, `jump`, `walk_off`, `drop` (Down plus Jump) and `hop` speed.
  `float` takes `button` and `terminal` in sixteenths. `push` takes `delay` in updates.
* Check `motion={"running":1,"wait_dash":0}`, `floating`, `wall_jumps`, `on_platform` (slot),
  `hold_left`, `dropping`, `buffer` or `grace` inside the same dict.
