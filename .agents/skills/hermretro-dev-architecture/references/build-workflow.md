# Planning, build reports and the pipeline gate

[Shared contract and reference index](contract.md)

## Before a Build conversation

The studio's `build` RPC accepts `{action: "prepare"}` before `session.create` and when attaching to a saved chat before `session.resume`. It returns `{ok: true, waited}`
after any active Hermes default plugin installation finishes. `INSTALLING` means the 30-second wait expired.
New chats keep the draft on failure and request the catalog again after a wait. Saved chats retain their model. Preparation creates no binding.

## Guided session (`chromatic_plan_ask`, `chromatic_plan_review`, `chromatic_plan_progress`)

The Build RPC starts a Guided game with `plan: true`. Its `stages` move from `pending[stored]` into
`games[id]` when the project is created. The game keeps its engine, Guided mode, profile and choices through
delivery, Stop editing and a new conversation. Build It games have no Guided session.

### Project-first Guided

New sessions have `live: true`. `plan_state.py` restores the record and `plan_live.py` defines its rules.
Until a project is created, `Access.visible` restricts the catalog to creation, discovery and setup.
The selected engine and session survive binding. `workflow._live` and `design_cues` bring the next
major choice to the player as real material becomes available. The agent controls the build order.
There is no interview or brief. Each question compares one topic. `guided_tools` scopes the schema,
and the handler accepts real project PNGs, palettes and tile sheets, words, typeset names or ROM
examples. Reviews offer play and sound. The first delivery needs player direction and play unless
delegated. A current unfinished presentation reserves that build until a choice or play review.
One card can satisfy both requirements. Only Desktop can answer, change preferences or delegate.
Active reservations block task completion and delivery. Preferences can change during work.
A change reopens dependent choices only. HermRetro writes `docs/game/GAME-DESIGN.md` locally.
Clear edits after delivery need no new approval. New major decisions can still use the same tools.

A task list is optional. `plan_activity` observes successful authoring, compares groups of candidate
PNGs and checks for a player decision before expansion. A reserved topic stays open until the player
answers or delegates it. `decision_types` maps equivalent labels and validates the medium. The path
renderer writes the selected points beside the PNG. Movement choices use captures from the game.
In a live ModRetro game `chromatic_event_examples` reads local typed event examples on demand.

The library records the source digest at creation. A later build with different sources, a matching
ROM, controller input and a changed display can open one early playtest. It checks source freshness
and playable output before reserving the same build and review in a single library update. This is
a prompt to try the game. Only the player's response counts as a review.

### Earlier saved sessions

A saved game with an `interview` key requires a design interview before the
brief and approval before creation. `plan_interview.py` tracks play, look, name, cover and start alongside
the game's own topics in any order. A Desktop answer or delegation settles each subject. The stored
`interview` list tracks extra subjects reopened by a change. The page receives all outstanding subjects
under that key. A missing key preserves an earlier session's rules.

Once the brief is approved, the agent can build in any order.
The session starts with a playtest requirement. The agent proposes game-specific `brief.topics`.
Desktop approval selects or adds topics and delegates unchecked ones. `plan_topics.py` tracks
`openTopics` separately from the required playtest and the kinds of review. Each question has a
matching entry in `topics` when decisions are open, kept in `subjects` while the card is held.
An empty label leaves the list unchanged. Only an answer, a comparison with the matching `topic`
or explicit delegation resolves a reservation. Revisions preserve outstanding decisions.
Old records with a single `direction` keep their original gate. A current unfinished presentation
must precede a playtest. Asking on that sample offers both in one card. The build
is checked again when the user answers. If it changed, keep the pick and request a new playtest.
After delivery, clear instructions and small changes proceed directly. An open major design decision
uses the same tools. The first card of an edit can revisit an earlier topic and pauses authoring.
Withdrawing a card never approves it. Finish for me waives remaining reviews for this request.
Existing sessions get no new requirement during a build already in progress.
`all` lists available kinds. An active review has `held`, `shown` and an `offer`. Questions use `held` with
`questions` and `choices` instead. Only one decision can be open. Earlier approvals remain in `cards` and
`picked` until the user approves a replacement. An empty map list opens no card.

