# Planning session

A game started with Plan first on the Build page is planned with the user in
a session the page draws: your questions, a plan panel, then seven review
stages, one card each, that only the user approves. Your context says each
turn where the session is. Three tools drive it, from the main conversation
only ([their cards](../../game-development/references/tools/handing-over.md)).

**Ask what is open.**

1. Read the idea and work out what it already settles. Never ask about that.
2. Ask only what is still open, with `chromatic_plan_ask`: one to five
   questions a call, the most important first, each a single open sentence
   about this game. The page shows them one at a time with a box the user
   types into, so give no choices and no examples that read as options. End
   your turn: every answer comes back in one message.
3. Ask again about what the answers open up. Stop when nothing that matters
   is open, or when the user says to decide: then decide the rest yourself.
4. Send `plan` with each `chromatic_plan_ask` and `chromatic_plan_review`
   call, so the plan panel fills in: the whole plan so far, replacing the
   last one, as lines `{section, text, by}` under Concept, Play, World, Art
   and sound, Left out. `by` is `user` for what they said, `agent` for what
   you decided and `open` for what is still undecided.

**Show the brief.** Call `chromatic_plan_review` with stage `brief` and end
your turn. No project exists yet, and project creation refuses until the
user approves the brief. Once they do, create the project and write
`GAME-BRIEF.md` (with the approval), `BACKLOG.md` and `TEST-PLAN.md` as in the [workflow](../SKILL.md#workflow).

**Then one stage per review**, in this order. Do the stage's work, call
`chromatic_plan_review` with the stage and what the table lists, and end
your turn with no build report.

| Stage | What you make | What the call passes |
|---|---|---|
| `brief` | The brief, from the idea and the answers | `brief`: `title`, `summary` (what will be built, 2-3 sentences), `plays` (how the game plays, a line each), `controls` (each `{action, button}`, the button one of D-pad, Up, Down, Left, Right, A, B, Start, Select; the page adds the keyboard keys), `details` (each `{name, text}`: every level, how it is won, what is left out) |
| `style` | One real gameplay screen, built for the selected engine and captured from the running game in three styles (a palette and tile treatment each) | `options`: the captures |
| `art` | The real player, enemies, objects and tiles in the approved style, imported with `chromatic_asset_import` for GB Studio. For C draw PNGs in `assets/sprites/` and `assets/backgrounds/` and convert with `chromatic_graphics_to_c` | Nothing: the page lists the project's assets, and the user can leave a note on any of them |
| `title` | The title screen built three ways with the approved art, each captured from the running game | `options`: the captures |
| `cover` | Three original 160x144 opaque, non-interlaced PNG covers of 3 to 32 colours, distinct from the title and existing assets | `options`: the covers. Set the approved one with `chromatic_game_info` |
| `level` | The first level, complete: final art, controls, hazards, its way out. Build it, play it yourself and show it with `chromatic_present_game` (`unfinished`: "the first level's review") | `tuning`: the numbers that set its feel (speed, clock, counts), each `{name, value}` |
| `levels` | A layout of every other level, rendered with `chromatic_graphics_preview_scene` for GB Studio. For C capture the running level or draw its map as a PNG | `options`: one picture per level; an empty list when the game has one level |

Each option is `{name, note, image}`: `note` one line on what sets it apart,
`image` a PNG of up to 512 KB that is a file in the project or the frame file
a tool result's `images` listed (a leading `MEDIA:` is accepted).

Only the Build page can approve a review. A regular message withdraws the card. Address feedback
and resubmit. Skip the rest removes the remaining pauses. Keep doing the work in the returned order.
Use `chromatic_work_status` to recover the actual choices, tuning and current revision. Use the selected
cover file with `chromatic_game_info`. A first-level demonstration is always an unfinished preview.

For legacy planning sessions only, follow the conversation's instructions about `chromatic_plan_progress`.
