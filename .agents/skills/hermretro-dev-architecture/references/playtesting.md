# Playtests and recordings

[Shared contract and reference index](contract.md)

In HermRetro studio chats only, the broker marks selected builds and steps with playtest metadata.
A successful C build reads optional project-root `play-routes.json` as up to four named step routes.
The engine boots the exact cartridge in an isolated temporary workspace with fresh RAM per route.
V2 can keep a private Python worker warm across builds for up to 90 idle seconds. Each route creates
a fresh emulator. The worker reads the ROM into memory. The temporary cartridge is removed after
the checks and the server releases the workspace on idle or shutdown.
`routeChecks.results` reports the name, status and endpoint or error. File errors stay separate from compilation.
`emulator_step {savedRoute}` reads the same definition and plays from the live frame. These routes
never bind or grade the test plan. See the C guide's [saved routes](../../../../skills/c-game-development/references/playing-and-faults.md#saved-routes).

V2 also accepts a [route object](../../../../skills/engine-v2/references/play.md) with `steps`, up to eight
`inspect` names and up to two zero-based `screens` indices. V2 pools the four routes' 14,400 frames
across the file. Each named route has up to eight steps of 64 inputs and 3,600 frames each.
Ordinary inline routes keep a single 64-input and 3,600-frame limit. Live play checks all step
budgets and selectors before sending any input. On a build the worker returns numbered PNG
blocks for the selected endpoints, normally the last one, and for a miss. Each route starts from a fresh
boot. The live saved route uses its steps from the current frame. Build checks do not replace recorded play.
Type records beside the ROM identify signed and unsigned bytes, words, array dimensions and struct fields.
The worker checks the running ROM digest and reads only within fixed work RAM. Source lines are uses
in the compile listing. A missing, stale, or unsuitable field reports an error.

HermRetro's optional `emulator_trials.explore` searches input alternatives from a paused copy. The worker
replays a candidate from the same starting frame before returning its inputs. Only `found` reached the goal.
A partial prefix, exhausted search or divergent replay never satisfies a check.
HermRetro's optional `emulator_step.find` runs that search and submits only a confirmed sequence
through the ordinary live route under one emulator turn. A miss advances zero frames. Check live
`route.status` separately from `search.status`. Optional `tactics` reuses saved controller choices and
steering preferences with a fresh goal. No state, symbol addresses or assertions are carried forward.
Compact model replies can group matching recording fields by session. The session keeps original replies.
 Budget reminders use the
current test plan and the host's iteration count. They never change the host limit, play or bind inputs.

The host consumes `rom_build.replayChecks` before dispatch. A successful selected build may run the
same checks under the recordings lock, pinned to its ROM hash. Its result keeps the build and adds
`playtest`. Binding and detailed replay echo the first 300 characters of the requirement and the verdict fields
in `judgedBy`. The overview (`project_inspect` with `summary:true`) and compaction recovery read the
current plan and ROM through `pipeline.check_summary`. No extra project files are written.

## The test plan, replayed (`chromatic_playtest`)

A successful plan edit can return `playtest` with stale IDs and a suggested recheck. Status returns up to three
options under `recovery`. Only after comparing the changed requirement with the old recording and expectation
may an author submit the suggested `{action:"recheck", check, reviewed}`. The token identifies the definition
and binding. Under the recordings lock the handler validates and rebinds that one check and runs a targeted
replay. A failed replay still blocks delivery. A changed recording or unsuitable assertion needs a fresh bind.

