import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";

import { createActor, updateActor } from "../../../engine/src/authoring/actors.js";
import { applySceneBatch } from "../../../engine/src/authoring/scene-batch.js";
import { createTrigger, updateTrigger } from "../../../engine/src/authoring/triggers.js";
import { inventoryProject } from "../../../engine/src/project/project.js";
import { withToolProfile } from "../../../engine/src/shared/offered.js";
import { START, write } from "../crafted-project.mjs";
import { copyStarter } from "../support.mjs";

const chromatic = (action) => withToolProfile({ "hermretro/modretro": true }, action);

for (const batch of [false, true]) {
  test(`ModRetro keeps unique symbols on ${batch ? "batched" : "individual"} actor and trigger renames`, async (t) => {
    const project = await copyStarter(t);
    const sceneId = START;
    const guard = await createActor(project, { sceneId, name: "Guard", x: 3, y: 5 });
    const exit = await createTrigger(project, { sceneId, name: "Exit", x: 5, y: 5 });
    await write(path.dirname(project), guard.resourcePath, { ...guard.actor, symbol: "custom_patrol" });
    const actor = { actorId: guard.actor.id, name: "Captain" };
    const trigger = { triggerId: exit.trigger.id, name: "Gate" };
    await chromatic(async () => {
      if (batch) {
        await applySceneBatch(project, {
          sceneId,
          operations: [{ type: "actor.update", ...actor }, { type: "trigger.update", ...trigger }],
        });
      } else {
        await updateActor(project, { sceneId, ...actor });
        await updateTrigger(project, { sceneId, ...trigger });
      }
    });
    const { actors, triggers } = await inventoryProject(project);
    assert.deepEqual([actors[0].name, actors[0].symbol], ["Captain", "custom_patrol"]);
    assert.deepEqual([triggers[0].name, triggers[0].symbol], ["Gate", "trigger_exit"]);
  });
}

test("ModRetro still repairs collisions with compiled script names and refuses direct symbol edits", async (t) => {
  const project = await copyStarter(t);
  const sceneId = START;
  const guard = await createActor(project, { sceneId, name: "Guard", x: 3, y: 5 });
  const exit = await createTrigger(project, { sceneId, name: "Exit", x: 5, y: 5 });
  await write(path.dirname(project), exit.resourcePath, { ...exit.trigger, symbol: guard.actor.symbol + "_interact" });
  const target = { sceneId, triggerId: exit.trigger.id };
  const changed = await chromatic(() => updateTrigger(project, { ...target, name: "Gate" }));
  assert.equal(changed.trigger.symbol, "trigger_gate");
  await assert.rejects(
    chromatic(() => updateTrigger(project, { ...target, properties: { symbol: "custom" } })),
    { code: "INVALID_PROPERTY", message: /cannot modify reserved property symbol/ },
  );
  const ordinary = await updateTrigger(project, { ...target, name: "Arch" });
  assert.equal(ordinary.trigger.symbol, "trigger_arch");
});
