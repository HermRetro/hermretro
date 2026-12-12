# Test plan

Brief revision this plan follows: 1

Separate observable expectations from results. Never rewrite a failing check
to pass. Fix the game or record approval in DECISIONS and keep the check
listed as superseded.

Evidence kinds are not interchangeable: static analysis, PyBoy frames,
browser preview (user-observed), live stream to the device (host emulation),
physical capture, flashed cartridge (human-observed).

## Checks

Adapt T1 and Q1. Test the genre's likeliest shortcut in Q1. In a shooter,
hold fire without steering through the challenge. Idling tests something else.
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

Before building levels, write how to reach each Given state. Keep routes
here. Changing a check's wording makes its binding stale.

| Check | Route to its Given state |
|---|---|
| T1 | Example: take the seeds in the first two rooms, leave the one on the ledge, walk east to the gate |
| Q1 | Pick up the first seed in the starting room |

## Difficulty

From the F1 run on the final ROM: time to finish, deaths or retries and where,
and what was tuned (speeds, timings, counts) and why.

-

## Results log

Append each run. Keep failures. In Observed, include a final ROM frame
number and a specific visual finding from play, e.g. “f702, the falling
robot clears the counter.” Reuse a recorded check.

| Date | Check | ROM SHA-256 / size | Inputs (held-button sets, frame counts) or user action | Observed | Result | Evidence path |
|---|---|---|---|---|---|---|
| | | | | | | |
