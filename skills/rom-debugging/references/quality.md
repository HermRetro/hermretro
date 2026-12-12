# Playtest for clarity and difficulty

Predict the intended outcome from the design. Play the intended route and the most likely shortcut
around the main challenge (Q1). If there is no shortcut, try the likeliest mistake and recovery.

Inspect the final ROM's title, busy play and ending at 160×144 where applicable. Compare with the
agreed style. Check text and counters for clipping, player, pickups and hazards against scenery, and adjacent
frames for flicker or disappearing sprites. Log a frame number and what you saw. Reuse recorded play.

Batch applicable checks into the same route. If the player can fully overlap a target, trigger it
there and check that the result stays visible. If the game has a restart button, tap a direction
for one frame as you press restart. Release both and check the spawn position and game state
against the design once play resumes.

| Question | Try | Useful evidence |
| --- | --- | --- |
| Can a new player tell what matters? | Wait at spawn, take the wrong path, return and try the main action. | Which exit, sign, animation or sound gives the next step away? |
| Are the controls responsive? | Tap, hold, release and reverse. Press on both sides of a landing or transition. | Count frames to the first response. Check that a held button does not skip dialogue or cause an extra action. |
| Is danger readable? | Stand near the first hazard for a cycle. Approach it late and from the least favourable angle. | Frames between the warning and contact, room to avoid it, and whether damage has a distinct cue. |
| Does the difficulty build? | Play the first teaching encounter, the first combination and the last challenge. | Where a mistake starts, how many retries and whether the player can learn from the miss. |
| Is failure fair? | Lose with a key or partial count, retry and finish. Try pausing during recovery. | No trapped spawn, double damage, stale input, lost required item, repeated reward or soft lock. |
| Does the finish feel complete? | Watch the transition settle. Continue, restart and return to the first screen. | Legible ending, a deliberate next action and correct reset of score, camera, lives and music. |

In a shooter, hold fire without steering through the challenge, then steer and fire. Idling tests
inactivity. In a platformer, bypass a gate or revisit a pickup after damage. Compare tap and held jumps
with the design. In a puzzle, try skipping a prerequisite and check recovery.

For each problem keep the starting state, held buttons, frame counts and before/after frames. Fix one
cause and rebuild. On the final ROM repeat the exact sequence and check the intended route. Preserve
the failure and log the new result. A different input tests a different case. With a plan, bind the
passing check and [replay it](plan-replay.md) alongside F1. Report any gaps honestly.

An automated route can establish timing and reachability. It cannot establish enjoyment. Ask a human
one concrete question when feedback is in scope, for example “Where did you first feel lost?”
In an unattended run, separate what you observed from what still needs a player.