- `guided_tools.opening` introduces the outstanding decisions. Older chats keep `workflow.PLAN_START`.
  `workflow.guided_build` guides the initial build.
  After delivery, `workflow.GUIDED_EDIT` focuses each turn on the requested change.
  `stage_context.decision_cues` attaches reminders to successful results in the parent's outgoing request.
  `design_cues` checks active tasks, authoring tools and filenames. It hints once per area per turn,
  with up to two suggestions outside reserved topics. Draft comparisons stay separate from handling.
  The first successful emulator advance can prompt a comparison of real play or an early playtest.
  An observed frame also works for a passive game. No extra model or engine call is made.
  Only an explicit choice can reserve or settle a topic. Inferred areas never block work.
  A held card restores the pending question or draft separately from approved decisions. Only the main
  conversation can use planning tools. They use the bound session after compaction through `note_alias`.
- The tool catalog stays stable while the user considers a card. `Access.visible` hides the review tool
  until the interview is complete. Direct early review calls return `INTERVIEW` with the remaining topics.
  `backend/hermes/guided_tools.py` then advertises just the brief fields until approval, followed by the full review set.
  `Access.visible` exposes the progress tool only after the brief is approved in a continuous session.
  During opening, text and gameplay questions, the brief and an outstanding edit decision all authoring waits.
  Other reviews allow independent work through `workflow.meanwhile` and
  `plan_stages.refusal`. Illustrated questions, comparisons, playtests and sound reviews freeze the ROM and sources. File tools and project
  scripts may write only in `art/`, `docs/` and `scratch/` via `Access.writable`. No other review,
  report or presentation can replace an open decision. Only Desktop approves.
- `plan_stages.recover` accepts the fixed retry for the current stage or `decision` and revision only
  when no card is open. Only read-only lookups and the requested planning tool are available until
  the next ordinary message. Never run the failed payload or treat a retry as an approval.
- Pre-grouped sessions without `guided: true` keep their original order through delivery. Complete older
  sessions with `closed` reopen for edits. Inconsistent records fail mode checks. A normal presentation
  at or after `finishedAt` marks delivery. Previews and unfinished builds do not advance `lastDeliveredAt`.
  The first later message clears per-request tasks and `finish`. It keeps the game in Guided.

### Agent tools

See the [review guide](../../../../skills/game-planning/references/review.md) for examples and field limits.
Tools return `PARENT_ONLY` in a helper session, `NO_PLAN` without a session, `INVALID` for malformed inputs,
`WAITING` for an outstanding decision and `DELEGATED` for a review the user skipped. Ask and review return
`nextStep` and increment `review`. The optional `plan` replaces the displayed sheet of up to 30 lines.

- `chromatic_plan_ask` advertises one to three questions, each with two or three distinct
  `Name|effect|candidate` strings. `bases` shares the image, palette or capture plan for each group.
  During the interview each question needs a unique subject in `topics`. Use `Name|effect` for names
  the page typesets, or `given` with a single player-supplied fact to confirm. Optional `depends` lists
  prior subjects per question. Changing one reopens its dependents, including uses of a selected still.
  `scene:` draws original 160×144 frames locally. Text labels stay separate from the PNG so `@name`
  follows the player's title. The brief records the final text, placement and frame numbers.
  `preview_repairs` collects errors by question and option before expensive captures. Under the same
  chat, review and build, a short-lived `repair` can replace a base, candidate or unique fragment.
  Revalidate the entire card. An expired draft requires fresh input.
  Only Desktop answers a batch. The first choice is recommended by default. The handler also reads
  structured choices and old sheets. `plan_previews.prepare` validates actual media outside the registry
  lock. Recheck the review and game before display. The agent receives only a count and next action.
  On creation, original drafts move from the pending record to `.hermretro/plan`. Decisions retain
  snapshot references for revisits. Accepted materials go to `art/guided/` and the approved brief.
  `tiles:` choices reuse one game sheet. Only the winning layout recipe goes into the brief.
  `game_clips` replays real input on a verified build. `guided_variants` uses a separate worker for
  numeric settings. Only an explicit pick writes the selected values after a source and ROM check.
  Repeating a settled question returns `SETTLED`.
