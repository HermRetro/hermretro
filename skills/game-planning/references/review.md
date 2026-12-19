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
Keep every level and win condition in the approved scope and the project's backlog.

Before showing the brief, check how the selected engine can deliver the controls, timing and visuals.
Plan the mechanics with the active authoring guide. Keep this assessment internal.
Respect the current review stage and wait for approval before implementing anything.

**Show the brief.** Call `chromatic_plan_review` with stage `brief` and end
your turn. No project exists yet, and project creation refuses until the
user approves the brief. Once they do, create the project and write
`GAME-BRIEF.md` (with the approval), `BACKLOG.md` and `TEST-PLAN.md` as in the [workflow](../SKILL.md#workflow).

**Then one stage per review**, in this order. Do the stage's work, call
`chromatic_plan_review` with the stage and what the table lists, and follow its `nextStep`. Stop when the user has a card. Never report during review.

| Stage | What you make | What the call passes |
|---|---|---|
| `brief` | The brief, from the idea and the answers | `brief`: `title`, `summary` (what will be built, 2-3 sentences), `plays` (how the game plays, a line each), `controls` (each `{action, button}`, the button one of D-pad, Up, Down, Left, Right, A, B, Start, Select; the page adds the keyboard keys), `details` (each `{name, text}`: every level, how it is won, what is left out) |
| `style` | One real gameplay screen, built for the selected engine and captured from the running game in three styles (a palette and tile treatment each) | `options`: the captures |
| `art` | The real player, enemies, objects and tiles in the approved style, prepared for the selected engine and checked in the game | The page lists project assets for notes. Include every planned track in `music` and every in-game cue in `effects`. Omit silent categories. |
| `level` | The first level, complete: final art, controls, hazards, its way out. Build it, play it yourself and show it with `chromatic_present_game` (`unfinished`: "the first level's review") | `levelName` and `playtest` with one to five short yes/no questions about this build. Yes means it worked. After feedback rebuild and present the updated level for approval. |
| `levels` | A layout of every other level, shown with a preview, a capture of the running level or a drawn PNG map | `options`: one map per remaining level, up to 12 images. For more levels group maps into labelled sheets covering every level. Use an empty list for a single level and continue immediately as directed |
| `presentation` | Three title screens captured in game and three original 160x144 opaque, non-interlaced PNG covers of 3 to 32 colours distinct from the title and existing assets | `title` and `cover` arrays of three options each. Implement the chosen title and set the selected cover with `chromatic_game_info` |

Older sessions may request separate `title` and `cover` stages before the
first level. Follow the order in context and omit sound previews for those sessions.

| Stage | What you make | What the call passes |
|---|---|---|
| `title` | Three title screens using the approved art | `options` with three game captures |
| `cover` | Three original covers with the same requirements as presentation | `options` with three PNGs. Set the chosen cover with `chromatic_game_info` |

**Capture sound during art.** Write the actual music and effects now, using the game's own driver,
instruments and channel assignments. Build with `chromatic_rom_build` before the review. Use the
same ROM for all cues. If a scene isn't playable yet, add a temporary sequence or button triggers
that call its real playback routines. Keep preview triggers out of presented builds.

- Send up to 32 cues each in `music` and `effects`. Each needs a distinct `name`, its `scene` or
  event and a `solo` recording. For effects also send `inGame`. Trigger the same effect alone
  and over its scene music, allowing a little music before and after it. In a silent game
  the two can match. Preserve the real channel interruptions. Never mix the recordings yourself.
- Each recording starts at power-on with no save. Give `start` (0–1800 frames to skip),
  `frames` (1–3600 to record, about 60 per second) and optional `buttons` (holds in frames
  from power-on, including the skipped time, then release). Use short excerpts, at most five
  minutes together. Verify timing with the emulator. For example, if A triggers a hop and Start
  starts the music, an effect might be
  `{"name":"Hop","scene":"Pond","solo":{"start":117,"frames":40,"buttons":"-:120 A:4"},"inGame":{"start":90,"frames":90,"buttons":"-:60 Start:4 -:56 A:4"}}`.
- For a revision keep unaffected cues, rebuild and resend the set. On approval retain the exact
  assets and playback routines, bind them to the approved events, remove preview-only triggers
  and omit muted cues. Verify those events again in the playable build. No separate sound stage.

Each option is `{name, note, image}`: `note` one line on what sets it apart,
`image` a PNG of up to 512 KB that is a file in the project or the frame file
a tool result's `images` listed (a leading `MEDIA:` is accepted).

- **Decisions.** Context restores approved choices, including both presentation
  picks. Finish for me delegates the remaining reviews. Complete those stages
  yourself. When the user revisits a decision, reconcile the new approval
  with the existing project, brief and backlog before proceeding. Later
  decisions need fresh reviews unless the user delegates them again.
- **A message without an approval withdraws the review.** Answer questions without editing. Make only requested changes and show the stage again. A note left on assets in the `art` stage arrives as such a
  message, naming the assets.
- **While the user has not answered**, your questions or a shown stage, the
  tools that change the game refuse (including file writes and project scripts), and the build report refuses until every
  stage is approved or delegated. Never work around a refusal with another tool or by
  writing project files yourself.

Write each approval into the brief (stage, date, brief revision) and each
change the user asked for into `DECISIONS.md`. The approved style is the
brief's art direction; the approved first level's tuning is the tuning every
other level uses.

After the last stage, list what is left to build with
`chromatic_plan_progress` (each task `done`, `now`, `next` or `failed`), call it again
as each task is done, build the rest in one go and deliver it as in the [workflow](../SKILL.md#workflow).
