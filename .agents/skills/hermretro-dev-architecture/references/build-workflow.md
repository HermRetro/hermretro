# Planning, build reports and the pipeline gate

[Shared contract and reference index](contract.md)

## Before a Build conversation

The studio's `build` RPC accepts `{action: "prepare"}` before `session.create` and when attaching to a saved chat before `session.resume`. It returns `{ok: true, waited}`
after any active Hermes default plugin installation finishes. `INSTALLING` means the 30-second wait expired.
New chats keep the draft on failure and request the catalog again after a wait. Saved chats retain their model. Preparation creates no binding.

## Guided session (`chromatic_plan_ask`, `chromatic_plan_review`, `chromatic_plan_progress`)

A game started with Guided (`build` `start` with `plan: true`) is planned with its user in a session
(`backend/build/plan_stages.py`): questions, then `brief`, `style`, `art`, `level` (playable),
`levels` (other layouts, automatically advanced when empty) and `presentation` (title and cover together).
Older sessions without `guided: true` use separate title and cover reviews before the first level.
The session is `stages = {profile, guided, delegated, audio, choices, approved, shown, review, held, closed, finishedAt,
questions, sheet, cards, picked, tasks}` in `games.json`: on the pending record (`pending[stored].stages`) until
the conversation creates its project, then on the game (`games[id].stages`, `plan_stages.carry`).

- The Build conversation's context names the current stage and approved choices each turn (`workflow.PLAN_START`,
  `workflow.stage_guidance`); the planning skill’s `references/review.md` describes the work. Once all reviews are complete,
  `workflow.guided_build` guides the remaining work (`PLAN_BUILD` in an older session).
- Style options, level maps and title screens are drawn PNGs. Art covers the first level only. That level's review is
  the first playable build and brings its sounds.
