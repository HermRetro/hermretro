# Game brief

For manually maintained games only. The backend maintains this file during active first builds.

## Identity and approval
- Working title:
- Brief revision: 1
- Status: proposed / approved / superseded
- Approved by / date:
- Project kind and file (`.gbsproj` or `gbdk.json`):
- Current milestone: first build

## Concept
- One-sentence pitch:
- Categories (1 to 3 from `chromatic_game_info`'s genres; named by the user: yes / no):
- Intended player / session length:
- What makes the first build satisfying:

## Controls
- Color intent (GB Studio mono / mixed / color, or C project display and palette settings)
- D-pad:
- A / B:
- Start / Select:
- Text/readability/accessibility needs:

## Requirements
Use stable IDs (R1, R2…) for up to 32 distinct promises. Keep existing IDs.

## Core loop
- Loop (verb → reward → next goal):
- Win / exit condition:
- Failure or softlock risks:

## World and rooms
| Scene | Purpose | Entry/exit | Depends on | Softlock risks |
|---|---|---|---|---|
| | | | | |

## Characters
| Character | Role | Interactions / dialogue | Sprite size / states |
|---|---|---|---|
| | | | |

## Art direction and palette intent
- References (and their ownership/licence):
- Sprite sizes and required animation states:
- Palette and contrast rules:
- Tile reuse strategy:
- Font / avatar / dialogue expectations:

## Audio intent
- Music / sound effects planned:
- How audio will be accepted (human listening on the target):

## Scope
- In scope for the first build:
- Later milestones:
- **Explicitly out of scope:**

## Solvability
Check required paths with the solvability checklist. Record tight jumps, overlapping hazards,
gates, timers and recovery points. Group identical placements with the same constraints.
Confirm representative cases and suspected blockers on the ROM.

| Location | Required move or item | Available space, time or count | Safe landing, return or retry |
|---|---|---|---|
| | | | |

- Difficulty intent (Relaxed / Normal by default / Challenging / Expert) and what changes:
- Tuning values (speeds, timings, counts, the player's jump height and length):

## Hardware budget assumptions
Assumptions until confirmed by graphics analysis, a real build and emulator runs.
- Tiles / sprites per scene:
- Palettes:
- Scene count / ROM size expectation:
- Save behaviour requested (tested only if the game advertises it):
- Unknown cartridge facts (leave unknown; do not guess from a brand name):

## Milestones
| Milestone | Included | Excluded | Exit checks (TEST-PLAN IDs) |
|---|---|---|---|
| First build | | | |
| Vertical slice | | | |
| Content complete | | | |
| Release candidate | | | |

## Open questions
-
