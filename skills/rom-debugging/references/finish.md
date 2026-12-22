# Completion proof

For a requested finish, use check F1. If there is a test plan, include F1 there. Otherwise
report F1 directly without creating planning documents. Reuse successful input sequences
from exploration. Record one continuous run on the final native ROM with `chromatic_emulator_run`,
`restart:true` and `recording:{}`. No restores, memory changes or shortcuts. Reach the settled ending
or the agreed endless traversal. Stop with `chromatic_emulator_recording` and the true outcome.
With a plan, bind a passing F1 without an action limit and replay. After a rebuild, replay the
inputs from power-on and verify the ending again. Check the full route even if separate sections passed.

For F1 passed or failed, supply the stopped recording's `recordingPath` as `finishRun` (or the
retrieved `archivePath`). Use `not run` with no recording if skipped. If blocked, name the last verified
location and use `unfinished` on the preview and report.
Never use a web recording as native evidence.
