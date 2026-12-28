# ROM checks

Use up to 32 named checks within 14,400 frames. Each starts at power-on on the current ROM, after emulator startup. Input words use held frames, + for simultaneous buttons and - for idle. Use screen=True for images. Give ordinary work RAM fields (including GBDK bank 1) and small integer expectations, including signed fields, array entries or struct members.

```python
g.check("move", "right:80", hrp_drift_x=152, screen=True)
g.route("return_trip", ("left:45", {"hrp_drift_x":0}), ("right:90", {"hrp_drift_x":152}))
g.goal("find", ["left:15","right:15"], {"hrp_drift_x":0}, depth=6)
```

For exact input timing, `g.test("first","right:1",sync=True).expect(hero={"x":18})`
checks after one complete game tick from the first draw. `g.check` and `g.route` also
accept `sync=True`. Ticks count presentations including pauses. Use `updates` to check
simulation progress. Leave sync off for video frames, screenshots and replayable routes.
A video frame can end during a game tick.

Use the same names in a check, a route step or a goal. For example,
`g.check("offer","b:8",dialogue="shop",choice="Buy")` checks both the
message and a visible option. Use the original choice label before translation.

Convert and run `chromatic_rom_build {}`. Inspect verification for the test verdict. success covers compilation. Read routeChecks for per-check results. In chat `fixedPassed` groups successful fixed routes by name with the final frame and any matching screenshot. `results` keeps the other rows. A miss gives the first failed expectation. Change the game if broken, or correct the timing after observing the ROM. Retest. `detail:"full"` includes passing inputs. For a passing check use `chromatic_emulator_run` with just romPath and verify set to the check name to replay and record it freshly. Use `chromatic_emulator_step` with savedRoute to try one from the current state. Also inspect the visual result and compare with idle or other inputs.

## Bare C

Save checks in play-routes.json at the project root. Run `chromatic_rom_build {}` directly. Read non-static C globals by name. Each step pairs held inputs with 1–8 expected integers.

```json
{
  "idle": [["-:60", {"knots":0}]],
  "stitch": [["a:4 -:8", {"knots":1}], ["a:4 -:8", {"knots":2}]],
  "hold": {"steps":[["a:60", {"knots":1}]], "screens":[0]}
}
```

Use up to eight steps per route. Steps run in sequence. Each named route starts fresh. Ask for up to two screens by step index. A failure includes the missed step. For input search use `{"solve":{"moves":["a:4 -:8","b:4 -:8"],"expect":{"knots":2}}}`. Reserve 3,600 frames plus setup per search. File and generated checks share the count and frame limits above.

peak is the high water mark of submitted hardware sprites. dropped counts rejected pieces. overflow records exhausted queues. late counts extra VBlanks. A sprite scanline may still overflow at fewer than 40 total pieces. Inspect crowded poses during movement, skipped frames and the close edges of collision. Check the final cartridge again after changes.

Call `g.inspect()` to check a composition in memory before writing. The result lists the game, generated
filenames and a profile. The profile from `g.build()` also includes estimates per system and room.
Check `pressure` for near-limit costs, their largest contributor and a suggested fix.
For sprite loss, look at `rooms[name]` for `linePeak` (10), `spritePeak` (40) and `actorsOnLine`.
These describe initial placements. Check live effects, layers and shots on a ROM route.
`linePeak` estimates the most sprite pieces on a single world line in a 160-pixel view at the initial
placements. Later movement, attachment layers, custom drawing and weather need a live check.

The converter estimates declared resources. For custom C or a crowded bank, use `chromatic_c_check {}`.
Read `budget` for linked headroom and `objectBytes.largestFiles` for what to split.
To measure just one source, pass `{"files":["src/atlas.c"]}`. A full build also includes object sizes.
These counts cover compiled game code and data. Libraries, explicit memory addresses, gaps and stack
use need separate checks. Treat `unmeasured` files or `unclassified` bytes as gaps.

## Name the outcome

```python
g.test("power","right:32").expect(
    room="dock", inventory={"cell":1}, actors={"cell":{"alive":False}}, hero={"health":4}
).then("right:75",won=True)
```

For actors use one unique placement in that room. Otherwise read an explicit selector such as
`{"actors[2].enabled":0}`. Inventory assertions use item IDs. Check plain counters directly.
A built-in winning door adds 300 idle frames checking that won never becomes 1.
Override that with `g.idle("won",frames=600,policy="require")` for a passive game,
`policy="allow"` to record either result or `policy="forbid"` to reject even a one-frame win.
Custom wins use their own field and value. The idle window starts after boot and optional setup.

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
