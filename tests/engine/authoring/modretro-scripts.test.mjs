import assert from "node:assert/strict";
import test from "node:test";

import { createActor } from "../../../engine/src/authoring/actors.js";
import { updateDialogue } from "../../../engine/src/authoring/dialogue-edits.js";
import { createScene } from "../../../engine/src/authoring/scene-edits.js";
import { applyScriptEdit, editScript, inspectScript } from "../../../engine/src/authoring/game-scripts.js";
import { applySceneBatch } from "../../../engine/src/authoring/scene-batch.js";
import { withToolProfile } from "../../../engine/src/shared/offered.js";
import { START } from "../crafted-project.mjs";
import { copyStarter, projectFiles } from "../support.mjs";

const chromatic = (action) => withToolProfile({ "hermretro/modretro": true }, action);
const target = { sceneId: START };
const insert = (event) => ({ action: "insert", target, event });
const batch = (...events) => ({
  ...target,
  operations: events.map((event) => ({ type: "event.edit", ...insert(event) })),
});

test("ModRetro preserves opaque commands, native arguments and deterministic IDs across both edit tools", async (t) => {
  const project = await copyStarter(t);
  const opaque = { command: "EVENT_MUSIC_PLAYS", args: { extra: { notes: [1, 3] } } };
  const move = { command: "EVENT_ACTOR_MOVE_TO", args: { x: 1, y: 3 } };
  const edit = await chromatic(() => editScript(project, insert(opaque)));
  const scene = await chromatic(() => applySceneBatch(project, batch(move)));
  assert.equal(edit.event.id, "81730a10-585d-5b0a-8cba-3cdcea608119");
  assert.equal(scene.operationResults[0].eventId, "0a61080b-c2f2-5e89-a509-0591063581b3");
  const saved = await inspectScript(project, { target });
  assert.deepEqual(saved.events, [
    { ...opaque, id: edit.event.id },
    { ...move, id: scene.operationResults[0].eventId },
  ]);
  await assert.rejects(editScript(project, insert(opaque)), { code: "INVALID_EVENT", message: /Nearest events/ });
  await assert.rejects(applySceneBatch(project, batch(move)), { code: "INVALID_EVENT", message: /typed ScriptValue/ });
  assert.deepEqual(await inspectScript(project, { target }), saved);
});

test("ModRetro prepends repeated commands deterministically without renumbering existing events", () => {
  const prepend = (owner, text, id) =>
    chromatic(() => applyScriptEdit(owner, { ...insert({ command: "EVENT_TEXT", args: { text }, id }), index: 0 }));
  const first = prepend({ id: START, script: [] }, "End");
  const second = prepend(first.resource, "Middle");
  const third = prepend(second.resource, "Start");
  assert.deepEqual(prepend(second.resource, "Start"), third);
  assert.deepEqual(third.resource.script, [third.event, second.event, first.event]);
  assert.equal(new Set(third.resource.script.map((event) => event.id)).size, 3);
  assert.throws(() => prepend(third.resource, "Duplicate", first.event.id), { code: "DUPLICATE_EVENT_ID" });
});

test("ModRetro still checks switch destinations, typed coordinates and the entire batch before writing", async (t) => {
  const project = await copyStarter(t);
  const before = await projectFiles(project);
  const command = "EVENT_SWITCH_SCENE";
  await assert.rejects(
    chromatic(() => editScript(project, insert({ command, args: { sceneId: "absent" } }))),
    {
      code: "SCENE_NOT_FOUND",
    },
  );
  for (const args of [
    { sceneId: START, x: 3 },
    { sceneId: START, y: 4, __comment: true },
  ]) {
    const bad = { command, args };
    const invalid = { code: "INVALID_EVENT", message: /transition coordinate/ };
    await assert.rejects(
      chromatic(() => editScript(project, insert(bad))),
      invalid,
    );
    await assert.rejects(
      chromatic(() => applySceneBatch(project, batch({ command: "CUSTOM" }, bad))),
      invalid,
    );
  }
  assert.deepEqual(await projectFiles(project), before);
});

test("ModRetro assigns only the inserted event ID and preserves explicit IDs in nested branches", () => {
  const owner = { id: START, script: [] };
  const child = { command: "EVENT_TEXT", args: { text: "Hello" } };
  const group = { command: "EVENT_IF", args: {}, children: { true: [child] } };
  assert.throws(() => chromatic(() => applyScriptEdit(owner, insert(group))), {
    code: "INVALID_EVENT",
    message: "Every script event requires a nonempty id and command",
  });
  assert.ok(applyScriptEdit(owner, insert(group)).event.children.true[0].id);
  child.id = "child";
  const { resource, event } = chromatic(() => applyScriptEdit(owner, insert(group)));
  assert.deepEqual(event.children.true, [child]);
  const patch = { target, action: "update", eventId: child.id, patch: { args: { text: "Goodbye" } } };
  assert.throws(() => chromatic(() => applyScriptEdit(resource, patch)), {
    code: "EVENT_NOT_FOUND",
    message: "No event with id child exists in the selected branch",
  });
  const nested = { ...target, branchPath: [{ eventId: event.id, branch: "true" }] };
  const edited = chromatic(() => applyScriptEdit(resource, { ...patch, target: nested }));
  assert.deepEqual(edited.event, { ...child, args: patch.patch.args });
});

test("ModRetro leaves raw scripts intact on scenes and actors and only assigns the new dialogue ID", async (t) => {
  const project = await copyStarter(t);
  const properties = { script: [{ command: "EVENT_IDLE", args: {} }] };
  const { scene } = await chromatic(() => createScene(project, { name: "Second", properties }));
  const { actor } = await chromatic(() => createActor(project, { ...target, name: "Bee", properties }));
  assert.deepEqual(scene.script, properties.script);
  assert.deepEqual(actor.script, properties.script);
  const updated = { script: [{ command: "EVENT_IDLE", args: { state: "new" } }] };
  await chromatic(() =>
    applySceneBatch(project, {
      ...target,
      operations: [
        { type: "scene.update", properties: updated },
        { type: "actor.update", actorId: actor.id, properties: updated },
      ],
    }),
  );
  const read = await inspectScript(project, { target: { ...target, actorId: actor.id } });
  assert.deepEqual(read.events, updated.script);
  const { event } = await chromatic(() => updateDialogue(project, { ...target, text: "Hello" }));
  assert.equal(event.id, "26846866-e70c-5204-890f-36acf5c86c4e");
  assert.deepEqual((await inspectScript(project, { target })).events, [...updated.script, event]);
  const other = await createScene(project, { name: "Third", properties });
  assert.ok(other.scene.script[0].id);
});
