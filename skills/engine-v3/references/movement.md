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

Use `g.camera.bounds("roof",x=(0,96),y=0)` to allow only horizontal scrolling in a wide room.
Coordinates are the upper left of the 160×144 view, in pixels. Omit an axis for the full range.
Use `advance="right"` to prevent backward scrolling. With bounds enabled,
`hr_limit_camera(left,top,right,bottom)` returns zero for invalid limits or an excluded ship.
`hr_reset_camera_bounds()` restores the room settings. Shaking and camera pans respect the limits.
Use `hr_bound_view(x,y,width,height)` for a rectangle including the screen.
`g.camera.follow(runtime=True)` enables `hr_tracking.offset_x`, `offset_y`, `dead_x`, `dead_y`
and `hr_track_axes(HR_CAMERA_X,J_LEFT)` to follow horizontally and prevent backtracking.
Use `HR_CAMERA_XY,0` to resume both axes. `hr_shake_axes(12,3,HR_CAMERA_Y)` shakes vertically.

* Default `topdown` moves 2 pixels per update. Try `directions=4,acceleration_frames=4`. Rooms can override controller.
* `grid` taps one cell. Set grid, grid_delay and turn_buffer. Ice keeps direction.
* `platformer` uses A to jump and Down to drop. Tune jump_distance, jump_buffer and coyote_frames. `climb` adds ladders and ropes.
* Also [pointer](pointer.md), swim, fly, gravity, vehicle and none. Inspect motion for abilities. Unlock `p.ability("double_jump",unlocked=False)` with `abilities |= ABILITY_DOUBLE_JUMP`.
* Start resets unless `restart=False`. A after loss retries from checkpoint with progress. Release before pressing again.

[Controller tuning and checks](abilities.md) · [Hitboxes](animation.md#hitboxes) · [Racing](racing.md)
