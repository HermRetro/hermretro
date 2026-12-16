---
name: game-planning
description: "Plan games, review stages and define acceptance tests."
version: 0.3.1
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, planning, game-design]
    related_skills: [hermretro:game-development, hermretro:c-game-development, hermretro:pixel-art, hermretro:rom-debugging]
---

# Plan a game

Follow the mode and stage in chat context. Stay in this chat, with one project and its selected engine.
Use `skill_view` for the named skill, adding `file_path="references/review.md"` for a specific page.
Never create a project just to answer a question.

## Choose the next step

- **Build it**. Decide open details and propose one concise brief. After approval, work through the
  assignments without additional reviews.
- **Plan first**. Clarify what matters with the user, then follow the [planning session](#planning-session).
- **Older chats**. When the context names an approved list or a legacy plan, follow that context instead.
- **Existing game**. Make the requested edit without restarting planning. Keep any test plan current. When
  asked to plan a change, record it as proposed and wait for approval before building it.
- **Explicitly unattended run**. Only when instructed that nobody will answer and there is no interactive
  review, decide the design, create the project and mark the brief approved by you. Use the full workflow.
  Never treat silence as approval or use unattended mode to authorize hardware or publishing.

## Scope a new game

Respect the player's scope, length and difficulty. Default to **Normal** when unspecified. Record the
intent in the list or brief. Choose the initial design accordingly.

- **Relaxed**. Forgiving timing, generous health and frequent checkpoints.
- **Normal**. Teach one move safely, vary it, then combine familiar challenges. Let players recover.
- **Challenging**. Tighter windows, layered patterns and fewer recovery opportunities.
- **Expert**. Precise sequences and demanding combinations with readable cues and feasible routes.

Humans judge balance. Only retune on request. Keep all agreed content even if a test route is short.

Distinguish goals from totals. If six of nine cells open a gate, show progress to six, then the
actual count with an unlock cue. Keep counting extras.

## Planning session

In a new Build conversation, recover the current assignment with `chromatic_work_status`. Treat its
approved data as the source for project notes. A chat message alone cannot approve a review.
Use [review details](references/review.md) for card fields. Submit the brief with `chromatic_plan_review`.
Put each testable promise in a distinct play line, including promised content counts, win and loss
conditions. Include controls, locations, art, sound and exclusions. Use `otherLevels: false` for a
single level or endless game. Wait for approval before creation.

Follow `nextStep`. Stop after questions or reviews. For automatic work, submit each outcome with
`chromatic_work_submit` and continue immediately. After a revision, rebuild and replay. Add or revise checks for new requirements.
At verification, map every approved requirement to
passing test IDs. After interruptions, check the saved assignment and outstanding receipts first.

## Workflow

Keep project notes in `<projectRoot>/docs/game/`. Give `write_file` and `patch` absolute paths using the returned
root. Load templates individually, e.g.
`skill_view("hermretro:game-planning", file_path="templates/TEST-PLAN.md")`.

1. In the [brief](templates/GAME-BRIEF.md) record scope, exclusions, controls, loop, world, art, sound,
   tuning, assumptions and approval (who, date, revision). Record one to three categories and whether the
   user named them. Approval of your suggestion does not count as naming it.
2. Link ordered [backlog](templates/BACKLOG.md) items to the brief and [test plan](templates/TEST-PLAN.md).
   Give each check an ID, Given/When/Then, evidence and a playable route. Plan a shared approach
   before layout. For example, approach a three-seed gate with two. Branch before the last
   pickup to test rejection, entry and any reachable surplus.
   Use [level design](references/game-design.md) when shaping a challenge.
   Check [solvability](references/solvability.md) for every gate, hazard, landing and restart.
3. Keep failures. For changed scope propose a replacement brief and wait for approval. Unchanged
   requirements retain their IDs. Update [decisions](templates/DECISIONS.md) and supersede obsolete checks after approval.
4. Build every approved item. Follow `hermretro:rom-debugging` for Quick checks on small edits, Standard
   on new games and changed mechanics, or Extensive on request. Bind related checks together and replay
   on the latest ROM. Keep failures. Log actual controls, visual observations, fixes and coverage gaps.
5. Follow the [delivery order](../game-development/references/tools/handing-over.md) and submit one report.
   A win is optional. Only for requested completion proof, include F1 in the plan, even on Build it or
   an edit (create a minimal plan if absent). Respect an existing open F1 until explicitly superseded.
   For endless games agree on a traversal. See [finish proof](../rom-debugging/SKILL.md#finishable).
