# Test plan

Brief revision this plan follows: 1

Write `docs/game/TEST-PLAN.md` using the approved requirements. Replace the examples with
playable checks. Keep existing IDs, including older formats. Give new tests T1, T2… and put
requirement IDs in the second column. Cover every requirement. Share a route until actions diverge.

## Checks

| ID | Requirement | Given | When | Then | Evidence | Status |
|---|---|---|---|---|---|---|
| T1 | R1 | Playing | Move and release | Movement stops | Position and frames | not run |
| T2 | R2 | Busy scene | Overlap a pickup | Count and sprite stay readable | Adjacent frames | not run |
| T3 | R3 | Gate needs three seeds | Approach with two, return with three | Gate refuses two and opens at three | Gate state and frames | not run |
| T4 | R4 | Seed planted | Lose and retry | Safe spawn and planting count resets | Counter and frames | not run |

Add F1 only for requested uninterrupted proof from power-on to the ending or agreed traversal.
Keep an existing open F1. Preserve failures and supersede obsolete checks only after approval.

## Results log

During active first builds the backend maintains `TEST-RESULTS.md`. Elsewhere log ROM hash,
recording, action index, inputs, observations and gaps here. Replay after fixes. Keep human
feedback on feel, difficulty and sound separate from observed state and visual evidence.
