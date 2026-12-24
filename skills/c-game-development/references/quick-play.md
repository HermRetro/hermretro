# C playtesting in a few calls

Choose your own buttons and globals. Examples use fixed WRAM (u8 by default, also i8, u16 and i16).
Use tool_describe with one name for full options. Read the longer pages for special cases.

1. Build via `chromatic_rom_build {}`. Check success and diagnostics.
2. Start a recording via `chromatic_emulator_run {"romPath":"build/game.gbc","restart":true,"recording":{}}`.
   Save recordingPath. Inspect visuals at native size.
3. Batch known moves with `chromatic_emulator_step {"route":[{"inputs":"start:2 -:60","expect":{"variables":{"room":1}}},{"inputs":"right:40","until":{"variable":"x:i16","above":50}}]}`.
   A miss stops the route. Use the returned frame and toActionIndex. Buttons stay held until changed.
4. For uncertain timing use `chromatic_emulator_step {"find":{"inputs":["right:6","right+a:12"],"saveAs":"walk","explore":{"targets":[{"x:i16":[72,80]}],"protect":"hp"},"expect":{"hp":3}}}`.
   Search runs on copies. Only a found path advances live. Check the live route result separately.
   Reuse moves with a fresh goal via `chromatic_emulator_step {"find":{"tactics":"walk","explore":{"targets":[{"room":2}]}}}`.
   Use chromatic_emulator_trials for exploration alone. Set includeImages false on steps for state only.
5. With a test plan, bind observed checks together. Use real IDs, recording and action indices.
   `chromatic_playtest {"action":"bind","recording":"session-id","bindings":[{"check":"C1","toActionIndex":8,"expect":{"variables":{"room":1}}},{"check":"C2","toActionIndex":14}]}`.
   Default matches frames. For F1 finish the whole run, stop recording as passed, bind the full run.
6. Replay via `chromatic_playtest {}` or rebuild with `chromatic_rom_build {"replayChecks":true}`.
   Check each result separately. A build alone cannot verify a game. Inspect failed evidence, fix and recheck.
   Follow the delivery skill. Report missing checks and limits honestly.

[Controls, saves and diagnostics](playing-and-faults.md) · [Recordings and replay](../../rom-debugging/references/recorded-playtesting.md)
