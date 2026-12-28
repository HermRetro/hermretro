# Guided review tools

Only the main Guided conversation can call these tools. See [reviews](review.md) for the available cards.
When a decision is pending, follow `nextStep`. Only the user can approve or replace it.

## `chromatic_plan_ask`

Batch 1–3 major open decisions with 2–3 `Name|effect|candidate` choices each. Recommend the first.
Use actual game content. Never substitute a stand-in. Follow `nextStep`. Reuse what the user picks.
Before the brief, give one `topics` entry per question. Use `play` for the core experience, `look` for
art direction, `name` for the game name, `cover` for cover art, `start` for the start screen or direct
entry. Add short topic names for this game's other big decisions. Any order. Ask independent questions
together. Use optional `depends`, one list per question, to reopen only choices that rely on earlier picks.
After approval, use exact open labels and `""` for unrelated choices.

- **Example:** `chromatic_plan_ask {"topics":["Story tone"],"questions":["What tone fits the story?"],"bases":["lines"],"choices":[["Welcoming|A village of allies|Come in, traveler!","Suspicious|Every stranger tests you|Show me the seal."]]}`

Give one `bases` string per question. Prefer existing art or ROM. For original designs share a small
draft across the options, often 8×8. Omit the list for separate project PNGs.

| Base | Candidate |
|---|---|
| `given` | One exact player-specified answer for confirmation or editing. Never fill this in yourself. |
| Empty for `name` | Use `Name\|effect` for each title. The page typesets it. |
| `scene:123,6ac,ffe` | Shared palette and optional shared commands, then only the differences per option. |
| `lines` | Exact in-game words, up to 180 characters. Reserve for actual writing. |
| `colors:123,6ac,ffe` | Original pixel rows, indices 0–f, dot transparent, slash between rows. |
| `ink:rows` | Comma-separated RGBs for those pixels, e.g. `143,389,fff`. |
| `tiles:8 art/land.png` | Tile rows like `000/010/020`. Each digit 0–f places an 8×8 tile from the sheet in row order. |
| Empty | Game-relative PNG path. |
| Game PNG path | Replacement RGBs from darkest to lightest, or `=` to keep it. |
| `strip:4:8` | Game PNG with four horizontal frames, played at eight fps. |
| `play:60:90` | Buttons from boot, e.g. `-:50 Start:3 Right+A:100`. Start at frame 60, show 90 frames. |
| `tune:60:90 src/ship.h SPEED,DRAG Right:160` | Values like `3,1` for existing decimal integer defines, same input across private builds. |

Draw original scenes at 160×144 with color 0 behind them. Put common commands after a space in the
base. Separate commands with `;` and up to eight motion frames with `~`. Use hex color indices.
Draw a box `b x y w h color`, disk `o x y radius color`, line `l x y x2 y2 color` or stamp
`p x y scale rows`. Replace rows with `@topic` to reuse a still the user picked in a previous round.
Center text with `t x y size color text` (6–36 pixels, or scales 1–4 of 8px). Use `@name` for the
player's title. Each frame can show eight labels including shared text. Put changing labels in their
frames. With `scene:113,f83,fea t 80 24 16 2 @name`, two covers for a sunrise
could be `o 80 91 40 1;b 0 90 160 54 0` and `o 80 74 25 2;l 10 130 149 90 1`.
Show real designs for look and cover. Use lines only for actual writing.

On a preview error send only the returned `repair` ID and corrections together. `2.1=…` replaces
the first candidate of question two, `2.0=…` its base, `2.1:old=new` one unique fragment.

Compare layouts from one real sheet. Change 8 to the tile size or use `tiles:16:3,9,22 art/land.png`
to map digits 0, 1, 2 to tiles 3, 9, 22. The brief keeps the chosen rows and PNG.
Prefer a current ROM, shared inputs after `play:start:frames`, and only the differing holds per option.
Use 1 frame for a still or 10–150 for motion. To compare moments in a simulation use `@90` and
`@300` as candidates to start at those frames with no controls. Avoid blank or identical windows. Never present an input
change as different physics. For tuning, vary 1–6 simple defines in one editable C source or header in
`src/` or `plugins/`. A pick applies its values. Rebuild to verify. Use the approved PNG or text
in `art/guided/` as listed in the brief. Saved animation frames stack vertically.
Review real sounds with `chromatic_plan_review`.

## `chromatic_plan_review`

Offer the smallest useful review. Leave unresolved decisions in the brief, e.g.
`"topics":["Story tone","Island design"]`. For a reserved topic show two or three alternatives
with its exact `topic`. A proposal or single draft alone leaves it open.

- **Example:** `chromatic_plan_review {"stage":"proposal","topic":"Night deliveries","summary":"Light only the next doorstep so players can focus on steering."}`
- **Example:** `chromatic_plan_review {"stage":"level","levelName":"Forest jump","tuning":[{"name":"Grace","value":"4 frames"}],"playtest":["Can you still jump just past the edge?"]}`

## `chromatic_plan_progress`

After brief approval, replace tasks as needed or update only the sections that changed.
Mark a task `now` with a reserved topic's name when you reach it. To reserve a newly discovered
major decision, use `{"name":"World layout","state":"choose"}`. Follow `nextStep`.
Ask directly if ready. Progress is optional. Decisions from the page are saved automatically.

- **Example:** `chromatic_plan_progress {"changes":[{"section":"Recovery","text":"Restart at the last safe ledge."}]}`
