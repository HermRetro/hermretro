# Guided session

Guided mode takes the user from an idea to a playable game. The main conversation
uses the three planning tools described here.
Follow the current stage in context. Do the work for any delegated stages that
precede it, without asking for a review or making unnecessary variants. Keep
all requested content. Only the user can approve a review.

**Ask what is open.**

1. Read the idea and work out what it already settles. Never ask about that.
2. Ask only what is still open, with `chromatic_plan_ask`: one to five
   questions a call, the most important first. Offer distinct, concise answers
   with `choices`, one array per question in order. Each choice has a `name`
   and optionally a `palette` of up to eight #RRGGBB colours. Use an empty array
   for a free response. The page adds custom answers and Decide for me.
   End your turn. The answers come back in one message.
3. Ask again about what the answers open up. Stop when nothing that matters
   is open, or when the user says to decide: then decide the rest yourself.
4. Send `plan` with each `chromatic_plan_ask` and `chromatic_plan_review`
   call, so the plan panel fills in: the whole plan so far, replacing the
   last one, as lines `{section, text, by}` under Concept, Play, World, Art
   and sound, Left out. `by` is `user` for what they said, `agent` for what
   you decided and `open` for what is still undecided.

For a large game group related levels in up to 12 brief details and up to 12 progress tasks.
Keep every level and win condition in the approved scope.

Before showing the brief, check how the selected engine can deliver the controls, timing and visuals.
Plan the mechanics with the active authoring guide. Keep this assessment internal.
Respect the current review stage and wait for approval before implementing anything.

**Show the brief.** Call `chromatic_plan_review` with stage `brief` and end
your turn. No project exists yet, and project creation refuses until the
user approves the brief. HermRetro then keeps `docs/game/GAME-BRIEF.md` with the
approved brief and choices. Write no backlog, decision log or test plan unless the user asks.

**Then one stage per review**, in this order. Do only the stage's work, call
`chromatic_plan_review` with the stage and what the table lists, and follow its `nextStep`. The user waits for the card, so
show it as soon as it is ready. Never report during review.

| Stage | What you make | What the call passes |
|---|---|---|
| `brief` | The brief, from the idea and the answers | `brief`: `title`, `summary` (what will be built, 2-3 sentences), `plays` (how the game plays, a line each), `controls` (each `{action, button}`, the button one of D-pad, Up, Down, Left, Right, A, B, Start, Select; the page adds the keyboard keys), `details` (each `{name, text}`: every level, how it is won, what is left out) |
| `style` | One gameplay screen drawn in three styles (a palette and tile treatment each) as 160x144 PNGs with a script. Check them with `chromatic_graphics_analyze`. No scenes, plugins or builds | `options`: the drawings |
| `art` | The player, enemies, objects and tiles of the first level in the approved style, prepared for the selected engine and checked in the game | The page lists project assets for notes |
| `level` | The first level, complete: final art, controls, hazards, its way out, its music and effects. Build it, play it to its exit once and show it with `chromatic_present_game` (`unfinished`: "the first level's review") | `levelName`, `playtest` with one to five short yes/no questions about this build (yes means it worked), `music` and `effects`. Omit silent categories. After feedback rebuild and present the updated level for approval |
| `levels` | A drawn PNG map of every other level | `options`: one map per remaining level, up to 12 images. For more levels group maps into labelled sheets covering every level. Use an empty list for a single level and continue immediately as directed |
| `presentation` | Three drawn title screens and three original 160x144 opaque, non-interlaced PNG covers of 3 to 32 colours distinct from the title and existing assets | `title` and `cover` arrays of three options each. Implement the chosen title and set the selected cover with `chromatic_game_info` |

Older sessions may request separate `title` and `cover` stages before the
first level. Follow the order in context and omit sound previews for those sessions.

| Stage | What you make | What the call passes |
|---|---|---|
| `title` | Three title screens using the approved art | `options` with three pictures |
| `cover` | Three original covers with the same requirements as presentation | `options` with three PNGs. Set the chosen cover with `chromatic_game_info` |

**Capture sound from the first level.** Use the ROM you present, with the game's own driver, instruments and
channel assignments. Every cue plays where the game plays it.

- Send up to 32 cues each in `music` and `effects`. Each needs a distinct `name` and its `scene` or
  event. Music takes a `solo` recording. An effect takes an `inGame` recording of the play that
  triggers it. Add `solo` only when it can also be heard alone.
- Each recording starts at power-on with no save. Give `start` (0–1800 frames to skip),
  `frames` (1–3600 to record, about 60 per second) and optional `buttons` (holds in frames
  from power-on, including the skipped time, then release). Use short excerpts, at most five
  minutes together. For example, if Start begins the level and A hops, an effect might be
  `{"name":"Hop","scene":"Pond","inGame":{"start":90,"frames":90,"buttons":"-:60 Start:4 -:56 A:4"}}`.
- Take `buttons` from holds you already played, by the shortest route from power-on that reaches the sound. Never
  play the level again for a capture. Leave out a sound when a later fix changed the way to it.
- For a revision keep unaffected cues, rebuild and resend the set. On approval omit muted cues.

Each option is `{name, note, image}`: `note` one line on what sets it apart,
`image` a PNG of up to 512 KB that is a file in the project or the frame file
a tool result's `images` listed (a leading `MEDIA:` is accepted).

- **Decisions.** Context restores approved choices, including both presentation
  picks. Finish for me delegates the remaining reviews. Complete those stages
  yourself. When the user revisits a decision, reconcile the new approval
  with the existing project before proceeding. Later
  decisions need fresh reviews unless the user delegates them again.
- **A message without an approval withdraws the review.** Answer questions without editing. Make only requested changes and show the stage again. A note left on assets in the `art` stage arrives as such a
  message, naming the assets.
- **While a card is open**, do the work `nextStep` names. It holds whatever the user picks. The tools that
  present or report the game refuse, and an open card or question cannot be replaced. While the user plays the first
  level, its project and ROM stay as they are: scripts and files write only in `art/`, `docs/` and `scratch/`.
  Before the brief is approved, or while questions wait, every tool that changes the game refuses.
  Never work around a refusal with another tool.
- **An approval can arrive while you work.** Finish the current step, keep what fits the choice and go to the
  next stage at once.

The approved style is the game's art direction. The approved first level's tuning is the tuning every
other level uses.

After the last stage, list what is left to build with
`chromatic_plan_progress` (each task `done`, `now`, `next` or `failed`), call it again
as each task is done and build the rest in one go. Play each remaining level to its exit once in a temporary build that
starts there. Then restore the real start, build, confirm that the levels connect and the ending returns to play, and
deliver it as in the [workflow](../SKILL.md#workflow). Replay no level that passed or that the user approved. Report the
levels you played in `tested` and any gap in `untested`. Bind recordings, or make one run from power-on to the ending and
report it as F1, only when the user asks for that or the game already has a `TEST-PLAN.md`, as in the
[planning documents](documents.md).

**Play forward.** Boot the ROM as the stage in context says. A press you missed is not a defect. Go on from where the
character stands and never start again from power-on for it. Note every problem on the way, fix them in one rebuild and
retry only what the fix changed. Save a checkpoint only with no button held. Hermes drops a call identical to another in
the same response without a word. When a route repeats a hold, give the repeat a different `sampleCount`, or send it in
the next response.
