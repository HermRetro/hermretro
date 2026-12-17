# Completion proof

When completion proof is requested, add F1 to the test plan (create one if needed). Respect an existing
open F1. Record one continuous run on the current native ROM with `chromatic_emulator_run`,
`restart:true` and `recording:{}`. No restores, memory changes or shortcuts. Reach the settled ending
or the agreed endless traversal. Stop with `chromatic_emulator_recording` and the true outcome.
Bind a passing F1 without an action limit and replay. A new ROM needs fresh proof.

For F1 passed or failed, supply the stopped recording's `recordingPath` as `finishRun` (or the
retrieved `archivePath`). Use `not run` with no recording if skipped. Report blockers honestly.
Never use a web recording as native evidence.
