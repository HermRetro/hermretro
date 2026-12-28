# Find or replay a path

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

[Check syntax](play.md) · [Diagnose a failure](diagnostics.md) · [Battery checks](saves.md)

## After an edit

Use `chromatic_project_inspect {"summary":true}` to recover [bindings](controls.md), state, actors and plugins under `lastConversion`. In Hermes, `lastVerification` checks the ROM, sources and play-routes.json. Rebuild stale results.

Name dependencies with `g.covers("edge","motion","world")`. Every build with checks replays them all. Review `routeChecks.regression` for changed systems and the most relevant checks.
