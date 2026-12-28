# Verify the behavior on the cartridge

After runtime edits run `chromatic_rom_build {"convert":true}`. For bare C or a converted game use `{}`. Check `verification` and fix the first error before rebuilding. See hermretro:setup for missing tools. Use the returned ROM with `chromatic_emulator_run`. Observe the opening. Wait, press, hold or release as the request requires. Batch inputs with `chromatic_emulator_step`. Keep route arrays in scratch/run.json and replay after rebuilding with `{"routePath":"scratch/run.json"}`. Use `until` for timing, `expect` for checks and `routeSteps` for prefixes. Only skip images for nonvisual checks.

For a small edit reproduce the issue, check the fix and a nearby risk. For new work follow hermretro:rom-debugging references/quality.md. For extensive testing, vary histories, test boundaries and check interactions. Honor open checks and requested coverage. Use short recordings for planned checks. Replay bound checks with `chromatic_rom_build {"replayChecks":true}`. This can end headless play. See references/plan-replay.md in hermretro:rom-debugging. Check that the player uses the tested cartridge. Emulator frames cannot establish audio quality or physical behavior.

## Continuous runs

Use F1 only when planned or requested. The outcome can be an agreed traversal, an observation over time or an ending. Keep existing F1 requirements. Include it in an applicable test plan, otherwise report directly. Record from power-on on the final ROM with `chromatic_emulator_run`, `restart:true` and `recording:{}`. Use known inputs, no restores, memory changes or shortcuts. Verify the agreed outcome, then stop with `chromatic_emulator_recording` and the true result. With a plan, bind a passing F1 without an action limit and replay. Repeat on a new ROM.

Supply the stopped native recording's `recordingPath` or retrieved `archivePath` as `finishRun` for F1 passed or failed. Use `not run` without a recording if skipped. For a blocked requirement, report the last verified point and mark the preview and report `unfinished`. Follow hermretro:game-delivery.
