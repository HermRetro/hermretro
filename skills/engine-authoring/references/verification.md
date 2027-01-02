# Verify the final ROM

Build with `chromatic_rom_build {"convert":true}` after runtime edits or `{}` for bare C or converted games. Check `verification`. Fix the first failure. For missing tools see hermretro:setup.

Reuse passing checks on this ROM. Cover gaps with `chromatic_emulator_run` and observe the opening. Batch up to 16 live steps (8 images) in `chromatic_emulator_step` with `route` and `expect.variables`. Add `feedback:true` for screen and audio changes, `watch` for transitions or `debug.variableNames` for final values. Inspect separately only for missing evidence. Use `until` for timing. Skip images only for nonvisual checks.

Reproduce defects first. Verify the fix and a nearby risk. For new work see references/quality.md. For extensive testing vary histories, boundaries and interactions. Honor requested and open checks. Save route arrays for `{"routePath":"scratch/run.json"}`, optionally limiting `routeSteps`. Use short recordings for plans. `chromatic_rom_build {"replayChecks":true}` replays bound checks and may end headless play. See references/plan-replay.md. Confirm the player uses the tested ROM. Frames cannot establish audio quality or hardware behavior.

## Continuous runs

Only for agreed F1 outcomes, including traversal, duration or ending. Keep requirements in the plan if applicable. On the final ROM use `chromatic_emulator_run` with `restart:true` and `recording:{}`. Play from boot without restores, memory changes or shortcuts. Verify the outcome and stop with `chromatic_emulator_recording` and the true result. Bind planned passes without an action limit and replay. Repeat on a new ROM.

For passed or failed F1 supply the stopped `recordingPath` or retrieved `archivePath` as `finishRun`. If skipped use `not run` without a recording. If blocked report the last verified point and mark report and preview `unfinished`.
