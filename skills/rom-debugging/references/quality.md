# Playtest for clarity and difficulty

Choose a risk in the main mechanic or the behaviour being changed. Predict what should happen from the
agreed design, then play both the intended route and a plausible mistake or shortcut in the emulator.

Inspect actual 160×144 frames of the title, busy gameplay and ending as applicable. Compare them with
the agreed style. Check text and counters for clipping, distinguish the player, hazards and pickups
against the scenery, and step through motion for flicker or disappearing sprites. Keep a frame or
frame number and a specific observation.

| Question | Try | Useful evidence |
| --- | --- | --- |
| Can a new player tell what matters? | Wait at spawn, take the wrong path, return and try the main action. | Which exit, sign, animation or sound gives the next step away? |
| Are the controls responsive? | Tap, hold, release and reverse. Press on both sides of a landing or transition. | Count frames to the first response. Check that a held button does not skip dialogue or cause an extra action. |
| Is danger readable? | Stand near the first hazard for a cycle. Approach it late and from the least favourable angle. | Frames between the warning and contact, room to avoid it, and whether damage has a distinct cue. |
| Does the difficulty build? | Play the first teaching encounter, the first combination and the last challenge. | Where a mistake starts, how many retries and whether the player can learn from the miss. |
| Is failure fair? | Lose with a key or partial count, retry and finish. Try pausing during recovery. | No trapped spawn, double damage, stale input, lost required item, repeated reward or soft lock. |
| Does the finish feel complete? | Watch the transition settle. Continue, restart and return to the first screen. | Legible ending, a deliberate next action and correct reset of score, camera, lives and music. |

Match the test to the design. Compare a tap with a held jump against the intended fixed or variable
height. In a shooter, hold fire without steering, then try steering and firing. For a puzzle,
try the last irreversible move in the wrong order and check recovery.

For each problem keep the starting state, held buttons, frame counts and before/after frames. Fix one
cause and rebuild. On the final ROM repeat the exact sequence and check the intended route. Preserve
the failure and log the new result. A different input tests a different case. With a plan, bind the
passing check and [replay it](plan-replay.md) alongside F1. Report any gaps honestly.

An automated route can establish timing and reachability. It cannot establish enjoyment. Ask a human
one concrete question when feedback is in scope, for example “Where did you first feel lost?”
In an unattended run, separate what you observed from what still needs a player.
