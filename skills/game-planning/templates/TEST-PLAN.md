# Test plan

Brief revision this plan follows: 1

New first builds require this Markdown table in `docs/game/TEST-PLAN.md`. Replace the examples.
Keep existing IDs and prefer T1, T2… for new checks. Cover every approved requirement.
Only `ID`, `Requirement` (R1 or comma-separated IDs) and `Then` (observable outcome) are required.

## Checks

| ID | Requirement | Given | When | Then | Evidence | Status |
|---|---|---|---|---|---|---|
| T1 | R1 | Playing | Move and release | Movement stops | Position and frames | not run |
| T2 | R2, R5 | Busy scene | Overlap a pickup | Digits stay legible and player outline remains visible | Adjacent frames | not run |
| T3 | R3 | Three seeds | Enter gate | Cellar opens | Gate state and frames | not run |
| T4 | R4 | Seed planted | Lose and retry | Player respawns safely with zero planted seeds | Counter and frames | not run |
| T5 | R3 | Two seeds | Enter gate | Player stays in garden | Scene and count | not run |

Add F1 only for requested uninterrupted proof from power-on to the ending or agreed traversal.
Keep an existing open F1. Preserve failures and supersede obsolete checks only after approval.

## Results log

During active first builds the backend maintains `TEST-RESULTS.md`. Elsewhere log ROM hash,
recording, action index, inputs, observations and gaps here. Replay after fixes. Keep human
feedback on feel, difficulty and sound separate from observed state and visual evidence.