A check of `docs/game/TEST-PLAN.md` can be bound to a recorded attempt; `chromatic_playtest` replays every bound check
whose recording is in the game on the game's ROM as it is now (`backend/build/playtest.py`, `backend/build/playtest_run.py`, `backend/build/gateway/playtest_tools.py`). It calls the
engine as the chat (`host.engine_call`, so the chat's state follows the replays), never touches a device, and is the
main conversation's: a subagent's call is refused (`PARENT_ONLY`) before anything is read from the engine or written.
Every answer, a refusal included, keeps the note after a compaction first as `hermretroContext` and the broker's
notices (joined) as `notice`.

```
bind   args   { action: "bind", branchId? /* default for bindings */, recording (1–4096: a recordingPath or 32-hex session id), project?,
                and either ITEM's fields or bindings: [ITEM] (1–100) /* all bound or none */ }
       ITEM   { check (1–9), branchId? ("branch-NNNN"), toActionIndex? (≥ 0), expect?: { frames?: match|ignore,
                audio?: { frames: 1–120, minFrames?: 1–frames, channel?: pulse1|pulse2|wave|noise }, scene? (1–256), variables?: { name: integer -32768–65535 } (1–8) } }
       result { ok: true, binding: BINDING /* recording absolute */ | bindings: [BINDING] /* given bindings */,
                bound[], stale[], unbound[], retired[], nextStep }
            | { ok: false, code: "INVALID_BINDING", problems[] /* with bindings, an item's led by the check it names; the recording's alone */, error,
                nextStep }
            | { ok: false, code: "INVALID_ARGUMENTS", error, nextStep } /* bindings beside an ITEM field except branchId */
unbind args   { action: "unbind", check, project? }
       result { ok: true, removed /* bool */, bound[], stale[], unbound[], retired[],
                cleared?: { check, result: failed|error } /* the result on this ROM it took away */, nextStep? }
status args   { action: "status", project? }
       result { ok: true, rom, passed, verified, review, nextStep } /* no emulator call */
run    args   { action?: "run", detail?: boolean, checks?: [id] (≤100), project? }
       result { ok: true, project, rom: { path, sha256 }, ranAt /* ms */,
                counts: { passed, sampled, failed, error, stale, unbound }, checks: [CHECK], review, stale[], unbound[],
                unrecorded[], retired[], finishRun /* F1's recorded replay when it passed or failed, else null */,
                endedSession?: { romSha256, frame, recording?: { recordingPath, sessionId, branchId, status } },
                nextStep }
            | { ok: false, code: "NOT_RUN", error, nextStep }
CHECK  { id, requirement, judgedBy[], result: passed|sampled|failed|error, recordingPath /* the bound recording */, sessionId, branchId,
         toActionIndex, expect, revision /* the binding's */,
         replay: { status: matched|diverged, replayedActions, toActionIndex, actionCount, comparedFrames,
                   coverage, deterministic, frame } /* or null when the replay was refused */,
         divergence: { frame, actionIndex, lastMatchedFrame, differingFrames? } /* or null */,
         observed: { scene?, variables?, audio? } /* or null */, problems[], notes[],
         evidence: { expected?, actual?, end? /* saved image paths */, recordingPath? /* F1's recorded replay */ } }
BINDING { id, check /* digest of the check's words */, recording, sessionId, branchId, toActionIndex /* or null */,
          expect: { frames, scene?, variables?, audio? }, romSha256 /* the ROM the recording played */, boundAt /* ms */,
          revision /* digest of the fields above but romSha256 */ }
```

`bound`, `stale`, `unbound` and `retired` are check IDs: open checks with a binding, with one made before the check's
words changed (bind it again; a run skips it, and `checks` naming it is `NOT_RUN`), and with none, and bindings of
checks no longer open (superseded or removed), which a run skips. A check's words are its row's cells but the
Status/Result cell, or its line's text before any `Status:` (`plan_checks.Plan.definitions`), spaces collapsed; a
retired ID used again for other words is stale. A binding needs a plan that lists the check open, a recording inside
the project (`finish_run.find_recording`: its manifest and journal agree), the branch among the recording's, and
`toActionIndex` while the recording still has `status: "recording"`; such a recording's branches and session come from
the engine (`emulator_recording {action: "status"}`), since its `recording.json` lists only the branches it started
with. F1 (`plan_checks.FINISH_CHECK`) binds only a whole run (no `toActionIndex`) that ended, restored no checkpoint
and was stopped with outcome `passed`. Bindings default to matching frames unless checking audio, scene or variables.
A C game accepts typed fixed WRAM globals and rejects scenes. Audio requires varying mixed PCM in at least
`minFrames` (default one) of the final `audio.frames` ticks. The optional channel must be active on those ticks.
It establishes coincidence only. Old recordings without sound emulation and incomplete windows cannot pass.
Clean passes return id, result, judgedBy and observed when present. Use `detail:true` for full CHECK entries.
Exceptions retain the full entry. `review` reflects all outstanding checks even after a partial replay.
Binding again or unbinding drops the check's result; an unbind that drops a
`failed` or `error` result on the current ROM names it (`cleared`) with a `nextStep` to report its true result.

A check whose recording folder is no longer in the game (a kept game is copied without `artifacts/`) is not replayed
and keeps its result: the run names it in `unrecorded`. A run replays the other bound open checks in plan order, F1
last, each with one `emulator_replay` `{ romPath, recordingPath, sessionId, branchId, toActionIndex?, onDivergence,
expect, recording: false }` (`onDivergence: "stop"` for frames alone, `continue` when a scene, variables or audio decide). The engine refuses a replay whose folder holds another attempt
than `sessionId` (an older build's recording of that attempt is fine), and judges `expect` in the same queued emulator
operation (`verdict { outcome: passed|failed|needs-review, problems[], observed?, unreadable? }`: failed when `frames:
match` and a frame differs, fewer actions than asked were played, or the scene ID or a variable,
signed or unsigned, is another; needs-review when they could not be read, as in ROM debug mode, where `unreadable` says to rebuild, or for a C game
says it has none). As in live routes, a scene selector resolves against the replayed build by symbol first,
then by unique name. Missing or ambiguous selectors need review unless another condition already failed.
A check is `passed`,
or `sampled` when `frames: match` and the replay's `coverage` is not `every-frame` (only the frames the recording kept
were compared); `failed`; or `error` for needs-review, a replay the engine refused, or the engine replaying another
session. F1's replay is recorded in `artifacts/playtest-runs/<id>-<time>/` with `maxBytes` twice what its source used
(16 to 512 MiB) and `finishRecording: true`, so the same operation stops it with the verdict as its outcome. It is
F1's evidence (and the run's `finishRun`) only when `finish_run.read_run` takes it (this ROM, ended, no restore,
journal agrees) with outcome `passed` (all of the run's actions replayed) or `failed`; else F1 is `error`. Before it,
the oldest finished recordings this module named there (`RUN_NAME`) are removed until one more fits by count
(`KEEP_RUNS`, 4) and by reserved bytes (1 GiB, the engine's bound per folder); only ones the prune would remove
(below). `endedSession` is the session the run's first replay ended; a recording with `status: "recording"` there was
an attempt still being made, which the replay stopped (and kept).

Nothing is kept when the broker refused a call before it ran (`denied`, or not dispatched): the run answers `NOT_RUN`
and earlier results stay. Nothing is kept either when a replay's `romSha256` is not the ROM the run hashed, or the ROM
changed by the end of the run. Otherwise each result is kept only when its check's binding still has the revision it
ran for (a check bound again or unbound meanwhile gets the note "Not kept").

State (`.hermretro/playtest.json`, under the game folder's lock, read once per call as `playtest.read`):

```
{ version: 1, bindings: { <CHECK KEY>: BINDING /* recording relative to the project */ },
  results: { <CHECK KEY>: { id, result, ranAt, romSha256, revision, check, problems[] (≤4), notes[] (≤4),
                            coverage?, recordingPath? /* F1's recorded replay */ } } }
```

Check keys are `plan_checks.check_key` (upper case). A result stands (`playtest.current(plan, state, rom)`) only while
its `romSha256` is the game's ROM, its `revision` its check's binding's and its `check` the binding's and the plan's
digest of the check's words. A run of some checks leaves the others' results. `chromatic_build_report` holds each
reported check to the result that stands: `passed` is refused for `failed`, and for `error` unless the check gives
`evidence` (a recording in the project of this ROM, a path or session id; the check's `playtest` then has
`verifiedBy`, its folder relative to the game); `not run` is refused for `passed`, `sampled` or `failed`; `passed` for `sampled` adds a warning, as
does `passed` for a bound check with no result on this ROM. Each reported check with a result gets
`playtest: { result, ranAt, verifiedBy? }`.

## A game's recordings, pruned (`backend/build/recordings.py`)

A recording is made only as a new folder directly inside `artifacts/playtests/` or `artifacts/playtest-runs/` (the
engine refuses any other `outputPath`, and a clip under `artifacts/.recording-access/`). The broker keeps each game's
last call from any chat (`idle_games`, memory only); every call from this release's client carries
`recordingsLock: true`, and a game a call without it touched is never pruned by that broker. Housekeeping prunes a game
idle for `lane_idle` (5 min) that no lane holds (a call in flight or a live worker on it); at the broker's stop, only
games already idle that long. A call on a game being pruned waits for it before its engine call.

The prune (`build.recordings.prune`) takes the game's id lock (no wait) and library path lock, checks the game's
identity against its library entry, holds the engine's lease (`leases.exclusive`) and `.hermretro/recordings.lock`
(no wait), then removes each attempt in the two folders that is not kept. Kept: what `bindings.*.recording`,
`results.*.recordingPath`, `verified.*.evidence`, `reported.finishRun.recordingPath` (the last accepted report's; gone when it named none) and
each archive mapping's `originalPath` name (a report keeps each relative to the game; a path, normalized, that ends in
`artifacts/<folder>/<attempt>` or its `recording.json` is read from there in the game, as after Keep both, and one
outside the game that does not skips the prune; compared by folder identity), an attempt still `recording`, and
anything that is not an attempt the engine made holding only its own entries. A removed attempt is renamed into
`.recording-access/removing/` under a generated name, then deleted there; the next prune deletes what a stop left
there under such a name. A game with no `artifacts/` is done. Not a library game, a game without its source (its chat
cannot archive), a Benchmark game, or unreadable state, mappings or a reference that cannot be resolved: nothing is
removed. `chromatic_playtest` (bind, run) and `chromatic_build_report` hold the recordings lock for their whole call.

## Frame layout and C diagnostics

`chromatic_emulator_observe` optionally takes `layout`, 1–12 boxes in native screen pixels with x, y, either
width or single-line text (8 pixels per code point), and optional height (default 8). The tool checks
declared extents against 160×144 and returns zero-based clipped indices with edge distances and overlapping
pairs inside the viewport. It does no text recognition. Layout and input diagnostics include the live ROM hash.

The Hermes chat keeps advisory counts per C build hash. Playtest status, run and embedded replay include
`sessionDiagnostics` only on a matching hash. Rebuilding different bytes resets counts. Restarting the gateway
loses them. Bank warnings at 256 bytes or less describe the fixed and tightest switchable bank on builds.
Staged link checks can also warn without changing live evidence. Timing and route suggestions appear once
per project in chat memory. None changes recording actions, plan checks or delivery policy.

## C input diagnostics

For a C game, `chromatic_emulator_run` accepts `tryInput` with a button, a typed fixed WRAM variable,
and optionally expected, hold (default 2) and within (default 30). It compares one button trial with
neutral on a copy at the returned frame. Check `inputCheck.passed`. A refused trial after boot leaves
the boot result intact. Reuse follows normal emulator rules. The trial needs neutral buttons.

The broker expands `chromatic_emulator_step`'s `routePath` only inside the bound game's `scratch/`.
Save a UTF-8 JSON route array (64 KiB maximum). Optional `routeSteps` takes its first N steps.
The engine preflights and executes that prefix as an inline route on the current session. Waits
are evaluated afresh. This does not restore state or replace a recording or replay verdict.

Steps and route entries also accept compact `inputs` strings like `"start:2 -:8 right+a:20"`.
Each token specifies all held buttons and a duration. Expand the entire route before validation.
The same budgets and assertions apply. Recording actions stay unchanged.

For From Scratch steps of at least 12 executed frames, replay up to the first 120 frames on a private copy
when matching fixed-bank joypad symbols are available. Skip dirty controller state. Report gaps only
if the copy called joypad at least once. Keep the worst route sample by longest interruption and
then missing fraction. Chat reports interruptions of four or more frames once, separately from short gaps of increasing length on that build. Custom input,
intentional delays and save-state differences are possible. These samples never change a verdict.

`chromatic_emulator_input_test` takes a button, a typed fixed WRAM variable and optionally an expected integer.
Alternatively pass only `profileFrames` (1–600) for a neutral frame profile. Tap misses automatically include a
profile over the offset window. It counts fixed-ROM GBDK joypad and vsync calls by frame, first gap offsets,
and up to three rendering routines by gap overlap and peak calls. Offsets start at zero. Custom routines and
direct register access can bypass those probes. These observations do not measure CPU time.
It requires neutral controls and matching ROM symbols. An isolated PyBoy instance compares offsets 0 through
`offsets - 1` (1–64, default 16) with a no-input trace. Hold for `hold` frames (1–8, default 1) and look
for a response within `within` frames including the press (hold through 60, default at least 6).
Returns the response count and latency range, missed offsets and any offsets inconclusive because the neutral
trace also reached the target. Only all responses pass. The diagnostic never supplies replay evidence.

### HermRetro diagnostics and trials

The broker passes the private `hermretro/playtests` metadata only for a resolved HermRetro studio
build, step, replay or `chromatic_emulator_trials` call. ModRetro and From Scratch keep their existing step behavior.
In HermRetro, every stepped or replayed frame contributes end-of-frame OAM pressure, including offscreen X
slots in hardware selection order. The worker profiles the entire executed span on a private copy
with matching fixed-ROM joypad and vsync hooks when available. Full step detail retains all
route segments. Compact chat notices and playtest session diagnostics are advisory, scoped to
one ROM and cleared on a different build. Frame numbers are native, gap offsets zero-based.

A trial preflights every input and fixed-WRAM selector, then creates one controller and emulator
per case. Live copies use the paused state, cold starts use fresh RAM or copy all cartridge banks
with optional corruption in memory. Boot precedes setup, then temporary values or a release
expectation, then measured inputs. Release requires a fresh boot without overrides. Named recipes retain setup,
inputs, vary, read and exploration preferences for the selected project in this lane. No state or resolved addresses
are cached in recipes. Copy observations never bind a recording or satisfy a delivery gate.
See the HermRetro C playing guide for the 32-case, 12,000-frame budget and examples.
