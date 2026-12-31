# Replay a ROM

Read `routeChecks.fixedPassed` for passes, `results` for the rest. Request `detail:"full"` for inputs. To replay from boot pass `romPath` and `verify:"reach"` to `chromatic_emulator_run` with your check name. From the current state use `savedRoute` on `chromatic_emulator_step`.

## Inspect without advancing

* Include `debug` on the move to read up to 32 final globals. To read them now use `chromatic_emulator_step {"frames":0,"debug":{"variableNames":["score","lives"]},"includeImages":false}`.
* Find non-static globals with `chromatic_emulator_inspect {"view":"symbols","symbol":"score"}`. Omit the filter for all. Read bytes with `{"view":"memory","symbol":"score","length":2}`.
* Inspect the display control byte with `{"view":"memory","symbol":"LCDC_REG","length":1}` if the build exports it.
* `chromatic_emulator_input_test {"button":"a","variable":"score","profileFrames":90}` measures taps and pacing on a copy. `tapSetup` reports a neutral frame before taps when buttons were held. The profile starts at the original frame.
* Sprites use `{"view":"oam","offset":0,"limit":8}`. Slots precede `visibleOnly` filtering. Page sprites or symbols with `offset:next`.
* Without vision use `chromatic_emulator_inspect {"view":"screen","includeScanlineSummary":true}` for tile coverage, RGB counts and sprite limits together. Add `"rect":[8,16,16,8]` for exact indexed pixels and their color key. Scripts cannot open emulator screenshots.

## After an edit

Use `chromatic_project_inspect {"summary":true}`. `lastConversion` lists [bindings](controls.md), state, actors and plugins. `lastVerification` checks the ROM, sources and play-routes.json. Rebuild stale results. Every build replays all checks.

With `g.covers("edge","motion","world")`, see `routeChecks.regression` for changed systems and relevant checks.

[ROM checks](play.md) · [Goals and input proofs](proofs.md) · [Plain C checks](bare-routes.md) · [Diagnostics](diagnostics.md) · [Battery checks](saves.md)
