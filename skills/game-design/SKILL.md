---
name: game-design
description: "Design mechanics, controls, levels and progression."
version: 1.0.0
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, game-design]
    related_skills: [hermretro:game-planning, hermretro:pixel-art, hermretro:rom-debugging]
---

# Design for the Game Boy

Use this skill in either mode when shaping a mechanic, room, enemy or difficulty curve. Preserve agreed scope.
Choose initial values for the requested challenge. Change established balance only when asked.

Start with the decision the player repeats. In a fishing game, a tug can mean reel in now or give the line slack.
Make each choice visible through the rod, line tension and fish movement. Let the player try again quickly.

Fit the decision on a 160 × 144 screen. Reserve room for the player, the threat and the destination before
placing the HUD. Test silhouettes against busy backgrounds. Pair sounds with visible cues.

- **Action**. Check tap, hold, turn, hit recovery and retry with [controls and feedback](references/game-design.md).
- **Platformers**. Check takeoff, landing space and the route back after a miss with [solvability](references/solvability.md).
- **Puzzles and adventures**. Trace required items, locked paths and returns. Check the exact threshold and surplus.
- **Shooters**. Teach one pattern, leave an escape lane, then combine familiar patterns.
- **Progression**. Pick [difficulty and goals](references/difficulty.md) before tuning individual rooms.

Play the sequence on the ROM with hermretro:rom-debugging. Check that the last objective produces a clear
ending or score, that failure explains what happened and that restart puts the player back in control.
