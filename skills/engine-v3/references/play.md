# ROM checks

Use up to four named checks. Each starts at power-on on the current ROM, after emulator startup. Input words use held frames, + for simultaneous buttons and - for idle. Use screen=True for images. Give fixed work RAM fields and small integer expectations, including signed fields, array entries or struct members.

```python
g.check("move", "right:80", hrp_drift_x=152, screen=True)
g.route("return_trip", ("left:45", {"hrp_drift_x":0}), ("right:90", {"hrp_drift_x":152}))
g.goal("find", ["left:15","right:15"], {"hrp_drift_x":0}, depth=6)
```

Convert and run `chromatic_rom_build {}`. Inspect verification for the test verdict. success covers compilation. Read routeChecks for per-check results. A miss gives the first failed expectation. Change the game if broken, or correct the timing after observing the ROM. Retest. `detail:"full"` includes passing inputs. For a passing check use `chromatic_emulator_run` with just romPath and verify set to the check name to replay and record it freshly. Use `chromatic_emulator_step` with savedRoute to try one from the current state. Also inspect the visual result and compare with idle or other inputs. Keep additional named routes in play-routes.json within the combined four-check limit.

peak is the high water mark of submitted hardware sprites. dropped counts rejected pieces. overflow records exhausted queues. late counts extra VBlanks. A sprite scanline may still overflow at fewer than 40 total pieces. Inspect crowded poses during movement, skipped frames and the close edges of collision. Check the final cartridge again after changes.

Call `g.inspect()` to check a composition in memory before writing. The result lists the game, generated
filenames and a profile. The profile from `g.build()` also includes estimates per system and room.
`linePeak` estimates the most sprite pieces on a single world line in a 160-pixel view at the initial
placements. Later movement, attachment layers, custom drawing and weather need a live check.
