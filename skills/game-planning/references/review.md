# Review cards

## Brief

In Plan first, ask only material open questions with `chromatic_plan_ask` (1–5 open sentences,
no suggested answers). Stop for answers. In Build it or when asked to decide, choose a memorable hook that fits the request.
Respect requested scope and difficulty. Default to Normal with a safe introduction and room to recover.

Call `chromatic_plan_review` with `stage:"brief"` and a `brief` object.

- `title`, short `summary` and `plays` with up to 32 distinct requirements, one testable promise
  per line. Include counts, controls, recovery, loss and win conditions. Separate goals from totals.
- `controls` entries use `{action, button}` with D-pad, Up, Down, Left, Right, A, B, Start or Select.
- `details` entries use `{name, text}` for locations, art, sound and exclusions.
  Set `otherLevels:false` for single-level or endless games.

Stop for approval. Create nothing until approved. The backend records requirement IDs and decisions.
Omit the optional `plan` sheet after approval.

## Later reviews

Only when `reviewRequired`, submit the current stage with `chromatic_plan_review` and stop.
Use approved choices from `chromatic_work_status`. Address feedback and resubmit withdrawn cards.

| Stage | Card contents |
|---|---|
| style | Three captured `options` for one gameplay moment. Vary composition, silhouettes, tiles and palette to change the atmosphere |
| art | Project PNGs in the chosen style, imported for GB Studio or converted for C. No options |
| title | Three captured title `options` with approved art. Change the focal point, silhouettes and mood |
| cover | Three original cover compositions, separate from title and assets. Use opaque, non-interlaced 160×144 PNG `options` with 3–32 colours. Set the chosen cover with `chromatic_game_info` |
| level | Play through the objective and test recovery, then show the first level with `chromatic_present_game` and `unfinished` for review, then send `tuning` entries `{name, value}` |
| levels | One layout per remaining level in `options`. Preview GB Studio scenes or capture or draw C maps |

Each option uses `{name, note, image}` with a short distinction and a project PNG or returned
frame path up to 512 KiB. Leave the build report for delivery.
