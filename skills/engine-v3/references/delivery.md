# Deliver the requested experience

In the main conversation, check the full brief against the latest ROM. Fix defects. Describe the behavior you observed, deliberate omissions, compromises and gaps. Follow hermretro:rom-debugging. Use F1 only for a planned or requested continuous run. Mark the report and preview `unfinished` for unverified required outcomes. If the build failed, report the blocker without presenting the old ROM.

1. Update the library card with `chromatic_game_info`. Give the actual title, tagline, description, verified controls and one to three genres. Use `controls:{}` for no input. Describe timing and chords. Set `genresFromUser` only if the user named the genres. Keep existing cover art and user documentation unless asked to change them. Supply new artwork when in scope. A missing cover need not block other fields.
2. Check `readme` in that result. If missing, write README.md directly. Read an existing file before editing. Replace only a starter. Include any cover.png, a download link to `build/game.gbc` or `build/game.gb`, gameplay and controls. Leave out internal plans.
3. Present the tested ROM with `chromatic_present_game` and send one `chromatic_build_report`. Present even with an incomplete card. Benchmarks require complete cards including cover. For replay errors needing evidence or a passing unbound F1, report first and present that same ROM after acceptance. Follow the returned next step if refused.
4. Include changed asset paths, tests and gaps. Put ROM checks and named routes in `tested` (up to eight lines of 320 characters). Reserve `checks` for exact open TEST-PLAN IDs, each once. Omit it without a plan. A question's `check` must match a distinct exact `untested` line or ID. Keep the reply to one or two sentences. Images alone do not establish gameplay.

Keep delivery local. For explicit sharing requests follow hermretro:hermretro-game-uploading. Leave marketplace screenshot choices, rights confirmation and submission to the user.
