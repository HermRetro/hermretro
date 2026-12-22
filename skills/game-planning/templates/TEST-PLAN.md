# Test plan

Brief revision this plan follows: 1

Use short, observable checks for the approved design. Adapt these examples and share one recorded
route where possible. Keep a failed check intact. Only supersede it with approval in DECISIONS.
Put human feedback in the report's questions.

## Checks

| ID | Given | When | Then | Evidence kind | Status |
|---|---|---|---|---|---|
| C1 | Playing | Move, jump while moving, release | One jump, movement stops | PyBoy frames | not run |
| V1 | Busy scene | Player overlaps a pickup | Sprite, pickup feedback and count stay readable | PyBoy frames | not run |
| M1 | Gate needs three seeds | Approach with two, collect the third and return | Gate refuses two and opens at three | PyBoy frames | not run |
| R1 | Seed collected | Take damage, retry and revisit | Safe spawn, no duplicate seed | PyBoy frames | not run |

Include F1 for a requested complete game or finish test from power-on to the ending (or agreed traversal).
Use one uninterrupted recording without restores or memory changes. Keep existing open checks.

IDs ignore case. Use 1–4 letters, optional hyphen, 1–3 digits and an optional letter.
Status: not run / passed / failed / needs review / blocked / superseded (by Dn)

## Results log

Log the ROM hash, inputs, observed result and recording path per route. Note each check's action index,
two adjacent busy frames and what stayed visible. Bind passing checks together per recording and replay
after rebuilds. Preserve failures and repeat the same inputs after fixes. Report every open result on
this ROM, including gaps. Distinguish emulator observations from human or hardware checks.
