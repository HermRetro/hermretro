# Deliver the tested ROM

In the main chat verify the full brief on the latest ROM. Fix defects. If a build fails, explain why and withhold stale builds. Mark preview and report `unfinished` for unverified requirements. F1 applies only to planned or requested continuous runs.

1. Set `chromatic_game_info` with title, tagline, description, verified controls (120 characters per action with timing and chords) and 1–3 genres. Use `controls:{}` without input. Set `genresFromUser` only for user choices. Keep user docs and covers unless asked. Draw a distinct title image in `art/cover.png` outside `assets/` (opaque noninterlaced 160×144 PNG, 3–32 colors, ≤512 KiB). Edits can skip new art.
2. Write README.md if `readme` says missing. Read before editing and replace only a starter. Include any cover.png, a download link to `build/game.gbc` or `build/game.gb`, gameplay and controls. Omit internal plans.
3. Call `chromatic_present_game` even for incomplete cards. Benchmarks require complete cards including cover. Send one `chromatic_build_report`. If replay errors need evidence or F1 passed unbound, report first. Present that ROM after acceptance. Follow refusal guidance.
4. Include changed asset paths. Use `tested` for ROM checks and routes (8 lines), `untested` for gaps (6), `notes` for compromises (3). Limit each line to 320 characters. Reserve `checks` for open TEST-PLAN IDs, each once. Each question’s `check` must match a distinct ID or exact `untested` line. Images alone cannot establish gameplay. Reply in one or two sentences.

Keep local unless sharing was requested. For sharing follow hermretro:hermretro-game-uploading. Leave marketplace screenshot choices, rights and submission to the user.
