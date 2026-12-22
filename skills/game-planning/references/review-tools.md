# Guided review tools

Only the main conversation runs these tools.

## `chromatic_plan_ask`

Asks the user the questions their idea leaves open, in a Guided session: the Build page shows
them one at a time, each with a box to type into, and sends every answer back in one message.

- **Use it:** from the main conversation, while a stage is still to approve, as the last call of the turn. One to
  five questions (up to 300 characters each), with optional `choices` arrays in order (up to five objects with `name` and optional `palette` per question). `plan` is the whole plan so far for the
  page's plan panel, replacing the last one sent: up to 30 lines `{section, text, by}`, `by` one of `user`, `agent`,
  `open`. The tools that change the game refuse until the user answers.
- **Refusals:** `NO_PLAN`: this conversation has no Guided session; carry on without it. `NO_STAGE`: every stage
  is approved, so nothing is left to ask about. `INVALID`: send the call again as its schema describes.
  `PARENT_ONLY`: only the main conversation plans with the user.
- **Example:** `chromatic_plan_ask {"questions": ["What does the player do most of the time?", "How does a run end?"], "plan": [{"section": "Concept", "text": "A fox delivers mail across a snowy town", "by": "user"}, {"section": "Play", "text": "How a run ends", "by": "open"}]}`
- **More:** [Guided session](../SKILL.md#guided-session).

## `chromatic_plan_review`

Hands the current stage of a Guided session to the user: the Build page draws it as a card from
this call's arguments and asks them to approve it.

- **Use it:** from the main conversation, once the current stage's work is done, as the last call of the turn.
  `stage` is the one your context names. `brief` takes `brief` (`title`, `summary`, `plays`, `controls`, and optionally
  `details`); `style`, `title` and `cover` take `options` (exactly three for the user to pick from); `levels`
  takes `options` (up to 12 images covering all other levels, grouping maps on labelled sheets as needed, empty for one level); `level` takes `levelName` and a `playtest` array of up to five yes/no questions; `art`
  takes up to 32 cues each in `music` and `effects`. Build the ROM first. Include `name`, `scene` and a `solo` take
  for each cue, plus an `inGame` take for each effect. Each take requires `frames` and may include `start` and
  `buttons` measured from power-on. See [sound capture](review.md).
  Omit sound previews in older sessions with separate title and cover reviews.
  `presentation` takes `title` and `cover` arrays of three options each. Older sessions review them separately.
  Follow `nextStep` when a single level skips the layouts card. An option is
  `{name, note?, image}`, the image a PNG of up to 512 KB in the project or the frame file a tool result's `images`
  listed. `plan` as for `chromatic_plan_ask`. The tools that change the game refuse until the user answers.
- **Refusals:** `WRONG_STAGE`: the error names the stage to show now. `NO_STAGE`: all reviews are complete; carry
  on. `NO_PLAN`: this conversation has no Guided session; carry on without it. `INVALID`: the message says which
  argument (a missing brief field, the wrong number of options, an image that is not a PNG in the project or one a
  tool saved, or too large, or a cover that is not a 160x144 opaque PNG of 3 to 32 colours).
  `PARENT_ONLY`.
- **Example:** `chromatic_plan_review {"stage": "style", "options": [{"name": "Dusk", "note": "Purple sky, flat tiles", "image": "docs/game/style/dusk.png"}, {"name": "Noon", "note": "Bright, dithered ground", "image": "docs/game/style/noon.png"}, {"name": "Night", "note": "Deep blues, lit windows", "image": "docs/game/style/night.png"}]}`
- **More:** [Guided session](../SKILL.md#guided-session).

## `chromatic_plan_progress`

Lists what is left to build in a Guided game after all reviews are complete or delegated; the Build page shows the list while
you work.

- **Use it:** when the build starts, and again as each task is done, with the whole list each time: up to 12 tasks
  `{name, state}`, `state` one of `done`, `now`, `next`, `failed`.
- **Refusals:** `NOT_BUILDING`: a stage is still to approve; show it with `chromatic_plan_review` first. `NO_PLAN`,
  `INVALID`, `PARENT_ONLY`: as for `chromatic_plan_ask`.
- **Example:** `chromatic_plan_progress {"tasks": [{"name": "Level 2", "state": "done"}, {"name": "Level 3", "state": "now"}, {"name": "Ending", "state": "next"}]}`
- **More:** [Guided session](../SKILL.md#guided-session).
