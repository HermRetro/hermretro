# Build

New Game shows the configured profile and locally installed engines in `new-game/engine-picker.jsx`. The workspace draft retains the exact local release and Build records it before sending the first prompt.

**Shows:** one game, one conversation with the agent (`build-page.js`): the game switcher, the Builds menu and
Contributions in the header (`header/`), the transcript (`transcript/`), the message box (`composer/`), the player popup
launched from the reply (`player/`), the art popup (`viewer/`), the image cache (`assets/`), a helper's chat beside the
conversation (`helper-panel/`) and the `platformer` background behind New Game (`page/backgrounds/platformer/`, shown with `jsx(Background, { id: 'platformer' })`) with the shelf of games being worked on standing on its floor (`new-game/cart-shelf.js`) and the form as frosted glass over it (`new-game/`, styled in `build.css.js`). `chat/` holds the conversations, the gateway events,
the actions and the hook that ties the selected game to its conversation (`chat/use-build-conversation.js`). While the hermretro profile is missing it shows `studio-needed.js` instead (the choice is the page's
`Page`, `build-entry.js`). Descriptor: `index.js` (padding `build`, no footer, its stylesheet last). Its games are the `games` RPC's game
objects ([the game object](../../../.agents/skills/hermretro-dev-architecture/references/game-data.md#the-game-object)). A game's conversation is
`BUILD_CHATS.get()[game.session.storedId]` (`chat/store.js`, inside this page); its `busy` is true while a turn runs.
If the library read fails, the page shows the error and keeps the current selection (`chat/selection.js`) and any cached
games or conversations. The page also keeps a selected game listed as unavailable by the shelf. A successful
read confirming removal returns the page to New Game.

Before creating a conversation, New Game and the first edit of an existing game call `build` with
`action: "prepare"`. Hermes temporarily withdraws tools while installing default plugins. Its installer
can serve multiple profiles. The gateway worker waits up to 30 seconds for an active pass, without
holding the library lock. A timeout leaves the draft editable. After a wait, check the selected provider
and model against a new studio catalog before creating the session. Opening or reconnecting a saved
conversation also waits before resuming it, keeping its existing model. Attached chats and status checks
skip the wait. This cannot prevent a manual reload or a new install that starts after the check.

New games start in **Build it**. The private `guided` flag enables the mode picker in setup and on New Game,
and the First step setting. When the flag is off, a remembered Guided preference or draft cannot start
a Guided conversation. The draft text, preference and existing Guided conversations are preserved.

In a fresh ModRetro **Build it** draft, `new-game/rom-picker.jsx` accepts one .gb or .gbc file up to 8 MiB.
The selection stays in memory until the first message. After the studio reserves the conversation,
`chat/rom.js` transfers the bytes through `game_inspect` in 192 KiB chunks. The model receives a
read-only inspection handle for this conversation. Switching to Guided or another engine clears
the selection. A failed transfer or definite refusal leaves the draft ready to retry in a fresh session.
A missing acknowledgement keeps the same conversation, submission ID and inspection handle.

`player/use-inline-player.js` refreshes the launch card when the selected game has a new presentation and its
conversation is idle. A New Game conversation can receive its first presentation before the library lists
its game. The shell keeps pending presentations and the open or closed player choice through a backend
reconnect. Switching games closes the player and skips earlier presentations, including delayed lookup
results. Build keeps the current game visible while the backend timestamps the switch, then compares both
live and saved presentations with that time. A new conversation keeps its own presentations through
acknowledgement and project binding, including when the time lookup fails. Leaving Build ends the visit.
The transcript and empty conversation each place the player in their own layout.
Reported turns fold the work into Activity. Details holds build metadata, counts and evidence.
Failed or blocked checks and unfinished builds stay visible. The cartridge’s Play Test button opens the player with questions to the right or below a narrow screen.
With no questions left it shows Play. Controls sit below the game. Switching between Play Test and
Free play keeps the same frame running. The Playtest setting can start the popup in Free play.
For a current, playing build with no shelf artwork, the inline player shares the Emulator's title screen
capture. To save a frame, the playing turn's completed presentation must match the game and timestamp
on the shelf and any live or recovered presentation. Requested previews, unfinished reports, status
reads and missing tool history still allow playback without saving art. The local thumbnail leaves the
project cover and publishing checks untouched.

**Tabs:** none (its areas are subfolders, not tabs).

**Events:** emits none. Listens to `games.coverRequested` (queues the cover draft in the game's message box,
not sent) and `emulator.presented` (refreshes the presented game in its conversation). The Games cover action separately opens the game
with `shell.go('build', game.id)`.

**Slots:** declares `build.gameActions` for the selected game's header. Games contributes Share there. Fix in Chat appends the selected game's findings to its unsent draft. The user chooses when to send it.
Its Publish tab follows the same Discover setting as Share on Games.

**Exposes** (`index.js`): `isBuildSession(runtimeId)` and `buildShowing()`, for the Emulator page's tab beside the chat.
(Tool-result helpers `toolResultObject` and `unwrapCalls` live in `#core/tool-results.js`.)

**Starts with the plugin** (`register`): `watchBuildChats(ctx)`, the gateway listeners that keep a conversation
streaming while the page is closed, and `registerDrafts(ctx)`, which restores the saved new game preference.
Replacing the listeners preserves queued tokens, open-request checks and the retained profile connection.
Final disposal cancels queued renders and prompt timers and releases each connection, including handles
still being acquired. Replies from those checks cannot update the chat, apply held model choices or
restart polling after disposal. Disposal also detaches live sessions and invalidates pending opens.
Selecting a conversation again retains its current studio route and reloads the transcript.
Status checks back off on a lost connection. If a turn finished offline, Build reads its history
before releasing the next queued reply. An unfinished compiler step has an unknown outcome until
Hermes supplies a result. A successful presentation can still show a playable copy. A failed
submission stays available for retry with its attachments. Only an attached running turn can show
prompt controls, and a fresh check restores questions and approvals that are still open.
`transcript/step-words.js` reads backend tool labels and hidden steps from `#core/tool-words.js`. Change
`Tool.step_words` on the backend declaration and run `node tools/bundle/bundle.mjs` to update it.

Build and Benchmark share `ModelBrowser`, starred models, provider logos and the model catalog in `page/areas/models/`.
Build asks the studio for its current models on return to the window or opening the picker. A new session
requires an available model in the latest studio response. Existing conversations wait for their own session
catalog. Once the verified library identifies the conversation, its local draft can be edited during resume.
Send and attachments wait for the conversation to attach.
The Benchmark page also draws a run's chat with the chat's own parts (`historyItems`, whose steps keep `sent`, `returned`
and `call`; `deriveTurns`, `turnParts`, `Worked`, `TraceRow`, `Said`, `StepRow`, `AgentText`) and switches its readings
with `radioProps` from `#shared/ui/arrow-keys.js`.

**Shared modules** `#areas/games/cartridge.js` and `#areas/games/model.js` (game states, and the `Cartridge` of the New Game shelf), `#areas/setup/index.js` (creating the studio
profile).

**Kept while the page lives** (in memory, `#shared/ui/kept-state.js` and `transcript/reading-place.js`): each
conversation's unsent draft and attachments (they never follow into another conversation), the traces its reader
opened or folded, and the turn that was at the top of their view when they left it anywhere but its end. A stored conversation not attached yet shows "Opening the conversation…" from its first frame. A
turn's key is its place among the turns (`deriveTurns`). A trace that opens or closes in view moves
(`transcript/fold-body.js`); one already there when its turn is drawn does not.

**Drafts.** Build restores the selection and New Game idea once setup identifies the studio.
During first-run preparation the same New Game composer accepts local edits. Its setup controls show profile progress and then the studio model picker. Sending and attaching a ROM wait for the connected Build page.
A workspace follows the connection, studio profile, installation and setup session through tool repairs.
`composer/draft.js` stores up to 20 unsent messages of up to 32,768 UTF-16 code units each in
`buildDrafts`. Saved drafts include bounded attachment references. Thumbnails, files, longer edits and
game drafts without a stable game identity stay in memory. Binding moves an edit from its game to
its conversation. The transcript taking a message clears only that edit. The `buildDelivery` record
keeps the original prompt and submission ID for manual retry until Hermes confirms receipt.

During a turn the composer saves replies in `buildQueue` for this connection, workspace and conversation
(`chat/queue.js`). **Send now** delivers one as a follow-up. The queue listener in `chat/send-queued.js`
sends the others in order when idle, including after switching games or reopening a saved conversation.
Local unsent replies can be edited, moved or removed. Only attachment references go into storage.
A separate `buildQueueEdit` record restores an open editor after reload. The original reply waits
until Save (Ctrl/Cmd+Enter) or Cancel (Escape). If the turn ended while editing, the queue stays
paused until Resume queue. Dismissing a failed submit also leaves later messages paused.
A model cost confirmation belongs to that selection. Choosing another model discards the old
question. Canceling a model switch leaves queued replies paused.
Stop pauses local replies before requesting
`session.interrupt` with `hold_queue`. Resume queue releases a Hermes hold through `prompt.resume_queue`
before resuming local delivery. Messages already held by Hermes stay in its queue.

**Playtest feedback.** The checklist records the played build's identity, conversation and studio. A
reused build number cannot inherit another version's checkmarks. Earlier unresolved reports in
the same conversation return as rechecks. Unverified legacy answers stay out of the checklist.
Only accepted feedback updates checkmarks. A failed local read or write leaves existing history alone.
The agent receives the test plan ID alongside a custom question. Answers sharing an identical screenshot
refer to one file by item number. Annotations share the build and frame details when the message is sent,
so removing the first mark leaves the others in context.

**Page state** (`shell.ctx.storage`, [Adding to the page](../../../.agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page)): `buildSelected`, `buildModel` (the model, effort and Fast new chats start on, shared live with the Settings menu's Build tab through `useDraftPick`), `buildModelStars`, `buildNewGame` (the New Game draft), `buildStartWith` (`build` or `plan`, how New Game starts, set in the Build tab), `modelCatalogs` (the models each gateway last settled on, the Benchmark page's too), `inlinePlayer` (read and changed live by the Settings menu's Player tab too, through `usePlayerPrefs`) and `playtest`.

**Tests:** `tests/page/pages/build/page-build.test.mjs` (New Game, streamed conversation, selection, redirects and the shelf),
`tests/page/pages/build/chat/page-build-rom.test.mjs` and `tests/page/pages/build/chat/rom.test.mjs` (ROM selection, transfer, retry, connection changes and history),
`tests/page/pages/build/transcript/page-build-queue.test.mjs` (Send now, recovery and automatic delivery),
`tests/page/pages/build/transcript/page-build-reliability.test.mjs` (Stop, queue editing, resume and late receipts),
`tests/page/pages/build/transcript/page-build-transcript.test.mjs` (traces, media, far turns, interrupted conversations, reattach and unfinished turns),
`tests/page/pages/build/transcript/build-transcript-unit.test.mjs` (call history, traces, turn keys and steps),
`tests/page/pages/build/transcript/build-thought.test.mjs` (a thought's two lines and its fold),
`tests/page/pages/build/player/page-build-inline-player.test.mjs` (playing builds and keyboard focus),
`tests/page/pages/build/player/page-build-feedback.test.mjs` (guided feedback, game controls and frame pins),
`tests/page/pages/build/player/page-build-player-flow.test.mjs` (presentations, binding, reconnects, game switches, speed, saves and artwork),
`tests/page/pages/build/page-build-models.test.mjs` (model picker, routing, fallbacks, gateway switching, selected providers and logos),
`tests/page/pages/build/page-build-plan.test.mjs` (Guided mode, cards, switching, contributions and plugin install),
`tests/page/pages/build/page-build-history.test.mjs` (Builds menu, missing and unbound snapshots, history restores and Undo redraw),
`tests/page/pages/build/page-build-viewer.test.mjs` (art popup, asking for changes, Guided mode Art card and report images),
`tests/page/areas/models/build-model-player-unit.test.mjs` (model catalog reads and player frame helpers),
`tests/page/app/page-shell-return.test.mjs` (model/provider recovery and live reopen),
`tests/page/areas/setup/first-run/page-first-run-models.test.mjs` (first-edit sign-out and catalog retries),
`tests/page/areas/setup/page-setup.test.mjs` and `tests/page/pages/build/shared-drafts.test.mjs` (setup handoff, drafts and provider notices),
`tests/page/app/registry.test.mjs` (its listeners), `tests/page/backgrounds/platformer/platformer-run.test.mjs` (the New Game form over the platformer),
`tests/page/pages/build/cart-shelf.test.mjs` (the New Game shelf),
`tests/page/pages/build/build-helpers.test.mjs`, `tests/page/pages/build/build-helpers-unit.test.mjs` and `tests/page/pages/build/page-build-helpers.test.mjs` (helpers, their panel, reports and completion rows).

## Helpers

When the agent hands tasks to helpers (Hermes's `delegate_task` sub-agents), the turn shows one row for all its spawns
instead of their steps (approved mockups A1-A4): their faces (each its provider's logo, `transcript/helpers/helper-provider.js`: the chat's provider for a helper on the chat's model, else the one connected provider offering its model, else its maker by name, else a robot) with status dots, "N helpers", "2 working · 1 finished" and the time,
opening to one row per helper (one helper is just its row) with its title (its goal), one line (what it is doing, its
result once settled), Working / Finished / Failed / Stopped and its time; hovering one shows its card (model, time,
latest output). "Waiting on N helpers" with Stop shows while the agent waits on them; a settled group fades until
hovered. Clicking a helper opens its own chat in a column beside the Build chat (`helper-panel/helper-panel.js`, the `.cs-b`
grid's second column; its left edge drags or arrow-keys its width, kept in the page's storage for every helper and game, between 320 px and what leaves the chat 420 px, a double-click restoring the default: `helper-panel/helper-width.js`): its task, its steps and replies drawn with the chat's own `StepRow` and `AgentText`, Stop and
Back to chat. The gateway's completion message (`display_kind: async_delegation_complete`) opens its turn as a
"Helper finished" row, from history and live, and never waits as a queued message: a row without a kind (a queued
one, an old stored one) is read as one only by Hermes's own completion text, and a queued one's turn says by its kind
what it was.

| Part | Where |
|---|---|
| Helpers per conversation (`chat.helpers`, by subagent id): `subagent.*` events (`HELPER_EVENTS`, in `BUILD_EVENTS`), the `subagent.list` roster, a spawn's result, the completion message | `chat/helpers.js` (pure), folded by `chat/reducer.js` |
| The roster (only when a stored spawn may still run: its step runs, or a task it started has no completion yet), Stop (`subagent.interrupt`), a helper's transcript (`session.transcript` with `subagent_id`) | `chat/helper-actions.js` |
| Which helper's panel is open (`BUILD_HELPER_PANEL`: its subagent id, else its origin: the spawn's delegation id or the gateway's id for its call, its task index and goal). `findHelper` resolves it to one row (the row with that id; else the one row of that origin; else none, and the panel closes), so a reconnect or Hermes trimming older history never shows or stops another helper; the row's highlight, the panel, its Stop and the completion row's opener all use that row | `chat/store.js`, `transcript/helpers/helper-groups.js` |
| A turn's group (each spawn's helpers keyed by its step, oldest spawn first; live state, completions by delegation or unit id, result, refusals; a live helper joins the newest spawn that matches it, by the id a spawn named it with, never a refused task); a spawn nothing is known about keeps its step row | `transcript/helpers/helper-groups.js` |
| The group, row, card, completion row, waiting line and their words | `transcript/helpers/` (`transcript/transcript.css.js`) |
| The panel, one per helper: its transcript read again every few seconds while it works (a failed read too; only a Hermes without the read stops it), from the start after a reconnect | `helper-panel/helper-panel.js` (`transcript/transcript.css.js`) |
| Its replies and steps in runs, drawn as the Build chat draws them | `transcript/work-blocks.js` |

Every one of these calls failing (an older Hermes) leaves today's step row and no panel transcript.

## The art popup

| Part | File |
|---|---|
| The dialog, the piece shown, its views and keys | `viewer/asset-popup.js` (opened through `OpenAsset`, `viewer/stage.js`; `build-page.js` draws it over `.cs-b-body`) |
| The pieces and a sprite's states | `viewer/pieces.js`, `viewer/piece-list.js` |
| The stage: zoom, pan, arrows, sprite frame, the working overlay | `viewer/stage.js` |
| Playback, note and key-hint bars; On a background, In game | `viewer/bars.js`, `viewer/on-background.js`, `viewer/in-game.js`, `viewer/popup-keys.js` |

It focuses the dialog on open and returns focus to the opening button on close when the button is still present.
`viewer/in-game.js` requests the background and actor images for the selected scene when its canvas is shown.

## The Guided session

A Guided game (a game or a pending conversation whose row has `stages`) is drawn as a Guided session by
`plan/plan-session.js` `usePlanSession`, which `build-page.js` calls once; every other game gets `null` from it and
the usual chat. It reads the session with the `build` RPC's `plan` action (again whenever the turn starts, ends or
gains a step, including emulator input that can open a playtest). New `live` sessions begin with project creation and take one decision at a time.
Game design can reserve or delegate topics while the agent works, or pause decisions for the request.
Earlier `continuous` sessions retain their initial brief and reviews. Both support edits on finished games. The page saves one batch of answers with `answer` or settles a review with `approve`,
then sends one chat reply. Asking for advice leaves the card open. Request changes calls `withdraw` before sending.
`plan/topics.jsx` keeps topic selection local until approval or a revisit. The build card shows the remaining
choices in `openTopics`. Ask now uses the chat's existing steering queue. The choice deck identifies the
current question with `subjects`, and sends one reply for the batch.
When a pending conversation acquires its project, the plan reloads from the new target.
The same conversation and review keep the choice card mounted, including any unsent picks.

In an active game the shell fills the available panel. The two headers and the composer sit outside
the scrolling transcript. `plan/examples/choice-deck.jsx` keeps one set of picks across Compare, Focus
and Round. Short panels open on a single question. `illustration.jsx` displays game images, frames,
exact text or a typeset name. Title labels follow the player's input locally. `brief-choices.jsx` links
each answer back to its saved options. Back restores the proposed brief without sending a prompt.
`plan/examples/playback.js` decodes each sheet once. A single local clock
advances every clip and its frame labels together. Reduced motion starts paused. Folding stops playback. A damaged snapshot offers
Refresh choices. Custom answers, navigation and replay stay local. `plan/choice-reply.js` sends the picks in order.
The original form remains available for questions saved without choices.
When `trySample` is set, the same card opens the inline player. The user's picks stay with the card.

| Part | File | Where it goes |
|---|---|---|
| Guided controls, Show work and Game design | `plan/plan-view.js`, `plan/game-design.jsx` | header and beside the chat (`.cs-b-plan`) |
| Questions with choices, custom answers and delegation | `plan/guided-questions.jsx`, `plan/examples/` | end of transcript, above the composer |
| Inline cards, sound and Finish for me | `plan/guided-review.jsx`, `plan/plan-cards.js` and `plan/sound.jsx` | end of transcript (`PlanView.tail`) |
| Current decisions, history, revisit and preferences | `plan/decisions.jsx` | Decisions in the header and design sheet |
| The Art card: its rail, a sprite's row of animations, a tile | `plan/art-card.js` | inside the stage's card |
| Progress, recovery and delivery | `plan/guided-build.jsx` | the end of the transcript |

`PlanView` (`plan/plan-view.js`) is the context the transcript and the player read. `PlanQuiet` hides each finished turn's
Worked section until Show work and starts the running turn's folded, `tail` is drawn after the last turn, and only older sessions use `aside` for tuning.
A Guided test build has a compact invitation in the chat. Its player opens in a dialog and uses the level's
yes/no questions before a report exists. Feedback, including captured pins, returns to the same conversation.
Only a delivered game gets the cartridge and game actions. Sound studio keeps a selection per cue in a standalone review or a playtest.
`plan/sound-preview.js` plays the captured stereo samples, with Solo and In game takes for effects.
Changing the mix restarts a playing cue. Switching tabs or leaving the review closes its audio context.
The chat summaries, visual design sheet and player invitation use `plan/studio.css.js`. Styles: `plan/plan.css.js` (`.cs-b-pm-*` and Art card).

`chat/tool-markup.js` hides provider tool markup in assistant text and thoughts, including restored turns.
For a missing Guided question or review, `plan/guided-recovery.jsx` waits for an idle chat and a fresh
session lookup before requesting the card once. Restored failures and failed retries offer Try again.
The original conversation stays in Hermes.

Sessions predating grouped presentation keep their original review sequence and composer controls until delivery.
New Guided reviews use `plan/guided.css.js` and keep the chat composer available. The Art card opens
the viewer inline, with `viewer/compare-versions.jsx` when a previous image is available.

The Art card (approved mockups N1 + N2, `chromatic-studio-mockups/art-many`) has a rail (All, Sprites, Backgrounds,
Interface, New, Noted, each with its count; New is a piece changed since the user's last message, Noted one with a
Guided note) beside its pieces, which scroll inside a card of fixed height. A sprite is a row of its animations (the
popup's states), playing, read from its `asset_info` only once the row comes near view; Backgrounds and Interface
are tiles. A piece opens the art popup on it, an animation on that state (the open request's `state`).

## The header

`build-page.js` builds the header (`header.cs-b-head`) from these parts (and a Discard button for a game not made yet):

| Part | File | Classes |
|---|---|---|
| The game's title and the game switcher (its menu of games, the library view, the right-click menu, and the "N needs you" / "N working" / new-reply marks for other games) | `header/switcher.js` `BuildSwitcher` (`switcherEntries` gives its rows) | `.cs-b-sw*`, `.cs-b-ctx`, `.cs-b-needs`, `.cs-b-others`, `.cs-b-otherdot` |
| The status pill (working, up to date, edited since a build, failed, outcome unknown, no builds yet) | `header/builds-menu.js` `BuildPill` | `.cs-b-pill*` |
| The Builds menu (Show, Preview, Restore and Undo restore) | `header/builds-menu.js` `BuildsMenu` and `header/build-history.jsx` `BuildHistory` | `.cs-b-brow*`, `.cs-b-sw-pop.cs-b-builds` |

Their styles are in `build.css.js` (`HEADER_CSS`; narrow-window and reduced-motion changes in
`BUILD_RESPONSIVE_CSS`); the header row itself, `.cs-b-head`, is in `transcript/transcript.css.js`.
`build-page.js` is near the size limit (`tests/repo/test_layout.py`: a warning above 400 lines, a failure above 600),
so a new header part goes in its own file in `header/`, with a row in the table above.

`snapshotLookup` (`header/build-snapshots.js`) indexes ROM builds once per listing by the result's `buildRef`. When the compact
transcript omits the result body, it requires the call ID and exact tool-result timestamp confirmed
by the `builds` RPC for the bound conversation. A later single-file probe in the same turn leaves
the confirmed game build and its restore point in place. A turn containing only probes shows the
last attempt without a restore point. Compact ROM results without that evidence
show an unknown outcome. A raw validation error from a single wrapped tool call is paired with that step by
its outer call ID. When Hermes rejects a batch, the trace shows the error once on its first visible
step. Each member keeps its failed state for build history. Optimistic follow-ups in a running turn share the original request's work and build.
Dated rows include other chats' saved builds and before-restore backups. Current compares the ready game's
ROM digest and file revision. The closed header checks one reference. The open menu initially mounts
up to 24 rows, reserving room for dated copies and the latest Undo restore. Show more expands each
group independently. Arrow keys, Home and End move between actions. Escape steps back from a preview
or cancels confirmation before closing the menu. `header/build-preview.js` releases its guest when
closed, on a timeout or mismatch, or when a cancelled request eventually answers.
`header/build-restore.js` requests a comparison when selecting Restore or Undo restore. Confirmation
sends the comparison back to detect intervening edits. A complete restore requests a rebuild.
Retry rebuild resends only that request. An incomplete restore reports the backup time.

## Adding a tab here

The page has no tabs yet, so its current content becomes the first: a tab `main` labelled Chat whose `Page` is the
page's own (`build-entry.js`; the id `chat` is taken by the conversations folder `chat/`). After that, make a folder `page/pages/build/<tab>/` with an `index.js` exporting `{ id, label, Page }` (plus `events`,
`listens`, `slots`, `contributes`, `css` as a page has), then list it in `tabs: [...]` of
`page/pages/build/index.js`. The shell draws the tab bar and remembers the chosen tab
(`app/page-view.js`); `Page({ shell })` gets the same `shell` as the page. Full steps:
[Adding to the page](../../../.agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page).

## Contributions

For downloaded source, `header/contributions.jsx` shows current reviews and unread feedback in the game's single
transcript. The header opens Contributions with active PRs, local changes, merged History and separately
closed PRs. The page reads local state on reconnect and after turns. The studio handles GitHub checks and
recovery even when this page is away. Confirmation and isolated test builds use the shared job tracker.
