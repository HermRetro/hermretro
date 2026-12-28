# Diagnose a ROM

## Sprite and bank budgets

`peak` is the high water mark of submitted hardware sprites. `dropped` counts rejected pieces. `overflow` records exhausted queues. `late` counts extra VBlanks. A sprite scanline may still overflow at fewer than 40 total pieces. Inspect crowded poses during movement, skipped frames and the close edges of collision. Check the final cartridge again after changes.

Call `g.inspect()` to check a composition in memory before writing. The result lists the game, generated
filenames and a profile. The profile from `g.build()` also includes estimates per system and room.
Check `pressure` for near-limit costs, their largest contributor and a suggested fix.
For sprite loss, look at `rooms[name]` for `linePeak` (10), `spritePeak` (40) and `actorsOnLine`.
`linePeak` estimates the most sprite pieces on a single world line in a 160-pixel view at the initial
placements. Later movement, attachment layers, custom drawing and weather need a live check.

The converter estimates declared resources. For custom C or a crowded bank, use `chromatic_c_check {}`.
Read `budget` for linked headroom and `objectBytes.largestFiles` for what to split.
To measure just one source, pass `{"files":["src/atlas.c"]}`. A full build also includes object sizes.
These counts cover compiled game code and data. Libraries, explicit memory addresses, gaps and stack
use need separate checks. Treat `unmeasured` files or `unclassified` bytes as gaps.

## Measure the cartridge

```python
g.response("tap","a","jumping",within=6,offsets=8)
g.timing("edge","right:$run right+a:9 right:45",vary={"run":range(4,17)},expect={"won":1},minimum=5)
g.measure("cross","right+a:15 right:30",setup="-:20",landing=(20,120),max_damage=0,max_late=0)
g.reboot("remember","a:30 -:40",expect={"score":99})
```

* Response compares each button press with neutral from the same state. Use a changing game field.
* Timing reports successful frame counts, the longest run of adjacent tested cases and the first miss. Use one increasing list of up to 32 delays. Zero skips that input.
* Measure watches the player's origin against the camera, health losses, checkpoints, landings, late updates and overflow. A landing interval checks the x coordinate on each landing. Use `enemy="guard"` for alert to first health loss, or map an attack signal with `observe={"attack":"fired"}`.
* Map your own meaningful event counter with `observe={"event":"switches"}` and set `max_gap=90` for the longest quiet stretch including both ends. These measurements are design signals. They do not determine whether the game is fun. Up to twelve distinct fields including `expect`. Set an unused observation to None to make room.
* Reboot plays the save path, copies cartridge RAM and powers on from scratch. Set `after="start:10 -:40"` for manual load or `corrupt=0` to invert one byte on the copy.

Use a fixed route or a solved goal for delivery recordings. Experiments run on separate copies.

## Return to a game

Look in `lastConversion` for the [state names and button groups](controls.md), pause and restart behavior, actors and plugins.
In Hermes, a project summary can show `lastVerification` for the same ROM, source tree and
play-routes.json. An outdated result identifies what changed. Only a new build establishes
new evidence. During editing, `routeChecks.regression` reports changed native systems and a
shortlist of checks to examine first. Add `g.covers("edge","motion","world")` after a test
to name the systems it exercises. Every build with checks still replays them all.

## Inspect a paused frame

Attach up to four views to routes or goals. A view captures the first failing step or
the last successful step. It adds no cartridge code. Set screen=True on the route to
keep its unmarked screenshot too.

```python
g.debug("power", room="dock", actors=["player","cell",2], tiles=[(32,64)], read=["score"])
```

`debug.image` indexes a copy of the frame. Cyan, pink and yellow outline player, enemy
and other contacts. Lavender is the actor body when contacts use smaller boxes.
Blue marks solid floors and ledges, orange hazards and green trigger tiles.
`terrain=False` skips terrain outlines. Tiles use screen pixels on the scrolling
background below any window or raster bands. An ambiguous graphic can represent
several materials. The view leaves that collision outline blank.

The report includes the last presented camera position, live actor fields, AI targets,
queue and sprite peaks, late frames and active audio channels. Simulation may already
be working on the next frame. With multiple rooms give the expected room. A mismatch
keeps numeric actor identities. Default to the first four placements or select up to
eight by slot or unique name, twelve sample points and eight extra variables.
