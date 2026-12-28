# Controllers and abilities

```python
from hermretro import Game
g = Game()
g.room("roof", ["."*20]*14 + ["..@..............*..", "#"*20])
p = g.player(at="@", controller="platformer", health=3, jump_height=28, time_to_apex=14)
p.ability("dash",distance=24,frames=4).ability("wall_jump").ability("ledge_grab")
g.camera.follow(p,lookahead=12,smooth=3)
g.pickup("cell",at="*")
g.check("collect","right:80",cell=1,lost=0,overflow=0)
g.build()
```

Positions are pixels, speed is pixels per update. A marker uses the tile's top left. Set a room's controller to override the player. Place a start in each playable room.

| Controller | Inputs and tuning |
|---|---|
| topdown | D-pad. Default speed 2, acceleration_frames 1, directions 8 or set 4. Reversing at full speed crosses zero velocity. |
| grid | Tap one cell. Set grid, grid_delay before repeats and turn_buffer to save a turn. Ice keeps direction. |
| platformer | A jumps, Down drops. Tune jump_height, time_to_apex, jump_distance, jump_buffer and coyote_frames. |
| climb | Platformer plus Up and Down on ladders and ropes |
| swim | Buoyancy. Hold A with dive. |
| fly | Momentum. Friction uses sixteenths of a pixel. |
| gravity | Set gravity_direction to left, right, up or down. A jumps, Select with invert rotates. |
| vehicle | A or Up accelerates, Down reverses, Left and Right steer, B brakes. |
| none | Scripted movement |

Unlock later with `p.ability("double_jump",unlocked=False)` then `abilities |= ABILITY_DOUBLE_JUMP`. Inspect motion for all abilities and defaults. B can dash, run, pull while backing away, carry or throw with a direction. Throw requires carry. Avoid competing bindings.

Start resets unless `restart=False`. A after defeat retries from the checkpoint with earned progress. Both consume presses until release. `hr_restart()` takes priority over `hr_retry()` after events, before room entry. Check `hero={"x":32,"y":40}`, grounded, facing, hanging, carrying (255 empty), dashing, heading, lost or won.

[Hitboxes](animation.md#hitboxes) · [Racing](racing.md#racing) · [Ghosts and rewind](racing.md#ghost-recording-and-rewind)
