# Guided reviews

A good choice changes how the game plays or feels. Ask before expensive work that depends on the answer.
For “make jumping easier”, offer longer airtime or a grace period after leaving a ledge. Explain which
preserves the existing jump arc. For “add four frames of grace”, show that single proposal before editing.

Use `chromatic_plan_ask` for one to three related questions. Offer two or three distinct
`Name|short effect` examples per question, best first. Stop. The page returns the picks together.
Skip the recap. Act on the answers. Decide what the user leaves to you. Keep settled choices.

Start with the biggest open choices in the user's idea. While building, consult them on decisions the
brief leaves open, such as steering, look, map routes, sound or difficulty. Ask before doing work that
depends on the answer. Keep technical decisions with the agent. Revisit only the affected part on edits.
Use [local examples](review-tools.md) before making assets. Spend a build only on the direction they choose.

After the brief give them at least one choice with real alternatives. A visual or sound comparison
also counts. To combine a decision with the first playtest, present the tested sample with
`chromatic_present_game` and `unfinished` then call `chromatic_plan_ask`. If the reply says
“Playtest included”, that choice card opens the game. Skip a separate `level` review.

## Cards

Use `chromatic_plan_review` for a decision the user can judge. Show one strong draft first when it suffices.

- **brief** comes before project creation. Give title, summary, plays, controls and up to 12 brief details.
  Honor exclusions. Wait for approval. The rest can happen in any order, repeatedly, including after delivery.
- **proposal** gives a named change in `topic` and `summary`. Reuse the topic to revise it.
- **compare** shows 1–3 original PNG options for a topic. **style**, **title** and **cover** use
  the same options. **presentation** pairs title and cover. Only make variants that help a choice.
  Each option needs a name and project PNG or listed frame up to 512 KB. Covers are original opaque,
  non-interlaced 160×144 PNGs in 3–32 colors. Apply the selected cover with `chromatic_game_info`.
- **art** opens the project artwork for notes. **levels** shows up to 12 images of layouts.
  You can group maps on a sheet. Skip maps entirely when irrelevant.
- **level** invites play or observation of a tested sample. Offer it unless already included or delegated.
  Present it first with
  `chromatic_present_game` and `unfinished`. Give `levelName`, key tuning and brief yes/no checks.
- **sound** or **level** can include actual ROM excerpts. Send up to 32 cues each in music and effects.
  Name each cue and scene. Use a solo take for music and an inGame take for effects. Reuse played
  inputs from power-on, including skipped frames. Give start (0–1800), frames (1–3600) and optional
  buttons. Keep excerpts under five minutes together. Preserve approved cues and honor silence.

## While waiting

Follow `nextStep`. Only do independent work. Keep the ROM and sources intact during sound or play review.
Never deliver, replace a card or assume approval. Chat can discuss an open decision. After an explicit
revision request, change just that part and offer it again. Keep other choices. Finish for me applies
to this request alone. Persistent preferences apply across edits.

Use up to 12 progress tasks for substantial work. Skip the whole plan sheet. Record only changed agent
decisions by section. Test the final ROM from the real start, preserve existing checks and report gaps.
For a project with an existing test plan, keep its [checks](documents.md) current.
