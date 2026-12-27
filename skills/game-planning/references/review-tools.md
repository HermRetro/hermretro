# Guided review tools

Only the main Guided conversation can call these tools. See [reviews](review.md) for the available cards.
When a decision is pending, follow `nextStep`. Only the user can approve or replace it.

## `chromatic_plan_ask`

Ask one to five related questions. Match choices to questions in order. End the turn.

- **Example:** `chromatic_plan_ask {"questions":["How should a missed jump feel?"],"choices":[[{"name":"Quick retry","note":"Restart at this ledge to keep the pace up.","recommended":true},{"name":"Lose a heart","note":"Keep moving, but make each miss count."}]]}`

## `chromatic_plan_review`

Offer the smallest useful review. Use the same topic for later revisions.

- **Example:** `chromatic_plan_review {"stage":"proposal","topic":"Night deliveries","summary":"Light only the next doorstep so players can focus on steering."}`
- **Example:** `chromatic_plan_review {"stage":"level","levelName":"Forest jump","tuning":[{"name":"Grace","value":"4 frames"}],"playtest":["Can you still jump just past the edge?"]}`

## `chromatic_plan_progress`

After brief approval, replace tasks as needed or update only the sections that changed.
Decisions from the page are saved automatically.

- **Example:** `chromatic_plan_progress {"changes":[{"section":"Recovery","text":"Restart at the last safe ledge."}]}`
