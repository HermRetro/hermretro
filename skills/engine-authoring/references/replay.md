# Replay a ROM

See `routeChecks.fixedPassed` and `results`. Request `detail:"full"` for inputs. From boot use `chromatic_emulator_run` with just `romPath` and `verify:"reach"` (check name). From here use `chromatic_emulator_step` with `savedRoute`.

## Inspect without advancing

* Read up to 32 globals after a move, or now with `chromatic_emulator_step {"frames":0,"debug":{"variableNames":["score","lives"]},"includeImages":false}`.
* Find globals with `chromatic_emulator_inspect {"view":"symbols","symbol":"score"}`. Omit the filter for all. Static names are private.
* Read `{"view":"memory","symbol":"score","length":2}`. For display control use `"LCDC_REG"` and length 1 if exported.
* `chromatic_emulator_input_test {"button":"a","variable":"score","profileFrames":90}` profiles a copy from here. For held inputs `tapSetup` reports one neutral frame before tap trials.
* `{"view":"oam","offset":0,"limit":8}` pages before `visibleOnly`. Use `offset:next` for sprites or symbols.
* `{"view":"screen","includeScanlineSummary":true}` gives tiles, RGB counts and sprite limits. Add `"rect":[8,16,16,8]` for indexed pixels and colors. Scripts cannot open screenshots.

## After an edit

`chromatic_project_inspect {"summary":true}` returns `lastConversion` ([bindings](controls.md), state, actors, plugins) and `lastVerification` (ROM, sources, routes). Rebuild stale results. All checks rerun. Pair `g.covers("edge","motion","world")` with `routeChecks.regression` for affected checks.

[Checks](play.md) · [Proofs](proofs.md) · [Bare C](bare-routes.md) · [Diagnostics](diagnostics.md) · [Saves](saves.md)
