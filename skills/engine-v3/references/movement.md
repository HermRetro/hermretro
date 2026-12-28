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

* Default `topdown` moves 2 pixels per update. Try `directions=4,acceleration_frames=4`. Rooms can override controller.
* `grid` taps one cell. Set grid, grid_delay and turn_buffer. Ice keeps direction.
* `platformer` uses A to jump and Down to drop. Tune jump_distance, jump_buffer and coyote_frames. `climb` adds ladders and ropes.
* Also [pointer](pointer.md), swim, fly, gravity, vehicle and none. Inspect motion for abilities. Unlock `p.ability("double_jump",unlocked=False)` with `abilities |= ABILITY_DOUBLE_JUMP`.
* Start resets unless `restart=False`. A after loss retries from checkpoint with progress. Release before pressing again.

[Controller tuning and checks](abilities.md) · [Hitboxes](animation.md#hitboxes) · [Racing](racing.md)
