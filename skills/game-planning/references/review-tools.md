# Guided review tools

Only the main Guided conversation can call these tools. See [reviews](review.md) for the available cards.
When a decision is pending, follow `nextStep`. Only the user can approve or replace it.

## `chromatic_plan_ask`

Ask one to three related questions. Match each with two or three choices. Put your recommendation first.
Use short labels and a concrete effect in a few words. End the turn.

- **Example:** `chromatic_plan_ask {"questions":["How should a missed jump feel?"],"choices":[["Quick retry|Restart at this ledge.","Lose a heart|Keep moving with one less hit."]]}`

Desktop illustrates recognizable labels. For less obvious wording, append one local key, as in
`Early evening|Warm light along the track|sunset`. Omit it when the label works. The effect itself
is the example for other decisions. Send no images, code or drawing instructions.

- Motion and races use `jump`, `double`, `glide`, `dash`, `swim`, `dodge`, `collect` or `follow`.
- Views use `side` or `top`. Routes use `line`, `fork`, `loop` or `maze`. Controls use `tap` or `hold`.
- Recovery options include `retry`, `heart` and `shield`.
- Looks use `lagoon`, `sunset`, `night`, `ice`, `forest` or `mono`. Characters use `knight`, `mage` or `ranger`.
- Short sound examples use `ping`, `pop`, `thud` or `zap`. Review the real game audio separately.

## `chromatic_plan_review`

Offer the smallest useful review. Use the same topic for later revisions.

- **Example:** `chromatic_plan_review {"stage":"proposal","topic":"Night deliveries","summary":"Light only the next doorstep so players can focus on steering."}`
- **Example:** `chromatic_plan_review {"stage":"level","levelName":"Forest jump","tuning":[{"name":"Grace","value":"4 frames"}],"playtest":["Can you still jump just past the edge?"]}`

## `chromatic_plan_progress`

After brief approval, replace tasks as needed or update only the sections that changed.
Decisions from the page are saved automatically.

- **Example:** `chromatic_plan_progress {"changes":[{"section":"Recovery","text":"Restart at the last safe ledge."}]}`