- While a card of a `guided` session is open (any but the brief and questions) the agent works ahead
  (`workflow.meanwhile`, in the tool's `nextStep`): tools that wait for no later stage stay available, only files and
  `chromatic_project_script` while the user plays the first level, so its ROM stays as presented. Showing another card
  or question answers `WAITING`. The tool list is the same at every stage, since a change would make the provider read
  the whole conversation again: a call the stage does not allow is refused with its reason (`scope.permitted`).
- `gateway/plan_documents.py` keeps `docs/game/GAME-BRIEF.md` from the session after each review and approval, unless
  the file has lost its marker line or its folder is a link. Guided asks for no other planning document.
- `backend/hermes/stage_context.py` shortens the work before a settled stage's last card in the outgoing request when
  that frees at least half of what the provider must then read again. Guides, tool descriptions, questions and cards
  stay whole, and the stored transcript does not change. The agent reads each ModRetro playtest reply as the engine
  wrote it. Once Hermes archives one, the request keeps its frames, buttons, picture files and recording position.
- How a level is played is the engine's own (`Authoring.playing`). A ModRetro reply is long while a recording runs, so
  a Guided ModRetro game plays without one, up to ten holds in a `tool_call` (Hermes splits a batch of two to ten, and
  `catalog.py` makes that one exception to the system rule against batches), and checks a fix in a temporary build that
  starts beside it. `game-planning/references/gb-studio-routes.md` has a script that finds the holds from the game's own
  movement code. This page and the sound page are for Guided alone, not for unattended games. The C engines record and return to checkpoints.
- `Authoring.sound` names the page a level's music and effects are written from. ModRetro's is
  `game-planning/references/gb-studio-sound.md`, whose script writes them as C for GB Studio's own player.
- `Access.readable` lets a Guided GB Studio game's agent read and search GB Studio's own C (`src` and `include` under
  `paths.studio_engine()`) beside its game. Nothing there can be written, and the rest of the toolchain stays closed. The
  answer to a refused read says where it is; the chat's instructions do not, because agents told up front read far more of
  it than they need.
- A Guided chat is offered only the tools its engine has: `catalog.py` filters Hermes's list of deferred tools, looks up
  the rest of a request that names one it lacks, and answers a call that does not fit with the engine's own schema.
- The three tools run in the main conversation only (`PARENT_ONLY`), on the session this conversation is bound to
  (`NO_PLAN` when it has none or it has closed), and are not steps in the Build page's step list. Ask and review
  take an optional `plan`, the plan panel's lines `[{ section, text, by: "user" | "agent" | "open" }]` (up to 30),
  which replaces `sheet`. A malformed argument is `INVALID`. Each call records the conversation's live session id
  (`note_alias`), so the user's next turn finds the session after a compaction.
  - `chromatic_plan_ask { questions, choices?, plan? }` (one to five questions of up to 300 characters) →
    `{ ok, asked, nextStep }`, with `review` incremented, `questions` and optional choice groups set, `shown` cleared and `held` true. `NO_STAGE` when every stage
    is approved.
  - `chromatic_plan_review { stage, brief?, options?, levelName?, playtest?, tuning?, title?, cover?, music?, effects?, plan? }` hands the current stage to the user:
    `{ ok, stage, nextStep }`, with the stage's card stored in `cards`, `shown` set, `review` raised by one,
    `questions` cleared and `held` true. `WRONG_STAGE` (not the current one), `NO_STAGE` (none left). The card (`plan_cards.card`): `brief` is
    `brief { title, summary, plays[], controls[{ action, button }], details[{ name, text }] }` (`button` one of
    `plan_stages.BUTTONS`; at least one control); `style`, `title` and `cover` are `options` (exactly three
    `{ name, note?, image }`), `levels` requires an explicit list of zero to twelve options; `level` is `tuning [{ name, value }]` (up to eight) and
    can include up to 32 cues each for music and effects with names, scene labels and ROM recordings. Audio selections are kept indices, a legacy single index, `auto` for delegation or `off`. Level reviews accept a levelName and up to five yes/no playtest prompts. A reopened style preserves its previous approved snapshot for comparison. Presentation takes three title and three cover options. An option's `image` is a PNG of up to 512 KB inside the project or the frames folder the tools save
    to (`<data dir>/frames`), with or without a leading `MEDIA:`; a `cover` option also passes the game card's
    cover check (`check_cover`) and is no unchanged copy of a game image (`copied_asset`), and the three of a
    picked stage are three different pictures (compared as pixels at the screen's size, so a rescaled or
    re-encoded copy is the same picture). Nothing is saved for a call that is refused. The card keeps a copy of each picture in the project's
    `.hermretro/plan/`, named by its SHA-256, so a review shows what it showed when it was handed over.
  - The first level records `solo` for each music track and `inGame` for each effect (`solo` optional) using `{start?, frames, buttons?}` from power-on
    ([timing and limits](../../../../skills/game-planning/references/review.md)). The player runs in a restricted
    Node process, using the current project ROM and verified Binjgb runtime. Recordings are reusable by ROM
    and route. The review stores a waveform, frame count in stereo samples and content digest for each clip.
    `build` with `{action: "sound", game, stored, review, kind, index, mode, offset?}` serves only the open
    review's matching clip from `.hermretro/plan/` as `{ok, pcm}`, up to 384 KiB from the byte offset,
    base64-encoded interleaved unsigned left and right samples at 48 kHz.
  - `chromatic_plan_progress { tasks: [{ name, state: "done" | "now" | "next" | "failed" }] }` (one to twelve) →
    `{ ok, tasks }` (their count), replacing `tasks`. `NOT_BUILDING` until all reviews are complete.
- Group large plans into up to 12 brief details, 12 labelled sheets of level maps and 12 progress tasks.
  Terminal commands wait while a review is held.
- A fixed Guided recovery request is the exception to normal answering. Under the registry lock,
  `plan_stages.recover` checks the bound conversation, open stage, revision and absence of a held card.
  Only the requested question or review tool and read-only lookups are allowed until the next ordinary
  message. Never run the text of a failed tool call or treat recovery as approval.
- The user's next message clears `held`, `questions` and `shown` (`pre_llm_call`, `plan_stages.answered`): a
  message without an approval withdraws the review, and the agent shows the stage again. A message sent into a running
  turn never reaches that hook, so the page first calls `build` with `{action: "withdraw", game?, stored, review}` →
  `{ok, stages}`, then steers. An approval during a turn is steered too, or queued when the turn has ended. Only the page approves:
  `build` `{action: "approve", game?, stored, stage, review, pick?, rest?, skip?, audio?, delegate?}` → `{ok, stages}` (the game object's
  `stages`). `STALE` unless `stage` is both shown and current and `review` is the shown review's number; `NO_PICK`
  when `style`, `title` or `cover` gets no `pick` that is the index of an option (kept in `picked`); `NO_PLAN`,
  also from a profile other than the one that started the session (`stages.profile`, kept through Stop editing
  and a new conversation).
  Guided mutations check the bound conversation under the registry lock. During a held brief,
  `build` with `{action: "preferences", game?, stored, review, skip}` saves the choices and increments
  the revision without approving the brief. Art restores check the held review, conversation, game
  and displayed version and digest under the writer and registry locks.
  `skip` delegates specific later
  reviews, `delegate` delegates the current one after the brief and `rest` delegates all remaining stages.
  Presentation records the option number and name per tab. Approving a first level without `audio` keeps every sound.
  Recorded cues accept a list of distinct indices, a single index, `off` or `auto` per group.
  Saved note-based alternatives accept one index or `off`.
  `revisit` takes the same target and revision with a previously approved stage. It reopens the card
  and invalidates downstream decisions, tasks and completion without reverting project files.
- The page reads the session with `build` `{action: "plan", game | stored}` → `{ok, plan}`: `plan_cards.detail`,
  the game object's `stages` plus `ahead` (a card may be answered while the agent works), `sheet`, `soundCapture` (whether this gateway and session support ROM previews),
  `cards` (each option's `image` as a PNG data URL, or null when the file
  cannot be read), `picked` (`{stage: index}`) and `tasks`; null without an open session, and in a profile other than
  the session's own (the `games` RPC gives such a game no `stages` either).
- `pre_tool_call` blocks the tools in `plan_stages.WAITS_FOR` in the bound conversation while a stage is left to
  approve: while `held`, all of them that the open card does not leave available (the authoring tools, `chromatic_rom_build`,
  `chromatic_game_info`, and Hermes's `write_file`, `patch` and `terminal`); `chromatic_project_create` and `chromatic_project_create_blank` until `brief`
  is approved; `chromatic_build_report` until the sequence is complete. Questions, the brief and the first level hold
  builds too. While the first level is played, `Access.writable` leaves file tools and scripts only `plan_stages.DRAWINGS`.
  The order of the later stages is the agent's guidance, not a refusal.
- `post_tool_call` writes the approved brief into a project created after the approval (`plan_documents.write`).
- Once reviews are complete (`finishedAt`), the conversation is guided to build the rest
  (`workflow.guided_build`) until `plan_stages.delivered` sees a normal presentation at or after `finishedAt`.
  Only a presentation without `preview` or `unfinished` advances `lastDeliveredAt`. A later preview preserves
  that delivery. The user's first message after delivery closes the session
  (`closed`): `stages` is null from then on. A pending Guided conversation from before sessions (`plan` with
  no `stages`) keeps the Build it guidance.

## The build card (`chromatic_build_report`)

An open review stage ends without a build report. For delivery the agent builds and playtests, then calls
`chromatic_present_game` and one `chromatic_build_report`. When a replay error or unbound F1 needs evidence
accepted first, it reports once before presenting the same ROM. Subagents cannot submit reports
(`PARENT_ONLY`). The Build page draws the call as the turn's build card, so the written reply after it stays
one or two sentences. The page reads the tool call and its result; the report stores, in one write, its `finishRun` and
only the checks it took on their own evidence (`playtest.report`, below, "The pipeline gate").

Each optional question names one distinct untested line or plan check ID. The page uses the positive
answer and one or two problem descriptions as replies. Other and Skip are reserved for the page.
The game card's `controls` map supplies the actions for the PC controls beside the game.

```
args   { title (1–48), summary (1–280), changes?: [{ kind: added|changed|removed, text (1–100), asset? }] (≤8),
         tested?: [1–80] (≤6), untested?: [1–80] (≤6),
         questions?: [{ check (1–80), question (1–140), works (1–32), issues: [1–32] (1–2) }] (≤6),
         checks?: [{ id (1–9), text (1–80), result: passed|failed|not run|blocked|needs review,
                     evidence? (1–4096) }] (≤100),
         difficulty? (1–200), finishRun? (1–4096), unfinished? (1–160), notes?: [1–160] (≤3),
         suggestions?: [1–40] (≤4), project? }
result { ok: true, report: { title, summary, changes[], tested[], untested[], questions?[], checks[], difficulty /* or null */,
                             finishRun: { recordingPath, sessionId, status, frames, outcome? } /* or null */,
                             unfinished?, notVerified?: [] /* when the gate held */, notes[], suggestions[] },
         reportedAt /* Unix time in ms, after image capture */, project /* root or null */, message, warnings?,
         tally?: { passed?: [], failed?: [], "not run"?: [], blocked?: [], "needs review"?: [] /* check IDs */,
                   finishRunSeconds? /* a finish run that passed: its frames at the Game Boy's 59.73 a
                                        second, to the nearest second */ } /* absent when it would be empty */ }
     | { ok: false, code: "INVALID_REPORT", problems[], error }
     | GATE /* the pipeline gate's refusal, when it is the only problem */
```

All or nothing: any invalid field (unknown keys included) refuses the whole report. Strings are trimmed and
their whitespace collapsed. `asset` (absolute, or relative to the project) becomes an absolute path inside
the project; one outside it or missing is left out of that change and listed in `warnings`. Without a
resolvable project the report is still accepted (`project: null`) and no asset is kept (it could be another game's). Each
kept asset's current version is saved like a delivered image, so the card keeps showing it after a rewrite, and after its file is gone (a frame of a recording the prune removed: the `asset` RPC answers with the version kept at the report's time).

A game with a test plan (`docs/game/TEST-PLAN.md`, `backend/build/plan_checks.py`) holds every report to it:
`difficulty` is an optional observation about the target challenge. The field `checks` names each open check exactly once and nothing else. A check is a row of a
table whose first header cell is `ID`, superseded when its `Status` (or `Result`) cell says so, or a line `T1: ...`
outside the sections whose heading names results, superseded when it starts with or gives `Status: superseded`.
IDs are 1–4 letters, an optional hyphen, 1–3 digits and an optional letter (backticks and bold around them are
ignored) and compare without case, in the plan and in the report. A check-table row with any other ID adds a
warning naming it. A plan with no checks adds a warning. One with more than 100 open
checks refuses every report with a problem asking to combine related checks through an approved decision. Without
a plan both are optional. The page keeps `checks` as `{ id, text, result }`: the card lists a passed check as
play-tested, a failed one as failed and any other as not tested (`page/pages/build/chat/report.js`), and the
play-test checklist keys a check by its ID without case, so its result on a later build replaces it.

`finishRun` names the recording of the one run from power-on to the ending (`backend/build/finish_run.py`): a
recording folder's path (absolute or relative to the project; the folder or its `recording.json`) or its 32-hex
session id, looked up in the project's `artifacts/playtests/`. It is refused unless it is a recording inside the
project (`recording.json` of kind `gb-studio-playtest`, written by the engine's emulator worker), of the game's ROM
as it is now (its `rom.sha256` against `build/game.gbc` or `build/game.gb`), already ended (not `status:
"recording"`, since the engine writes branches only when an attempt ends) and with no branch restored from a
checkpoint. Add `F1` (`plan_checks.FINISH_CHECK`) for requested completion proof. A report giving it
`passed` or `failed` needs `finishRun`, even without a plan. A pass requires a stopped recording with outcome
`passed`. Reporting F1 unplayed without a recording adds a warning. Ordinary QA needs no finish run.

`chromatic_build_report` also holds `checks` to `chromatic_playtest`'s last run on the game's ROM as it is now ([playtesting](playtesting.md), `report_plan.playtest_problems`): a check that run gave `failed` or `error` cannot be reported `passed`, and one it
gave `passed` or `failed` cannot be reported `not run`; each reported check it ran gains `playtest: { result, ranAt }`
in the answer's `report.checks` (the page keeps only `{ id, text, result }`). A bound check reported `passed` with no
run on this ROM adds a warning.

## The pipeline gate

`chromatic_present_game` and `chromatic_build_report` wait until the game's ROM is the last build of its sources as
they stand and its test plan's bound checks and any open F1 passed on that ROM (`backend/build/pipeline.py`). It reads the
library's `lastBuild` and the game's playtest state. Only digests pass a ROM, never file times: no `lastBuild`, a
failed one, another ROM than its `sha256`, one without `sha256` or `sources`, or sources whose
`freshness.source_digest` is no longer its `sources` hold it. The broker takes `sources` before the build starts and
the library keeps it only when the digest is the same when it ends (a file saved while it compiled leaves none); for a
game written in C it keeps the digest the engine reports of the files it compiled (`_meta["hermretro/build-sources"]`,
which the broker takes off the result) instead.
`freshness.source_files` defines the sources, bounded at 20000 files while listing: a GB Studio project's `.gbsproj`
and every file under `project/`, `assets/` and `plugins/`; a game written in C exactly what its build reads, as the
engine stages it (`c_sources.py`): its project file under the name it has on disk and every file under `src/` and
`assets/` (hidden files and folders, `__pycache__`, `*.bak` and `*.new` aside), each seen with `lstat` and read through
no link, so the two digests agree; where the engine refuses to build (a link or a special file anywhere it reads,
more than 5000 files, a file over 20 MiB, over 50 MiB in all, checked before any file is read) it has no digest, and
its ROM is held as `pipeline.UNBUILDABLE`; any other folder every file but the
`project.NOT_SOURCE` folders (in any spelling on a volume that ignores case, `backend/system/host_os.py`
`ignores_case`), the game files at the top and `*.md` notes; hidden files never count. A game without a test plan
needs only the current ROM; the report holds a library game with no ROM too (a turn that built nothing gives
`unfinished`), and nothing for a folder the library does not know with no ROM.

```
GATE { ok: false, code: "BUILD_FIRST" | "PLAYTEST_FIRST", error, reasons[] /* what is not verified */, nextStep,
       pipeline: { rom: { path, sha256, problem /* or null */ },
                   checks: { passed[], sampled[], verified[], failed[], error[], notRun[], unbound[], stale[],
                             finish /* F1's id or null */, finishUnbound } /* or null without a plan */,
                   ready } }
```

`BUILD_FIRST` comes first, while the ROM is not current (results on it would be of another game). `PLAYTEST_FIRST`
holds while a bound check has no result on this ROM (`notRun`), `failed` or `error`, or F1 is open but not bound for
its words (`finishUnbound`). Changed bindings (`stale`) also wait for current evidence. A sampled match counts
as passed. A never-bound check other than F1 is optional for ordinary delivery. Benchmark presentation and
completion require a nonempty plan and current evidence for every open check. A report's
own evidence of this ROM counts as `verified`: an `error` check with `evidence` (its `playtest.verifiedBy`), and F1
reported `passed` with a `finishRun` that ended `passed`. An accepted report keeps them (`playtest.report`: the game's
`.hermretro/playtest.json` `verified`, by check, with the ROM's hash and the check's words), and the gate counts them
for both tools while the ROM and the words stay (`playtest.verified`), so a check no replay can judge is shown by a
report and then presented. `nextStep` names what to do (no `chromatic_playtest` step for a game without a plan) and
ends with the override. `unfinished` (1–160 characters) passes the gate when the user asked for the game as it is.
Presentation alone also allows it for the first-level review. A report also allows it for a failure the turn could
not fix or a turn that built nothing. The game is shown with
`unfinished` (above), the report with `report.unfinished`, `report.notVerified` (the gate's `reasons`) and a warning,
and the Build card shows both. In a report with other problems the gate's error and next step are one more problem
(`INVALID_REPORT`).

A successful `chromatic_rom_build` of the current game and matching ROM adds `testPlan` after `buildRef` when
work remains. `build.pipeline.after_build` separates earlier ROM results (`staleResults`), never played (`notRun`),
`unbound` (F1 reported separately as `finishUnbound`), changed requirements (`stale`), missing recordings
(`unrecorded`), `failed`, `error` and `sampled`. `nextStep` suggests the relevant actions. Current independent
verifications count under the same rules as delivery.

With `replayChecks:true`, a completed replay replaces this pre-replay summary with `playtest`.
Read `playtest.unbound`, `playtest.stale` and `playtest.unrecorded` even when no check ran.
If replay cannot run, the build keeps its original `testPlan` when present and adds the refusal in `playtest`.

## C compile checks and bank budgets

The C workflows expose `chromatic_c_check`. With `files` it compiles 1–64 distinct staged source paths.
Without them it links the staged game, checks the cartridge and reports `budget.banks` in bytes for each mapped
ROM bank. The result has `success`, `checked` (compile or link) and up to four diagnostics. It creates no build
receipt, ROM, log or symbol update. Normal C builds include `budget.fixedRemaining` and, if present,
`budget.tightestSwitchable`. Remaining counts bytes after the highest linked address, negative on overflow.

### Opt-in V2 projects

After creation the game owns the C files, artwork and converter. `chromatic_project_script` accepts
`assets/art/make.py` for V2 in the same offline staging area and with the same write and review checks
as other helpers. Only this entry point can retire an obsolete generated source from `src/baked/`.
The original index, file marker and content hash must agree. Publishing writes the new index last.
Builds check the staged inputs, outputs and preview against the index and never run a project script.

A V2 chat with `"hermretro": 2` in the descriptor also checks placed WRAM against other placements,
linker-managed data, shadow OAM and 512 bytes of stack. Intentional overlays use `wramBanks` from
C names to banks 1–7. The template's scene map is in bank 2. ROM capacities and cartridge checks still apply.
Warnings for specific compiler instruction patterns include a file and line. Test any change on the actual ROM.

Successful builds can populate a bounded, in-memory worker cache. The key covers the game root,
toolchain programs and headers, settings, command arguments, input names and each unit's dependencies.
Linking, checking, source receipts and atomic ROM installation run each time. Assembly files, assembler
includes and time-dependent macros recompile. Inspect `incremental.compiled` and `incremental.reused`.
A compact successful build omits the object list. `detail: "full"` returns the command and cartridge header.
See [playtesting](playtesting.md) for the optional isolated checks and type information.
