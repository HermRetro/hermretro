# Playtest for clarity and difficulty

Predict the intended outcome from the design. Play the intended route and the most likely shortcut
around the main challenge (Q1). If there is no shortcut, try the likeliest mistake and recovery.

Inspect the final ROM's title, busy play and ending at 160×144 where applicable. Check style, clipping
and player, pickup and hazard contrast. Inspect two consecutive busy frames from the recording or
split a longer hold before its last frame with identical buttons and `sample:true` on both parts. Log both
frame numbers and whether sprites flicker, disappear or obscure the HUD.

For counted gates, verify rejection one pickup short and entry both at the goal and with an extra
where reachable. [Reuse the approach](plan-replay.md#reuse-an-approach) before the last pickup.
Check the real count and unlock cue, e.g. `7 OPEN` instead of `7/6`.

Batch applicable checks into the same route. If the player can fully overlap a target, trigger it
there and check that the result stays visible. If the game has a restart button, tap a direction
for one frame as you press restart. Release both and check the spawn position and game state
against the design once play resumes.

| Question | Try | Useful evidence |
| --- | --- | --- |
| Can a new player tell what matters? | Wait at spawn, take the wrong path, return and try the main action. | Which exit, sign, animation or sound gives the next step away? |
| Are the controls responsive? | Tap, hold, release and reverse. Press on both sides of a landing or transition. | Count frames to the first response. Check that a held button does not skip dialogue or cause an extra action. |
| Is danger readable? | Stand near the first hazard for a cycle. Approach it late and from the least favourable angle. | Frames between the warning and contact, room to avoid it, and whether damage has a distinct cue. |
| Does the challenge build? | Compare the opening, first combination and finale on the same run. | What new decision did each require? Where did mistakes and retries occur? |
| Is failure fair? | Lose with a key or partial count, retry and finish. Try pausing during recovery. | No trapped spawn, double damage, stale input, lost required item, repeated reward or soft lock. |
| Does the finish feel complete? | Watch the transition settle. Continue, restart and return to the first screen. | Legible ending, a deliberate next action and correct reset of score, camera, lives and music. |

Use entry and exit frames from the winning run to compare each level's active time with its target.
Exclude menus, fades, idle time and retried sections. Investigate repeated misses. If play falls short
or a later level gets easier, check for a bypass or a decision the player can ignore. Keep earned
time savings. For unintended shortcuts, vary a pattern or route within scope and retest. Avoid
padding with waits, repeated rooms or inflated health.

In a shooter, hold fire without steering through the challenge (Q1), then steer and fire. Idling tests
inactivity. If dodging matters, reuse the start for one fixed rhythm (Q2). Estimate the frames to cross
the playfield. Hold fire and sweep back and forth at that interval without reacting to enemies.
From the centre, use half the interval for the first leg. Batch inputs through the challenge or until
defeat. Log the interval and outcome. If the sweep trivializes the finale, vary a late pattern within
scope and retest both the sweep and intended route.

In a platformer, bypass a gate or revisit a pickup after damage. Compare tap and held jumps with
the design. In a puzzle, try skipping a prerequisite and check recovery.

For each problem keep the starting state, held buttons, frame counts and before/after frames. Fix one
cause and rebuild. On the final ROM repeat the exact sequence and check the intended route. Preserve
the failure and log the new result. A different input tests a different case. With a plan, bind the
passing check and [replay it](plan-replay.md) alongside F1. Report any gaps honestly.

An automated route can establish timing and reachability. It cannot establish enjoyment. Ask a human
one concrete question when feedback is in scope, for example “Where did you first feel lost?”
In an unattended run, separate what you observed from what still needs a player.