- `chromatic_plan_review` takes a `stage`. The `brief` has title, summary, plays, controls and optional details.
  Empty controls are valid for engines with open design. A `proposal` takes a topic and summary. `compare`
  takes a topic and one to three options. `style`, `title` and `cover` take one to three options each.
  `presentation` pairs title and cover. `art` shows project artwork. `levels` takes up to twelve maps.
  A named pair or trio of maps in Guided opens a `compare` card for a single pick.
  `level` takes an optional sample name, up to eight tuning values and up to five playtest questions.
  Both `level` and `sound` accept music and effects. A standalone sound review needs at least one excerpt.
- `chromatic_plan_progress` can replace one to twelve tasks or update up to eight changed agent notes by
  section. The current task count can include a `nextStep` for a task marked `now` matching an open topic.
  A task marked `choose` explicitly reserves that decision and displays as `now`. Marking an exact open
  topic done returns `DECISION_REQUIRED`. Before brief approval or during a decision it returns `NOT_BUILDING`.

### Desktop and persistence

All mutations check the conversation, profile and review number under the registry lock.
A stale click returns `STALE`. The [Build page](../../hermretro-dev-page/references/build-page.md) uses
the `build` RPC with `game?`, `stored` and `review`.

- `plan` reads by game or stored conversation. `plan_cards.detail` returns `continuous`, the pending card in
  `cards[shown]` and the previous selection in `committed` when available. Inactive options need only the
  selected artwork. The response includes current decisions and history without private snapshot paths.
- `answer` saves a whole batch. Each answer is a zero-based option index, custom text or null for delegation.
  `approve` checks the stage and required `pick`. A presentation takes one index per tab. `delegate` hands
  just this decision to the agent. `rest` covers this request through delivery. `preferences` saves a persistent
  `skip` list and increments the revision. Approvals and answers send one message, even during a running turn.
- Ordinary chat leaves the card open. `withdraw` takes it back before sending a revision request.
  `revisit` takes a stage and optional decision index. It can reopen just that choice with its saved options.
  From a proposed brief, `topics` preserves unsent selections. While `backToBrief` is true, revisiting
  the brief restores that draft without approval. Saving a new answer retires the outdated proposal.
  Playtests, artwork and sound need a fresh review of the actual game. Other approvals and files remain intact.
- `plan_choices.py` records current choices by kind and topic, retains 24 prior values and keeps agent notes
  separate. `plan_documents.py` writes the approved brief and decisions on project creation and updates
  `docs/game/GAME-BRIEF.md` only while the marker and directory are intact. Once that file exists,
  `workflow.choices` restores about 1,200 characters of recent decisions, prioritizing user choices over notes.
  Routine edits after delivery include just the latest choice and the path to the brief. Compaction restores
  the longer summary. Bound Guided games keep the selected engine's guide and omit project creation instructions.
- `backend/hermes/stage_context.py` shortens earlier work in the outgoing request only when a settled review
  saves at least half the cost of reading the changed context. Older pixel grids can then become dimensions,
  keeping the questions, effects and palettes. It keeps open reviews, guides, tool descriptions and the
  stored transcript intact. Archived ModRetro playtests keep frames, buttons and recording positions.

### Media and engine rules

- `plan_cards.py` accepts PNGs up to 512 KiB in the project or the tools' frames folder. Options are visually
  distinct at screen size. Cover art must pass `check_cover` and `copied_asset`. Snapshots are named and
  checked by SHA-256 in `.hermretro/plan/`. Art restores check the conversation, game, review, displayed
  version and digest under the writer and registry locks.
- `plan_audio.py` captures `solo` for music and `inGame` for effects with optional solo takes. A restricted
  Node process runs the verified Binjgb player. Reuse depends on ROM and route. The `sound` action checks
  the open review, kind, index, mode and byte offset before serving up to 384 KiB of base64-encoded
  interleaved unsigned stereo at 48 kHz. Approval keeps all cues by default or accepts distinct indices,
  one index, `off` or `auto` per group. Older note alternatives take one index or `off`.
- How a level is played is the engine's own (`Authoring.playing`). A ModRetro reply is long while a recording runs, so
  a Guided GB Studio game plays without one. Guided ModRetro chats can send ordered holds in one
  `emulator_step` with string `inputs`. The worker validates the entire sequence before advancing.
  The single-hold sample count stays off sequences. This keeps repeated presses together when Hermes
  removes duplicate tool calls. A GB Studio game can check a fix in a temporary build that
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
