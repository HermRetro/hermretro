# Check the game in play

When sprites disappear in busy scenes, sample the crowded frame with
`chromatic_emulator_inspect {"view":"oam","includeScanlineSummary":true,"limit":1}`.
Count hardware sprites, including pieces of the same actor. Inspect the actual frame before changing art or pacing.

Use the latest ROM. Predict what should happen from the approved design. Combine checks on a short
representative route. Branch at a decision or use a checkpoint to reach a later state. Stop once the
relevant behavior is clear. Record the parts needed for replay.

## Look at the game

Inspect actual 160×144 frames from the title, busy gameplay and a transition, plus changed art and any
ending tested. Compare against the approved style. Look for placeholders, repetitive empty areas,
poor contrast, seams, clipping and unclear goals. Check that animation reads in motion and actions,
pickups, damage and success have visible feedback even with sound off.

Inspect two adjacent busy frames. Split a hold with identical buttons and sample both parts on one
contact sheet. Note both frame numbers and whether the player, hazards or HUD disappear, flicker or
overlap. Trigger an interaction while overlapping its target where possible. Fix concrete visual defects
and inspect the same scene again.

## Exercise the controls and rules

- Test every advertised action, including pause and menus. Tap, hold, release, reverse and combine
  inputs. Check for missed presses, unintended repeats and held input leaking across transitions.
- Exercise the main mechanic and a failure case. Check collisions, damage, counters, triggers, scores,
  enemy behavior and feedback. Try shooting while moving, a short and long jump or a missing puzzle item.
- Check a real progression boundary. For a counted gate, try one short, exact and reachable surplus
  using a shared approach. Confirm the unlock cue and actual total. Verify win and loss logic where
  practical. Identify any ending or area left unplayed.
- Lose progress, retry or reload a save as applicable. Check spawn, camera, lives, timers, music and
  items. Tap a direction on restart for one frame, release and look for drift or stale state. Revisit
  pickups after damage. Look for duplicated rewards, freezes and softlocks.

## Separate defects from difficulty

Check that required jumps, resources, routes and reaction windows are possible, and that checkpoints
allow recovery. Investigate repeated deaths or effortless progress against the intended rules.
Fix an unreachable ledge, unreadable hazard, unintended damage loop or invulnerable boss. A precise
jump, short level, easy win or lost fight alone is no defect. Keep the intended challenge. Leave
judgments about fun and balance to the player. Skip automatic difficulty sweeps and timing quotas.

For a defect, keep the ROM hash, starting state, inputs and frame numbers. Fix the cause, rebuild,
repeat the exact failing sequence and check a nearby case. Reinspect before and after frames.
Record what changed, what still fails and what needs a human. Never infer sound quality from images.
