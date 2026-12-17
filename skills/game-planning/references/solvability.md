# Solvability checklist

Check each required route against the design. On the ROM sample each distinct mechanic and test
risky placements, especially overlaps and resets. Separate estimates from observed results.

- **Every goal is reachable.** Each required item, switch and exit can be
  reached from the start; a gate never needs more items than the game holds.
- **A counted gate has a row of its own.** It says how a player who arrives
  with too few gets the rest (a way back to them, or a restart that puts them
  back), so no count can lock the game for good, and how a test arrives with
  too few without dying on the way. Never change the count to suit a test.
- **Check combined hazards.** Group repeated placements with the same constraints.
  For each distinct jump over a hazard, crate or ledge, check the run-up,
  take-off and nearest and farthest landing with early release and held jump.
  Leave room to land and move on. If two hazards require one jump, check
  that jump clears both.
- **Hazard lanes leave a way through.** Compare the safe window with the
  time needed to cross, collect an item or escape. Check risky overlaps on
  the ROM. In GB Studio keep moving hazards at least two tiles from the exit
  trigger so a scene switch cannot cut a hit short.
- **Jumps fit the player's jump.** In a platformer, check every gap, ledge
  and hazard the player must jump against the jump's height and length.
  For C, calculate the arc from the actual movement code and measure it in the emulator.
  GB Studio's defaults (a held jump rises 66 px and carries about 80 px at
  walking speed) are in the game-development skill's
  [platformer scenes](../../game-development/references/platformer.md); if the
  project changes the jump's engine fields, measure it once on a build and
  include the measurements in the test plan. Leave a human margin: a required jump
  should not need the longest jump at full speed. A landing higher than the
  take-off shortens the jump, since the player lands on it on the way down: a
  ledge near the top of the jump is reached only from close in. A landing
  lower than the take-off lengthens it: mark where a jump and a walk off each
  platform come down, and keep hazards out of that spot. Judge a jump by the
  run-up the level gives it: full walking speed takes about 4 tiles, and a
  held jump from a standstill carries about 46 px, not 80.
- **Respawn is safe.** Start and respawn points sit outside every lane and
  hazard, and a respawn mid-move lands on a whole cell. The first hazard
  after a start or respawn point leaves the run-up its jump needs.
- **No dead ends.** No item is used up where another goal still needs it, no
  door locks behind the player without a way back, and a timer is longer than
  the shortest route with room to spare.
- **Failure returns to a winnable state.** Losing restores the counts, items and
  positions the run needs to continue or restart.
- **Difficulty is intentional.** Respect approved speeds, timings and counts.
  Investigate repeated deaths for a broken rule or impossible move. Leave a
  working challenge alone unless the player asks for tuning.

## Hardware budget pointers

Write budgets as assumptions with a source. Useful references:
[hardware and imports](../../pixel-art/references/hardware-and-imports.md)
(palettes, sprites, tiles), [cartridge and hardware limits](../../rom-debugging/references/hardware-and-cartridge.md),
and the [operating contract](../../game-development/references/operating-contract.md) for the kinds of
evidence each tool establishes. Do not copy a presumed cartridge capacity or
mapper from a brand name; leave unknowns unknown.
