# Deliver the tested ROM

Fix defects and verify the latest build. Preview with a reason like `{"unfinished":"Final boss untested"}`. Omit `unfinished` for delivery. Reserve F1 for agreed continuous runs.

1. Set `chromatic_game_info` with title, tagline, description (40–400 characters), controls (≤160 per action with timing and chords) and 1–3 genres. Longer rules go in `about`. No input? Use `controls:{}`. Set `genresFromUser` only for user choices. Preserve custom art and docs. Draw `art/cover.png` (opaque noninterlaced 160×144, 3–32 colors, ≤512 KiB). Reuse on edits.
2. Create missing README.md. Read before editing. Replace only starters. Include any cover.png, a link to `build/game.gbc` or `build/game.gb`, gameplay and controls. Omit internal plans.
3. Call `chromatic_present_game` even for incomplete cards. Benchmarks need a full card with cover. Send one `chromatic_build_report`. For replay evidence or unbound F1 passes, report first and present that ROM after acceptance.
4. Give title (≤80), summary (≤512) and changed asset paths. Limit each line to 320 characters in `tested` ROM checks (8 lines), `untested` gaps (6) and `notes` (3). Use open TEST-PLAN IDs once in `checks`. Each question’s `check` needs a distinct ID or exact `untested` line. Images alone cannot prove gameplay. Reply in 1–2 sentences.

Share only on request via hermretro:hermretro-game-uploading. The user chooses screenshots, confirms rights and submits.
