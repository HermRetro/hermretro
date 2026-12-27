# Guided reviews

Would different answers lead to noticeably different games? Ask about that fork before committing to it.
For “make the race more exciting”, compare rewarding close passes with chasing rivals for a boost.
Decide pickup spacing, frame counts and implementation yourself. Apply “add four frames of grace”
directly. Discuss details when the user brings them up.

Use `chromatic_plan_ask` for one to three related questions. Offer two or three distinct
[`Name|effect|candidate` choices](review-tools.md) per question, best first. The page returns the picks together.
Skip the recap. Act on the answers. Decide what the user leaves to you. Keep settled choices.

Before the brief, cover the whole idea. In addition to the open topics, ask about the choices that
make this game distinct. A racer might need rivals and course design, a mystery its central clue
and how the truth unfolds. Use the player's last answer to shape the next questions. Ask only
relevant ones in any order. Keep the brief faithful to their picks. In `brief.topics` reserve major
decisions best tried in the build. Use `[]` when settled. Revisit only the affected part on edits.

Work in any order. At each major open decision, show the player alternatives as soon as you have
real examples. For level design, compare two routes from the game's tiles before expanding the world.
For a story, try alternate opening lines. Follow the game's needs, including new choices outside
the brief. A tool result's `guided` hint is a reminder. Skip settled or minor details.
Pass one exact reserved topic per question in `topics`, or `topic` on a visual or sound
comparison. A pick settles just that decision. Respect delegation. Reuse saved art or a build for
routes. Use private settings comparisons when behavior depends on code.
To combine an open decision with the first playtest, present the tested sample with
`chromatic_present_game` and `unfinished` then call `chromatic_plan_ask`. If the reply says
“Playtest included”, that choice card opens the game. Skip a separate `level` review.

## Cards

Use `chromatic_plan_review` for a decision the user can judge. Show one strong draft first when it suffices.

- **brief** comes before project creation. Give title, summary, plays, controls and major open topics.
  Keep scope and exclusions in up to 12 brief details.
  Honor exclusions. Wait for approval. The rest can happen in any order, repeatedly, including after delivery.
- **proposal** gives a named change in `topic` and `summary`. Reuse the topic to revise it.
- **compare** shows 1–3 original PNG options for a topic. **style**, **title** and **cover** use
  the same options. **presentation** pairs title and cover. Only make variants that help a choice.
  Each option needs a name and project PNG or listed frame up to 512 KB. Covers are original opaque,
  non-interlaced 160×144 PNGs in 3–32 colors. Apply the selected cover with `chromatic_game_info`.
- **art** opens the project artwork for notes. **levels** shows up to 12 images of layouts.
  Include a topic and two or three maps to let the user pick one.
  You can group maps on a sheet. Skip maps entirely when irrelevant.
- **level** invites play or observation of a tested sample. Offer it unless already included or delegated.
  Present it first with
  `chromatic_present_game` and `unfinished`. Give `levelName`, key tuning and brief yes/no checks.
- **sound** or **level** can include actual ROM excerpts. Send up to 32 cues each in music and effects.
  Name each cue and scene. Use a solo take for music and an inGame take for effects. Reuse played
  inputs from power-on, including skipped frames. Give start (0–1800), frames (1–3600) and optional
  buttons. Keep excerpts under five minutes together. Preserve approved cues and honor silence.

## While waiting

Follow `nextStep`. Only do independent work. Keep the ROM and sources intact during comparisons,
illustrated questions, sound or play review. Wait when requested.
Never deliver, replace a card or assume approval. Chat can discuss an open decision. After an explicit
revision request, change just that part and offer it again. Keep other choices. Finish for me applies
to this request alone. Persistent preferences apply across edits.

Use up to 12 progress tasks for substantial work. Skip the whole plan sheet. Record only changed agent
decisions by section. Test the final ROM from the real start, preserve existing checks and report gaps.
For a project with an existing test plan, keep its [checks](documents.md) current.
