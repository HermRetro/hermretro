# Test plan

Brief revision this plan follows: 1

Separate observable expectations from results. Never rewrite a failing check
to pass. Fix the game or record approval in DECISIONS and keep the check
listed as superseded.

Evidence kinds are not interchangeable: static analysis, PyBoy frames,
browser preview (user-observed), live stream to the device (host emulation),
physical capture, flashed cartridge (human-observed).

## Checks

Adapt T1 and Q1. Test the genre's likeliest shortcut in Q1. In a shooter, fire
without steering for Q1. If dodging matters, add Q2 for a fixed back-and-forth
sweep. For both, hold for autofire or repeat single presses and releases at
a fixed rate. Predict how far each gets.
Log expected and actual results. Bind the passing recording. After fixes or
tuning, repeat the same inputs and verify the intended route on the final ROM.

| ID | Given | When | Then | Evidence kind | Status |
|---|---|---|---|---|---|
| T1 | Example: 2 of 3 seeds collected | the player walks into the gate | the locked dialogue appears and the gate stays closed | PyBoy frames | not run |
| Q1 | the first seed collected | leave, return and walk over the same spot | the counter stays at 1 of 3 | PyBoy frames | not run |
| F1 | power-on of the exact ROM the user gets | the game is played to its ending in one run, with no checkpoint restores, state loads or memory writes | the ending shows | PyBoy frames (one recording from a fresh boot, named as the report's finishRun) | not run |

Status: not run / passed / failed / needs review / blocked / superseded (by Dn)

Use 1–4 letters, optional hyphen, 1–3 digits and an optional letter
(T1, AUD2, GATE-1, T3b). IDs ignore case. Use one row per check or a
line like `T1: Given ..., when ..., then ...`. Other IDs are ignored.

Report every open check on this ROM. Unplayed checks are `not run` even
if they passed before. Bind all checks passed by one recording together
(`chromatic_playtest`, action `bind`, with `bindings`). Replay them after
each rebuild with `chromatic_playtest {}`.

## Routes

Before building levels, plan each route. Mark the last shared step before
inputs differ. Keep its recording path, branch and action index here.
Changing a check's wording makes its binding stale.

| Check | Route to its Given state |
|---|---|
| T1 | Example: take the seeds in the first two rooms, leave the one on the ledge, walk east to the gate |
| Q1 | Pick up the first seed in the starting room |

## Difficulty

Budget active time per level or wave before layout. From the final F1 run,
log total time and one line per stage comparing active time to target.
Exclude retries. Note deaths, repeated sections, what the finale added and
why you tuned it.

- Wave 3 (example) · f1800–2699 · ~12s active / 20s planned · 3s retry · left edge always safe

## Results log

Append each run. Keep failures. Reuse a final ROM check for a visual observation
on consecutive frames, e.g. “f702–703, the robot clears the counter on both.”
For counted gates, log the display and outcome around the unlock threshold.

| Date | Check | ROM SHA-256 / size | Inputs (held-button sets, frame counts) or user action | Observed | Result | Evidence path |
|---|---|---|---|---|---|---|
| | | | | | | |
