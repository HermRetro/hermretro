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

[Measure response, timing windows and damage](timing.md)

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
