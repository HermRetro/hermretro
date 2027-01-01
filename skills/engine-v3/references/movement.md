# Player movement

```python
from hermretro import Game
g=Game()
g.room("roof",["."*20]*14+["..@..............*..","#"*20])
p=g.player(at="@",controller="platformer",jump_height=28,time_to_apex=14)
p.ability("dash",distance=24,frames=4).ability("wall_jump").ability("ledge_grab")
g.camera.follow(p,lookahead=12,smooth=3)
g.pickup("cell",at="*")
g.check("collect","right:80",cell=1,lost=0,overflow=0)
g.build()
```

By default the camera follows the current body center. Use `g.camera.anchor("roof",4,8)`
to follow a pixel from the original body's top left. Crouching or changing the hitbox keeps the view steady.

Use `g.camera.bounds("roof",x=(0,96),y=0)` to allow only horizontal scrolling in a wide room.
Coordinates are the upper left of the 160×144 view, in pixels. Omit an axis for the full range.
Use `advance="right"` to prevent backward scrolling. Pans and shake respect the limits.
`g.controls(a=g.camera.limit(32,0,32,0),b=g.camera.reset_bounds())` locks the view, then restores
room limits. Use `g.camera.window(x,y,width,height)` for a rectangle including the screen.
Pass pixels or field expressions. A rejected range or an excluded ship returns zero.
For C plugins call `g.camera.bounds()` to enable `hr_limit_camera`, `hr_bound_view` and `hr_reset_camera_bounds`.
`g.camera.follow(runtime=True)` enables `hr_tracking.offset_x`, `offset_y`, `dead_x`, `dead_y`
and `hr_track_axes(HR_CAMERA_X,J_LEFT)` to follow horizontally and prevent backtracking.
Use `HR_CAMERA_XY,0` to resume both axes. `hr_shake_axes(12,3,HR_CAMERA_Y)` shakes vertically.

* Default `topdown` moves 2 pixels per update. `directions=4,axis_priority="recent"` turns on a second press.
  For eight directions try `normalize_diagonal=True,axis_priority="first"` to keep facing the first direction.
  Each diagonal axis uses three quarters of full speed.
* `grid` taps one cell. Set grid, grid_delay and turn_buffer. Ice keeps direction.
* `platformer` uses A to jump and Down to drop. Tune jump_distance, jump_buffer and coyote_frames. `climb` adds ladders and ropes.
* Also [pointer](pointer.md), swim, fly, gravity, vehicle and none. Inspect motion for abilities. Unlock `p.ability("double_jump",unlocked=False)` with `abilities |= ABILITY_DOUBLE_JUMP`.
* Start resets unless `restart=False`. A after loss retries from checkpoint with progress. Release before pressing again.

## Change movement during play

```python
from hermretro import Game
g=Game()
g.player(at=(16,32),speed=2).ability("dash",button="double_tap")
g.controls(a=g.motion.tune(speed=4,accel=64),b=g.motion.tune(speed=None,accel=None),phase="update")
g.test("boost","a+right:2",sync=True).expect(hero={"x":24}).then("b+right:1",hero={"x":26})
g.build()
```

Use the returned action in controls, triggers or tasks. `None` restores the starting setting.
`g.motion.read("speed")` returns a C expression. Restart resets tuning and rewind restores it.
Use pixels per update for speed, jump, run, climb, dash and terminal. Use sixteenths for accel,
brake, turn and gravity. Set coyote, buffer, dash_frames and cooldown in updates, grid in pixels.
Abilities still need unlocking. Double tap a direction within 15 updates to dash.

## Movement callbacks

```python
from hermretro import Game
g=Game(landings=0)
g.room("dock",["."*20]*16+["#"*20]*2)
g.player(controller="platformer",at=(16,120),gravity=8)
g.motion.on("groundStart","++landings")
g.controls(b=g.motion.bounce(4))
g.check("spring","b:4 -:44",grounded=1,landings=1)
g.build()
```

* Use Start or End on ground, fall, jump, dash, ladder, wall, knockback, blank, run, float and push. For example `jumpStart`, `dashEnd`, or `dashReady` when cooldown expires.
* Pass a C action or a [task](tasks.md) with `start=False`. Set `room=` to scope a binding. `g.motion.on(...,start=False)` returns the attach action. `g.motion.off("jumpStart")` detaches until reattached or room entry.
* `g.motion.set("blank")` stops movement. Release with `g.motion.set("ground")`. State requests wait for controller locks and scripted walks. Physics can change the state on the next update. Use `motion_state` in a check.

[Controller tuning and checks](abilities.md) · [Hitboxes](animation.md#hitboxes) · [Racing](racing.md)
