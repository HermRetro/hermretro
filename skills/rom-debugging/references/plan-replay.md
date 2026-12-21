# Replay a test plan

For a game with `docs/game/TEST-PLAN.md`, `chromatic_playtest` makes the plan
executable: each check is bound to the recorded attempt that passed it, and
one call replays every bound check on the game's ROM as it is now.

Use frames for visual checks. Substitute the actual
recording span values, including the numeric action index.

Bind checks from a recording made from a fresh boot (`chromatic_emulator_run`
with `restart:true` and `recording:{}`). Note the `recordingSpan.sessionId`,
`branchId` and `toActionIndex` of the step where each check passes (each boot
starts another recording, and a checkpoint restore another branch), then bind
the checks each recording passed in one call for that recording, with
`bindings`, each item with its own fields. One check alone can take
`check` and its fields at the top level instead; a call never mixes the two:

```text
chromatic_playtest {"action":"bind","recording":"<recordingSpan.sessionId>","bindings":[{"check":"T3","branchId":"branch-0001","toActionIndex":31},{"check":"T4","branchId":"branch-0002","toActionIndex":57,"expect":{"frames":"match"}}]}
chromatic_playtest {"action":"bind","check":"T5","recording":"<recordingSpan.sessionId>","branchId":"<recordingSpan.branchId>","toActionIndex":31}
```

- `recording` is a `recordingPath` or session id inside the project; it may
  still be recording. A session id finds a recording in `artifacts/playtests/`,
  where `recording:{}` keeps it; for one kept elsewhere, give that attempt's
  own path: the `recording.recordingPath` of the run or replay that made it,
  or its `archivePath` once archived. One recording can bind several checks,
  each at its own `toActionIndex` (the `recordingSpan.toActionIndex` of the step where that
  check passed; required while the recording is still being made, else all
  of its actions). A call with `bindings` binds all of them or, when any item
  has a problem, none: each item's problem names its check.
- F1 binds only the whole agreed run from power-on, stopped with
  `chromatic_emulator_recording {"action":"stop","outcome":"passed"}` once the
  agreed goal is visible, with no checkpoint restores and no `toActionIndex`.
- `expect` says what the replay must end in. Without it, every compared frame
  must match the recording (`frames:"match"`).
- Binding a check again replaces its binding and its result;
  `{"action":"unbind","check":"T3"}` removes both. When a check's words change
  in the plan, its binding is `stale` and is not replayed: play the check again
  and bind the new recording. The answer lists the open checks still `stale`
  or `unbound`.

For playback, end a step just after each cue. Bind each one separately, e.g.
`"expect":{"audio":{"frames":20,"minFrames":3,"channel":"pulse1"}}`.
This requires changing stereo PCM on at least three of the final 20 frames while pulse 1 is active.
Choose 1–120 frames. The minimum defaults to one. Omit channel for any mixed signal.
Channel activity can coincide with another sound. Listen to judge the instrument and quality.
Set `"frames":"match"` alongside audio to require matching pictures too.

Bind observed checks as you play, before rebuilding. `chromatic_playtest {"action":"status"}`
lists gaps and recent recorded positions on the current ROM without playing.
`recordedSteps` gives [frame, toActionIndex] pairs for each step in order. Review before binding.
A completed input sequence alone does not prove the outcome.
`staleResults` need replay, `stale` bindings need a new recording. Fix failed checks and inspect errors.
Use `chromatic_rom_build {"replayChecks":true}` for full replay on rebuild. Check the nested playtest result.
For a focused retry select checks. Request `detail:true` for full evidence on clean passes.
Replay all checks on the final ROM.

```text
chromatic_playtest {}
chromatic_playtest {"checks":["T3","T4"]}
```

Each check answers `passed`; `sampled` (its frames matched, but the recording
kept only some of them to compare: record it again from a fresh boot and bind
it); `failed` (the replay showed something else: its `divergence` frame, the
`observed` scene and variables, the `problems`); or `error` (it could not be
judged: a refused replay, a recording folder that now holds another attempt, a
ROM in ROM debug mode). `evidence` holds the saved `expected`, `actual` and
`end` images. A failure you caused on purpose (new art, a moved door) is not a
regression: play that check again with `recording:{}` and bind the new
recording. Each check is one replay that judges itself in the same call, so
nothing comes between; each replay ends the emulator session, and the last one
stays open where it ended. When the run ended an attempt that was still being
recorded, `endedSession` names it (it is kept, stopped). A check whose
recording is no longer in the game is not replayed and keeps its result; the
answer names it in `unrecorded`: play it again and bind the new recording.
Nothing is kept when a build finished during the run or a call was refused:
run it again.

F1's replay is recorded (in `artifacts/playtest-runs/`, which keeps the newest
four within the folder's budget, never a kept one) and stopped in the same
call with its result as the outcome. When it passed or failed, `finishRun`
names it: give it to `chromatic_build_report` as `finishRun` with F1's result.
The report is held to the results on its ROM: a check that failed cannot be
reported `passed`, and one replayed cannot be reported `not run`. A check that
answered `error` is reported `passed` only with that check's `evidence`: the
recording of this ROM that shows it passing, which you played yourself.

`chromatic_present_game` and `chromatic_build_report` wait for this: each is
refused (`BUILD_FIRST` while the ROM is not the last build of the current
sources, `PLAYTEST_FIRST` while a bound check or F1 has not passed on it) with
the checks and what to do. Bind F1 when the plan lists it; `sampled`
counts as passed, and so does an `error` check the report verifies with
evidence, and an unbound F1 the report shows with a `finishRun` that ended
passed. `chromatic_present_game` counts what an accepted report verified that
way on the same ROM: for such a check, report first, then present. A build
counts only when hermretro recorded what it was built from: rebuild after a
file changed while it ran. After each `chromatic_rom_build` that left results
on an earlier ROM, its `testPlan` names them (`staleResults`, and `notRun` for
bound checks never replayed): run `chromatic_playtest {}` next. An unbound F1 appears as `finishUnbound` in the build summary.
For other `unbound` checks, play them recorded, note each
one's `recordingSpan.sessionId`, `branchId` and `toActionIndex` where it
passes, and bind each recording's checks in one call, so the next rebuild
replays them.

Use `unfinished` with `chromatic_present_game` only for early previews allowed by the current mode. Give the reason in a few words. The player may show
an older playable copy.

If a failure you cannot fix or a turn that built nothing blocks delivery,
explain why in the report summary. If the gate refuses the report, use
`unfinished` only on `chromatic_build_report`. A blocker alone never authorizes
presentation. The Build card lists what remains unverified.

Unbinding a check that failed on
this ROM does not make it pass: its result goes with the binding, and the
report still gives its true result.

Bound recordings stay in `artifacts/playtests/`: never archive or delete one,
and record check runs with a smaller budget
(`recording:{"maxBytes":16777216}`, 16 MiB) so the folder's 1 GiB of reserved budgets
holds them all (see [recording limits](recorded-playtesting.md#limits-archives-and-sharing)).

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
