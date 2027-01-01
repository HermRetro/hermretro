# Guided review tools

Only the main Guided conversation can call these tools. See [reviews](review.md) for the available cards.
When a decision is pending, follow `nextStep`. Only the user can approve or replace it.

## `chromatic_plan_ask`

Ask one major choice as it arises, with 2–3 `Name|effect|candidate` alternatives. Recommend the first.
Give a single short topic, matching a reservation exactly when relevant. Use `name`, `cover` or `start`
for identity. Add `depends` like `[["name"]]` when a change to an earlier pick should reopen this choice.

- **Example:** `chromatic_plan_ask {"topics":["Story tone"],"questions":["What tone fits the story?"],"bases":["lines"],"choices":[["Welcoming|A village of allies|Come in, traveler!","Suspicious|Every stranger tests you|Show me the seal."]]}`

Use one base. Reuse the game's own material. Omit bases for names or separate PNGs.

| Base | Candidate |
|---|---|
| Empty for `name` | Use `Name\|effect` for each title. The page typesets it. |
| `lines` | Exact in-game words, up to 180 characters. Reserve for actual writing. |
| `tiles:8 art/land.png` | Tile rows like `000/010/020`. Each digit 0–f places an 8×8 tile from the sheet in row order. |
| `path:art/map.png` | Real map positions like `8,20 60,36 88,8`. Use 2–64 pixel coordinates per path. |
| Empty | Game-relative PNG path. |
| Game PNG path | Replacement RGBs from darkest to lightest, or `=` to keep it. |
| `strip:4:8` | Game PNG with four horizontal frames, played at eight fps. |
| `play:60:90` | Buttons from boot, e.g. `-:50 Start:3 Right+A:100`. Start at frame 60, show 90 frames. |
| `tune:60:90 src/ship.h SPEED,DRAG Right:160` | Values like `3,1` for existing decimal integer defines, same input across private builds. |

On a preview error send only the returned `repair` ID and corrections together. `1.1=…` replaces
the first candidate of question one, `1.0=…` its base, `1.1:old=new` one unique fragment.

For custom topics set `kind` to `visual`, `text` or `play`. Show motion or timing with 10–150 frames of real play.
Use the picked JSON file directly for route points or tile rows. Keep the original coordinate system.
Compare layouts from one real sheet. Change 8 to the tile size or use `tiles:16:3,9,22 art/land.png`
to map digits 0, 1, 2 to tiles 3, 9, 22. The design record keeps the chosen rows and PNG.
Prefer a current ROM, shared inputs after `play:start:frames`, and only the differing holds per option.
Use 1 frame for a still or 10–150 for motion. To compare moments in a simulation use `@90` and
`@300` as candidates to start at those frames with no controls. Avoid blank or identical windows. Never present an input
change as different physics. For tuning, vary 1–6 simple defines in one editable C source or header in
`src/` or `plugins/`. A pick applies its values. Rebuild to verify. Use the approved PNG or text
in `art/guided/` from `docs/game/GAME-DESIGN.md`. Saved animation frames stack vertically.
Review real sounds with `chromatic_plan_review`.

## `chromatic_plan_review`

Use `level` for a presented sample, `sound` for ROM audio.

- **Example:** `chromatic_plan_review {"stage":"level","levelName":"Forest jump","tuning":[{"name":"Grace","value":"4 frames"}],"playtest":["Can you still jump just past the edge?"]}`

## `chromatic_plan_progress`

Replace tasks as needed or update only the sections that changed.
Mark a task `now` with a reserved topic's name when you reach it. To reserve a newly discovered
major decision, use `{"name":"World layout","state":"choose"}`. Follow `nextStep`.
Ask directly if ready. Progress is optional. Decisions from the page are saved automatically.

- **Example:** `chromatic_plan_progress {"changes":[{"section":"Recovery","text":"Restart at the last safe ledge."}]}`
