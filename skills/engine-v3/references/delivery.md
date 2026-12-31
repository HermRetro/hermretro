# Deliver the tested ROM

In the main conversation check the full brief on the latest ROM. Fix defects. If the build failed, explain the blocker and withhold stale builds. Mark preview and report `unfinished` for unverified requirements. F1 applies only to planned or requested continuous runs.

1. Set `chromatic_game_info` with title, tagline, description, verified controls (120 characters per action with timing and chords) and 1–3 genres. Use `controls:{}` without input. Set `genresFromUser` only for user choices. Preserve user docs and covers unless asked. New covers use opaque noninterlaced 160×144 PNGs, 3–32 colors, ≤512 KiB. Missing art need not block edits.
2. Check `readme` in the result. Write README.md if missing. Read before editing and replace only a starter. Include any cover.png, a download link to `build/game.gbc` or `build/game.gb`, gameplay and controls. Omit internal plans.
3. Call `chromatic_present_game` even for incomplete cards. Benchmarks require complete cards including cover. Send one `chromatic_build_report`. For replay errors needing evidence or a passing unbound F1 report first, then present that ROM after acceptance. Follow refusal guidance.
4. Give changed asset paths, observations, compromises and omissions. Use `tested` for ROM checks and routes (8 lines), `untested` for gaps (6 lines), each up to 320 characters. Reserve `checks` for open TEST-PLAN IDs, each once. Each question’s `check` must match a distinct ID or exact `untested` line. Images alone cannot establish gameplay. Reply in one or two sentences.

Keep local unless sharing was requested. For sharing follow hermretro:hermretro-game-uploading. Leave marketplace screenshot choices, rights and submission to the user.
