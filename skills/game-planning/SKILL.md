---
name: game-planning
description: "Plan games, review stages and define acceptance tests."
version: 0.3.1
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, planning, game-design]
    related_skills: [hermretro:game-design, hermretro:game-delivery, hermretro:game-development, hermretro:c-game-development, hermretro:pixel-art, hermretro:rom-debugging]
---

# Plan a game together

Keep the selected engine. Never create projects for questions.
Use hermretro:game-design for mechanics and progression in either mode.
Before proposing scope, identify mechanics that need custom code. Preserve the requested gameplay
and plan within the selected engine.

## Guided session

In Guided, open [review instructions](references/review.md) with
`skill_view("hermretro:game-planning", file_path="references/review.md")`.
Before brief approval, look up only the next Guided tool. Ask unresolved questions with
`chromatic_plan_ask` or show the brief with `chromatic_plan_review`. Keep the plan panel current.
End the turn after each question set or review card. Follow `nextStep` for empty layouts. Only the user approves on the Build page.

Create nothing until brief approval. Then create one project, record the approved scope and work on the
current stage and preceding delegated work. Preserve selected art and tuning. Use hermretro:pixel-art for artwork.
Only the first level review presents an unfinished game. Never submit a report during review.

## Workflow

Only after brief approval or in an unattended run, follow [planning documents](references/documents.md) for the brief, backlog, decisions and test plan.
After approvals or Finish for me, maintain `chromatic_plan_progress`, finish the entire brief and use
hermretro:game-delivery.

- **Build It**. Agree a short list without looking up build tools. After approval create the project first. Save `<projectRoot>/docs/game/FIRST-BUILD.md` using its absolute path.
  Skip staged reviews and the full planning documents.
- **Existing games**. Keep existing checks current. For a proposed change, wait for approval before implementing it.
- **Unattended**. Only when explicitly instructed that nobody will answer, decide the design, mark the brief
  approved by you and follow the full workflow. Silence never grants approval, hardware access or publication.
