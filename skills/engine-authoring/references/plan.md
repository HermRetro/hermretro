# Plan observable checks

Follow the stage. Keep plans in `docs/game/`. If HermRetro maintains the brief, add only requested documents. In a bound HermRetro Engine game, reads, writes and V4A updates or adds accept game-relative paths. Use absolute paths for moves and deletes.

Use the relevant hermretro:game-planning templates. Record scope, exclusions, assumptions, approval and revision in GAME-BRIEF.md. Include one to three categories and which, if any, the user named. Link BACKLOG.md items to the brief and the checks. Log decisions, scope changes and superseded checks in DECISIONS.md. Preserve failed checks. Get approval before changing scope, increment the brief revision and keep the card accurate.

## TEST-PLAN.md

Identify the brief revision. Give each observable requirement its own row. Use what should happen, what must stay absent and the inputs or idle time needed to tell. Try a contrast that would expose a shortcut. Share a recorded route across checks when practical.

| ID | Given | When | Then | Evidence kind | Status |
|---|---|---|---|---|---|
| C1 | | | | PyBoy frames | not run |

Use 1–4 letters, an optional hyphen, 1–3 digits and an optional letter for IDs. Case is ignored. Status can be not run, passed, failed, needs review, blocked or superseded (by Dn). Use F1 only for an agreed continuous run. Follow hermretro:rom-debugging for evidence.

Log each ROM hash, inputs and timings, observed result, recording path and action indices. Check adjacent busy frames for visual issues. Bind passing checks by recording, replay after rebuilds and repeat failing inputs after fixes. Report every open result and gap on the latest ROM. Distinguish emulator observations from human and hardware checks. Put feedback questions in the report.
