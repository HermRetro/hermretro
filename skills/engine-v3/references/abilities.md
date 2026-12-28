# Tuning movement

* Place one start per playable room. A marker gives the tile's top left. Reversing at full speed crosses zero velocity.
* `swim` adds buoyancy. Hold A with dive. `fly` uses momentum and friction in sixteenths of a pixel.
* `gravity` accepts gravity_direction left, right, up or down. A jumps. Select with invert rotates gravity.
* `vehicle` uses A or Up for acceleration, Down for reverse, Left and Right for steering and B for braking.
* B can dash, run, pull while backing away, carry or throw with a direction. Throw requires carry. Avoid conflicting bindings.
* `hr_restart()` takes priority over `hr_retry()` after events. For long jumps use a [retry fade](scenes.md#room-transitions). A checkpoint retry preserves progress. Restart resets declared fields.
* Check `hero={"x":32,"y":40}`, grounded, facing, hanging, carrying (255 empty), dashing, heading, lost or won.

[Movement example](movement.md) · [Timing](timing.md) · [Ghosts and rewind](racing.md#ghost-recording-and-rewind)
