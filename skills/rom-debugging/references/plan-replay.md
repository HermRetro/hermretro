# Replay a test plan

## Record and bind

Read `docs/game/TEST-PLAN.md`. Boot the current native ROM with `chromatic_emulator_run`,
`restart:true` and `recording:{"maxBytes":16777216}`. Follow the [quality checks](quality.md).
Recreate each starting state, perform the action and verify the outcome before binding.
Save that step's `recordingSpan.sessionId`, `branchId` and `toActionIndex`.
Bind checks along one route at their own `toActionIndex`. Branch only when inputs diverge.
Substitute actual span values below.

- **C state**. Use `expect.symbols` for a named, readable byte in the current build (0–255).
  Confirm its name and value with `chromatic_emulator_inspect`. For example, retry clears the counter.

```text
chromatic_playtest {"action":"bind","check":"T4","recording":"<recordingSpan.sessionId>","branchId":"branch-0001","toActionIndex":31,"expect":{"symbols":{"seeds_planted":0},"frames":"match"}}
```

- **GB Studio state**. Use `expect.scene` or `expect.variables` where applicable. These read
  the scene name and variable values at the end of the inputs.

```text
chromatic_playtest {"action":"bind","recording":"<recordingSpan.sessionId>","bindings":[{"check":"T1","branchId":"branch-0001","toActionIndex":12,"expect":{"variables":{"Moving":0},"frames":"match"}},{"check":"T2","branchId":"branch-0001","toActionIndex":31,"expect":{"frames":"match"}},{"check":"T5","branchId":"branch-0001","toActionIndex":42,"expect":{"scene":"Garden","variables":{"Seeds":2},"frames":"match"}},{"check":"T3","branchId":"branch-0001","toActionIndex":57,"expect":{"scene":"Cellar","variables":{"Seeds":3},"frames":"match"}}]}
```

- **Visual evidence**. Inspect adjacent busy frames for overlap, contrast or flicker. Require
  `"frames":"match"` for visible outcomes even alongside state. Matching reproduces the reference
  images. Only inspection establishes that they look right.
- **Human evidence**. Ask about feel, balance or audio quality in report questions. Keep those
  judgments separate from passing ROM checks. Never claim a listening or device test from frames.

## Verify

After a worker restart, rebuild before replaying C symbols. After every rebuild run `chromatic_playtest {}`. Fix failures and repeat the inputs. Inspect
divergence before replacing a recording. Rebind changed checks and missing recordings. Keep
bound recordings in `artifacts/playtests/`. A sampled match covers only the retained frames.
Record again for full comparison. Save observations and gaps, including earlier failures.

These examples illustrate both engines. Use only your selected engine.
At `verify` submit one coverage row per approved requirement with passing checks on this ROM.
Use the plan's mappings. Assert state wherever possible. For each requirement without a state
check, give a `visualReason` naming the observation and why state cannot prove it. When sharing
frames, identify a distinct observation for each requirement.

```json
[
  {"requirement":"R1","checks":["T1"]},
  {"requirement":"R2","checks":["T2"],"visualReason":"Adjacent frames show readable digits over the pickup. No game variable measures contrast."},
  {"requirement":"R3","checks":["T5","T3"]},
  {"requirement":"R4","checks":["T4"]},
  {"requirement":"R5","checks":["T2"],"visualReason":"The player outline stays visible through the overlap. Coordinates cannot show sprite dropout."}
]
```

For [F1](../SKILL.md#finishable) bind the whole stopped passing run without an action limit.
Use the replay's `finishRun` in the report. For frame-only errors needing evidence or an unbound F1
follow the [delivery order](../../game-development/references/tools/handing-over.md).
See [recording limits](recorded-playtesting.md#limits-archives-and-sharing) for storage and archives.

## Reuse an approach

End a step before paths differ. Save the boot's recording path and that step's
`recordingSpan.branchId` and `toActionIndex` (action index, not frame). Finish and stop the
original run. Replay to that decision on the same ROM, substituting the saved values.

```text
chromatic_emulator_replay {"romPath":"<ROM>","recordingPath":"<source>","branchId":"branch-0001","toActionIndex":42,"includeImages":false}
```

Check `replay.status` is `matched` and `replay.replayedActions` reached the index. Investigate
divergence before continuing. Buttons remain held. Batch the alternative, e.g. release and jump.

```text
chromatic_emulator_step {"inputs":[{"buttons":[],"frames":1},{"buttons":["right","a"],"frames":24,"sample":true},{"buttons":["right"],"frames":32}],"imageLayout":"contact-sheet","scale":1}
```

Verify the outcome. Stop and bind passing checks to the new recording and its own span.
Keep a requested F1 separate and uninterrupted.
