# Deliver the requested experience

In the main conversation, check the full brief against the latest ROM. Fix defects. Describe the behavior you observed, deliberate omissions, compromises and gaps. Follow hermretro:rom-debugging. Use F1 only for a planned or requested continuous run. Mark the report and preview `unfinished` for unverified required outcomes. If the build failed, report the blocker without presenting the old ROM.

1. Update the library card with `chromatic_game_info`. Give the actual title, tagline, description, verified controls and one to three genres. Use `controls:{}` for no input. Describe timing and chords. Set `genresFromUser` only if the user named the genres. Keep existing cover art and user documentation unless asked to change them. Supply new artwork when in scope. A missing cover need not block other fields.
2. Replace a missing or starter README.md with any cover.png, a download link to `build/game.gbc` or `build/game.gb`, what to experience and any controls. Keep internal planning documents out of it.
3. Present the tested ROM with `chromatic_present_game` and send one `chromatic_build_report`. Present even with an incomplete card. Benchmarks require complete cards including cover. For replay errors needing evidence or a passing unbound F1, report first and present that same ROM after acceptance. Follow the returned next step if refused.
4. Include changed asset paths, actual tests and gaps. Report every open check ID once. A question's `check` must match a distinct exact `untested` line or ID. Keep your reply to one or two sentences about the changes and blockers. Images alone do not establish gameplay.

Keep delivery local. For explicit sharing requests follow hermretro:hermretro-game-uploading. Leave marketplace screenshot choices, rights confirmation and submission to the user.
