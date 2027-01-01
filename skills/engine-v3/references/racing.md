# Racing and recorded movement

## Racing

```python
g.race.track("quarry",width=38,height=28,laps=2)
g.race.driver(speed=4,steering=2,grip=18,fast_grip=4)
g.race.rival("ace",speed=1.75,lane=1)
g.race.rival("bolt",speed=2.5,lane=-1)
g.on("race_done && race_place==1","won=1")
g.hud("P{race_place} L{race_current} {race_time:clock}")
```

Drive with A or Up, brake with B, reverse with Down and steer with Left/Right.
Lower grip for a longer slide. Set fast_grip to cap grip above 75% forward
throttle, except while braking. Zero leaves the normal grip unchanged.
The timer and rivals wait for driving input. Customize the road with points in tile
coordinates, starting at the line. It closes automatically. Use 3–64 points.
For a hand-built room use `g.race.course(points,room="port",reach=12,laps=3)` and a
player at the first point. Pass one sprite or 4, 8 or 16 equal-size poses clockwise
from east. Rivals follow fixed lanes in tile offsets, at fractional pixels per update.
Check the lane against permanent barriers. Rivals keep moving outside the camera.

The last checkpoint sets the approach to the finish. Enter from that side.
Vehicles must point forward and stay out of reverse. On either course or track,
set `finish_direction="up"` (or down, left, right) to specify travel at the line.
Use `"any"` for an undirected finish.

Watch race_next (0 means the finish line), race_lap (completed), race_place (1 is first),
race_finishers (other drivers) and race_done. race_current is the one-based lap shown
to the player. race_best_lap starts at zero and keeps the first winning split on a tie.
race_time, race_split, race_last and race_best count updates and saturate at 65535.
Set `clock="frames"` on course or track to include extra VBlanks between active ticks.
Use `g.hud("L{race_best_lap} {race_best:clock}",when="race_done")` for the fastest lap.
Top speeds need room to turn.

## Ghost recording and rewind

```python
g.ghost(samples=120, every=2)
g.rewind(steps=16, every=3)
```

Ghost starts a fresh recording on A. B plays it from the beginning at the recorded cadence.
It uses six bytes per sample, has no collision, and clears on room entry or load.
Use `g.ghost("shade", at=("x","y"), flip=0, loop=True, record="pressed & J_START", play="pressed & J_B", stop="won")`
to record independent world coordinates and a custom sprite. Otherwise it copies the player.
Read ghost_count, ghost_recording, ghost_playing, ghost_index, ghost_x, ghost_y and ghost_done.
Call hr_record(), hr_replay() or hr_stop_ghost() from your own events.

Hold Select to rewind. Each step restores one snapshot taken every three simulation updates
by default. Release to branch. Set button to a, b, start or select. It needs a separate
button from pause or frame advance. Check history_count and rewinding. Call hr_forget()
for an irreversible event. Room entry, saving, loading and ordinary terrain edits clear
the past. Use terrain=True to rewind changed cells as well.

`g.inspect()["profile"]["rewind"]` lists every block and its size. By default this includes
game fields, declared plugin state, the gameplay RNG, update number, actors, collectibles,
movement, camera and combat. Choose fields=["score"] to rewind only that **game field**.
Register another fixed native object with `g.history.include("tiles_seen", 12)` before
building. Its exact byte size is checked at compile time. Screens, audio, ghost paths,
dialogue, machine time, cartridge saves and unregistered internals stay outside history.
Reduce steps and increase every for a longer interval within the same memory budget.
