# Find or replay a path

Without vision, use `chromatic_emulator_inspect {"view":"screen"}` for tile coverage and RGB counts.
Add `"rect":[8,16,16,8]` for exact indexed pixels and their color key. The frame stays put.
Project scripts cannot open emulator screenshots.

```python
g.player(at=(8,48))
g.pickup("gem",at=(40,48))
g.goal("reach",["right:8","up:8"],{"gem":1},depth=4,screen=True)
```

Use up to twelve moves and depth 1–32. A goal reserves 3,600 frames plus `setup`. Search tries a prior solution first. Verify the actual result and keep useful inputs as a fixed check.

* Probe inventory with `inventory={"cell":1}`, a menu with `dialogue="shop",choice="Buy"` (original label), a room with `room="dock"`.
* `g.idle("won",frames=600,policy="require")` tests passive success. Choose `"allow"` for either outcome or `"forbid"` for no winning frames.
* `routeChecks.fixedPassed` groups passing fixed checks. Read the rest in `results`. Request `detail:"full"` for inputs.
* Pass the built `romPath` and `verify:"reach"` to `chromatic_emulator_run` for a fresh replay. Use `savedRoute` on `chromatic_emulator_step` from the current state.
* Find globals on the running ROM with `chromatic_emulator_inspect {"view":"symbols","symbol":"score"}`. Omit the filter for all names. Pass `next` as `offset`. Read with `{"view":"memory","symbol":"score"}`, adding `length` for raw bytes.

[Check syntax](play.md) · [Diagnose a failure](diagnostics.md) · [Battery checks](saves.md)

## Prove an interaction

```python
from hermretro import Game
g=Game(lit=0)
g.sprite("lamp",["33333333"]*8,"000000 11aaee 0055dd ffea44")
g.draw("lamp",32,56,when="lit")
click=g.sfx("click","12>3 8 v8-1")
g.controls(a="lit=1;"+click,b="lit=0")
g.test("toggle","-:12").expect(lit=0).then("a:3 -:15",lit=1).prove(
    "a",field="lit",region=(32,56,8,8),minimum=64,audio=True).then(
    "b:4 -:8",lit=0).same_as(0)
g.build()
```

* `prove` repeats the route from boot through this step, removing just this step's chosen button.
  One expected field must change. Use `field=` to require a particular resolved field.
  The repeat counts against the frame budget. With `sync=True` both runs stop at the same logic tick.
  Allow the display a few ticks to catch up. Audio comparisons need a video-frame route.
* `region=(x,y,width,height)` requires at least `minimum` changed pixels at the step's end.
  Choose a tight area and include time for drawing. `audio=True` requires a changing stereo signal
  during the step and a different mix from the control. A soundtrack change also counts.
* To catch an empty ending panel, crop inside its border and append
  `.nonblank((32,56,96,16),minimum=12,changed_from=0)` to the expectation after drawing.
  At least 12 pixels in the final displayed frame must differ from the crop's most common color.
  Optional `changed_from=0` also requires 12 or more pixels to differ from step zero in that crop.
  `minimum` defaults to 1 and must be smaller than the crop's pixel count.
* `same_as(0)` rechecks step zero's fields and pixels. Use `fields=False` to assert different values
  while comparing only the picture. Restrict `region`, mask moving decoration
  with `ignore=[(x,y,w,h)]` or set a pixel `tolerance`. A failed comparison shows both frames.
* A delivery recording rechecks frame numbers and the measured pixels and audio on the passing ROM.

## After an edit

Use `chromatic_project_inspect {"summary":true}` to recover [bindings](controls.md), state, actors and plugins under `lastConversion`. In Hermes, `lastVerification` checks the ROM, sources and play-routes.json. Rebuild stale results.

Name dependencies with `g.covers("edge","motion","world")`. Every build with checks replays them all. Review `routeChecks.regression` for changed systems and the most relevant checks.
