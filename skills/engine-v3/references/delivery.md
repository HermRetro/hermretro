# Deliver the tested ROM

Verify the latest ROM. Fix defects. Withhold stale builds. Preview with a reason such as `{"unfinished":"Final boss untested"}`. Omit `unfinished` for delivery. Reserve F1 for agreed continuous runs.

1. Set `chromatic_game_info` with title, tagline, short description (40–400 characters), verified controls (≤160 per action including timing and chords) and 1–3 genres. Put longer rules in `about`. Use `controls:{}` without input. Set `genresFromUser` only for user choices. Preserve user docs and covers. Draw a distinct `art/cover.png` outside `assets/` (opaque noninterlaced 160×144 PNG, 3–32 colors, ≤512 KiB). Edits can skip new art.
2. Create missing README.md. Read before editing and replace only starters. Include any cover.png, a link to `build/game.gbc` or `build/game.gb`, gameplay and controls. Omit internal plans.
3. Call `chromatic_present_game` even for incomplete cards. Benchmarks require a complete card with cover. Send one `chromatic_build_report`. For replay evidence or unbound F1 passes, report first and present that ROM after acceptance.
4. Give a short title (≤80), summary (≤512) and changed asset paths. Use ≤320 characters per line for `tested` ROM checks (8 lines), `untested` gaps (6) and `notes` (3). Reserve `checks` for open TEST-PLAN IDs, each once. Each question’s `check` needs a distinct ID or exact `untested` line. Images alone cannot prove gameplay. Reply in one or two sentences.

Keep local unless sharing was requested. For sharing follow hermretro:hermretro-game-uploading. Leave marketplace screenshot choices, rights and submission to the user.
