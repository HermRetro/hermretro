# Tuning a game

Respect the requested difficulty. Relaxed gives generous timing, health and checkpoints.
Normal introduces a move safely, varies it and combines familiar challenges. Challenging layers
patterns with tighter windows. Expert requires precision with readable cues and feasible routes.
Let the player judge balance and retune only on request. Keep collecting extras after a gate
unlocks and show both the unlock cue and actual count.

Use the relevant section for initial design, a defect or requested tuning. Change one number at a time,
compare the same route on the new ROM and keep the version that makes the player's choice clearer.

## Controls and feedback

Try a tap, a hold, a reversal and two quick presses at an edge. A press should start one action. Holds
repeat only where intended. Compare the input frame with the first visible response. If the action waits
for an animation, move the response before the flourish. Distinguish a missed input from a cooldown.

For a missed jump input, test just before landing and just after leaving a ledge. If the design allows,
buffer an early press or allow a short late jump. Start with a few frames and measure. Consume the press
once. Verify no extra jump, wall bypass or carry-over through death, pause, dialogue or a room transition.
Where engine controls are fixed, adjust the approach, platform edge or landing room.

## Level progression

Give a new mechanic a safe introduction, then require a decision, then combine it with a known challenge.
For a moving hazard, first let the player watch a cycle from safety. Next ask them to cross. Later offer a
riskier route to a pickup. Preserve a readable exit and a way back for any mandatory item. Check the
[actual routes](solvability.md) including a missed pickup, a late jump and a return to an earlier room.

## Enemies and fairness

Give each threat a visible warning, active interval and recovery. Measure the window from first visible cue
to contact against time to react and move clear. Test from the least favourable reachable position and
after a camera scroll. Keep a safe lane during overlapping waves and after taking damage. Avoid hits during
an entrance or on the first frame of a respawn. Verify the player can tell a hit from an invulnerable flash.

## Sound and finishing touches

Use distinct short cues for pickup, denial, damage and success. Trigger on state changes, never every frame
of contact. Give damage or victory priority over a routine pickup. Test a sustained overlap, mute the sound
and verify the visuals still explain it. Claim audio quality only if actually heard.

When testing an ending, let it settle and try restart. Test loss and retry. Check counters,
music, held input, checkpoints and the camera. Make the next action obvious without extra explanation.
Keep a note of where a player hesitated, the adjustment and the result on replay. A clean automated replay
shows a route works. Reserve claims about enjoyment for human feedback.
