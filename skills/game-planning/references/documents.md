# Planning documents

Keep all plans in `<projectRoot>/docs/game/`. Give `write_file` and `patch` absolute paths using the returned
root. Load templates individually, e.g.
`skill_view("hermretro:game-planning", file_path="templates/TEST-PLAN.md")`.

1. In the [brief](../templates/GAME-BRIEF.md) record scope, exclusions, controls, loop, world, art, sound,
   tuning, assumptions and approval (who, date, revision). Record one to three categories and whether the
   user named them. Approval of your suggestion does not count as naming it.
2. Link ordered [backlog](../templates/BACKLOG.md) items to the brief and [test plan](../templates/TEST-PLAN.md).
   Give each check an ID, Given/When/Then, evidence and a playable route. Plan a shared approach
   before layout. For example, approach a three-seed gate with two. Branch before the last
   pickup to test rejection, entry and any reachable surplus.
   Use [level design](../../game-design/references/game-design.md) when shaping a challenge.
   Check [solvability](../../game-design/references/solvability.md) for every gate, hazard, landing and restart.
3. Keep failing checks and evidence. Log proposed changes in [decisions](../templates/DECISIONS.md), including
   scope cuts, controls and changed checks. Get approval before acting, increment the brief revision and mark
   replaced checks superseded. Keep shipped values and the game card accurate.
4. Build every approved item. Follow hermretro:rom-debugging for coverage and evidence and
   hermretro:game-delivery for the handover. Keep actual results and coverage gaps with the plan.
