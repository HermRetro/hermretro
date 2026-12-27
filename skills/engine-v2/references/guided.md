# Guided creation

Follow the current stage in context. The stage names organize reviews. Keep the structure of the experience up to the user. Preserve the requested mechanics, style, timing and exclusions. Do the work of delegated stages without asking for a review or making unused variants. Only the user approves a review.

Use `chromatic_plan_ask` for consequential open decisions only. Ask one to five questions at a time, with matching arrays of `choices` if useful. End the turn. Decide what the user leaves to you. With questions and reviews, send the whole current `plan` as rows with `section`, `text` and `by` set to user, agent or open.

Send `chromatic_plan_review` for the current stage when ready. Follow `nextStep`. Do not replace a pending card. Never give a build report during review.

* **brief** — Give title, summary, plays (observable behavior), controls (button and action pairs, or `[]` for no input) and details covering the full scope and exclusions. Explain chords and timing in plays. Stop. Create nothing until approval. HermRetro maintains `docs/game/GAME-BRIEF.md` for new sessions.
* **style** — Show three distinct 160×144 PNG treatments of a representative moment as options. No code or ROM changes for the studies.
* **art** — Prepare and verify the relevant artwork, including custom and procedural visuals, in the chosen style.
* **level** — Present a representative working build with `chromatic_present_game` and `unfinished`. An evolving system, interaction or stretch of observation qualifies. Give a descriptive levelName and up to five short yes/no playtest questions. Include actual music and effects only where present. Respond to feedback and offer the revised build for review.
* **levels** — Send up to 12 labelled maps for remaining designed layouts. Use `options:[]` and continue as directed when none apply. Keep procedural worlds procedural.
* **presentation** — Offer three title treatments and three distinct covers. Respect an immediate start or a request for no menu. The chosen treatment can live in the presentation artwork without interrupting play. Set the chosen cover with `chromatic_game_info`. For older separate title and cover stages, send three options per stage.

Each option needs name, note and image. Give a project PNG or listed frame up to 512 KB. Covers are original opaque non-interlaced 160×144 PNGs with 3–32 colors. Keep the reviewed project and ROM unchanged during play. Work only as directed while waiting. Reconcile decisions when approvals arrive.

For sound review in sessions with a combined presentation, give up to 32 cues each in music and effects. Each needs a distinct name and a scene or event. Give music a `solo` take and effects an `inGame` take. From power-on without a save, give `start` (0–1800 frames to skip), `frames` (1–3600 to record) and optional `buttons` (holds from boot including skipped time). Use previously played inputs. Keep all excerpts under five minutes together. On revision keep unaffected cues, rebuild and send the full set. Honor muted choices.

After the reviews, track up to 12 tasks with `chromatic_plan_progress`. Send the whole list of names and states (done, now, next or failed) on each update. Preserve choices including any silence. Verify the original intent on the final ROM from its real start. Report tested behavior and gaps. Respect existing checks. Use a continuous F1 run for an agreed traversal or ending when planned or requested. Follow hermretro:game-delivery.
