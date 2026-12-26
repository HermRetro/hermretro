import assert from "node:assert/strict";
import { mkdtemp, readFile, realpath, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";

import { createGbStudioServer } from "../../engine/src/entry.js";
import { modretro, offered, withToolProfile } from "../../engine/src/shared/offered.js";
import { copyStarter } from "./support.mjs";

const CONTRACT = JSON.parse(await readFile(new URL("../../engine/contract/tools.json", import.meta.url), "utf8"));
const FIELDS = ["title", "description", "inputSchema", "outputSchema", "annotations", "execution"];

async function connected(t, options) {
  const { server, close } = createGbStudioServer(options);
  const [serverSide, clientSide] = InMemoryTransport.createLinkedPair();
  await server.connect(serverSide);
  const client = new Client({ name: "hermretro-engine-test", version: "1" });
  await client.connect(clientSide);
  t.after(async () => {
    await client.close();
    await close();
  });
  return client;
}

test("the server names itself and lists exactly the pinned tools, field by field", async (t) => {
  const client = await connected(t);
  const { name, title } = client.getServerVersion();
  assert.deepEqual({ name, title }, CONTRACT.initialize.serverInfo);
  const { tools } = await client.listTools();
  assert.deepEqual(
    tools.map((tool) => tool.name),
    CONTRACT.tools.map((tool) => tool.name),
    "the same tools in the same order (FIX: python tools/engine/reconcile_schemas.py engine/contract/tools.json)",
  );
  const pinned = new Map(CONTRACT.tools.map((tool) => [tool.name, tool]));
  for (const tool of tools) {
    for (const field of FIELDS) {
      assert.deepEqual(tool[field], pinned.get(tool.name)[field], `${tool.name}'s ${field} is the pinned one`);
    }
  }
});

test("ROM inspection without a workspace explains how to recover either project kind", async (t) => {
  const client = await connected(t, { workspaceRoot: "", projectRoot: "" });
  const refused = await client.callTool({ name: "rom_inspect", arguments: { romPath: "build/game.gbc" } });
  assert.equal(refused.isError, true);
  const { code, error } = refused.structuredContent;
  assert.equal(code, "PROJECT_SELECTION_REQUIRED");
  assert.match(error, /chromatic_session_status/);
  assert.match(error, /chromatic_project_select/);
  assert.match(error, /absolute/);
  assert.match(error, /\.gbsproj/);
  assert.match(error, /gbdk\.json/);
  assert.match(error, /ROM-only/);
  assert.doesNotMatch(error, /GB_STUDIO_WORKSPACE_ROOT/);
  assert.equal(JSON.parse(refused.content[0].text).error, error);
});

test("a project outside the server's workspace is refused, naming the refused path", async (t) => {
  const project = await copyStarter(t);
  const outside = await realpath(await mkdtemp(path.join(tmpdir(), "hermretro-engine-outside-")));
  t.after(() => rm(outside, { recursive: true, force: true }));
  const client = await connected(t, { projectRoot: project });
  const refused = await client.callTool({
    name: "project_select",
    arguments: { projectPath: path.join(outside, "project.gbsproj") },
  });
  assert.equal(refused.isError, true);
  assert.equal(refused.structuredContent.code, "PATH_OUTSIDE_PROJECT");
  assert.ok(refused.content[0].text.includes(outside), "the refusal names the path it refused");
});

test("arguments a tool does not take are a tool error, and the server goes on answering", async (t) => {
  const client = await connected(t);
  const refused = await client.callTool({ name: "project_inventory", arguments: { projectPath: 42 } });
  assert.equal(refused.isError, true);
  assert.match(refused.content[0].text, /Invalid arguments for tool project_inventory/);
  const { tools } = await client.listTools();
  assert.equal(tools.length, CONTRACT.tools.length);
});

test("tool strings keep the pre-Zod-4 UTF-16 length boundaries", async (t) => {
  const client = await connected(t);
  const scene = await client.callTool({
    name: "scene_create",
    arguments: { name: "😀".repeat(101) },
  });
  assert.equal(scene.isError, true);
  assert.match(scene.content[0].text, /Invalid arguments for tool scene_create/);
  assert.match(scene.content[0].text, /name/);

  const dialogue = await client.callTool({
    name: "dialogue_update",
    arguments: { sceneId: "scene", text: "😀".repeat(5_001) },
  });
  assert.equal(dialogue.isError, true);
  assert.match(dialogue.content[0].text, /Invalid arguments for tool dialogue_update/);
  assert.match(dialogue.content[0].text, /text/);
});

test("settings reject an own __proto__ sprite-map key before Zod can discard it", async (t) => {
  const client = await connected(t);
  const sprites = JSON.parse('{"__proto__":"sprite"}');
  const refused = await client.callTool({
    name: "settings_update",
    arguments: { settings: { defaultPlayerSprites: sprites } },
  });
  assert.equal(refused.isError, true);
  assert.match(refused.content[0].text, /Invalid arguments for tool settings_update/);
  assert.match(refused.content[0].text, /defaultPlayerSprites/);

  const ordinary = await client.callTool({
    name: "settings_update",
    arguments: { settings: { defaultPlayerSprites: { TOPDOWN: "sprite" } } },
  });
  assert.equal(ordinary.isError, true);
  assert.doesNotMatch(ordinary.content[0].text, /Invalid arguments/);
  assert.match(ordinary.content[0].text, /PROJECT_SELECTION_REQUIRED/);
  assert.equal(Object.prototype.polluted, undefined);
});

test("setup puts the specific preflight refusal in the tool text and keeps the plan", async (t) => {
  const setupRoot = path.dirname(await copyStarter(t));
  const previous = process.env.GB_STUDIO_SETUP_ROOT;
  t.after(() => {
    if (previous === undefined) delete process.env.GB_STUDIO_SETUP_ROOT;
    else process.env.GB_STUDIO_SETUP_ROOT = previous;
  });
  process.env.GB_STUDIO_SETUP_ROOT = setupRoot;

  const client = await connected(t);
  const result = await client.callTool({ name: "toolchain_prepare", arguments: { components: ["build"] } });
  assert.equal(result.structuredContent.stage, "blocked");
  const { rootIssue } = result.structuredContent.plan;
  assert.match(rootIssue, /Refusing a nonempty unowned dependency root/);
  assert.equal(result.structuredContent.message, rootIssue);
  assert.equal(result.content[0].text, rootIssue);
});

test("resource edits return both guards, and only the current project guard authorizes a scene batch", async (t) => {
  const project = await copyStarter(t);
  const client = await connected(t, { projectRoot: project });
  const call = async (name, args = {}) => (await client.callTool({ name, arguments: args })).structuredContent;
  const initial = await call("project_inspect");
  const sceneId = "12f07015-0a42-504a-8d39-3f689e13ad3a";
  const script = await call("script_inspect", { sceneId });
  assert.equal(script.projectRevision, initial.revision);
  assert.equal(script.resourceRevision, script.revision);
  const edit = await call("script_edit", {
    target: { sceneId },
    action: "insert",
    event: { command: "EVENT_IDLE" },
    expectedRevision: script.resourceRevision,
  });
  assert.ok(edit.resourceRevision && edit.resourceRevision !== script.revision, JSON.stringify(edit));
  assert.equal(edit.projectRevision, (await call("project_inspect")).revision);
  const batch = (expectedRevision) =>
    call("scene_apply", {
      sceneId,
      expectedRevision,
      dryRun: true,
      operations: [{ type: "variable.upsert", variableId: "1", name: "Time" }],
    });
  for (const guard of [script.projectRevision, edit.resourceRevision]) {
    const refusal = await batch(guard);
    assert.equal(refusal.code, "STALE_PROJECT_REVISION");
    assert.match(refusal.nextStep, /projectRevision/);
  }
  assert.equal((await batch(edit.projectRevision)).dryRun, true);
});

test("the compact project summary follows authored changes without returning scripts", async (t) => {
  const project = await copyStarter(t);
  const client = await connected(t, { projectRoot: project });
  const summary = async () =>
    (await client.callTool({ name: "project_inspect", arguments: { summary: true } })).structuredContent;
  const first = await summary();
  assert.ok(first.scenes?.[0], JSON.stringify(first));
  assert.equal(first.scenes[0].name, "Start");
  assert.equal(first.scenes[0].script, undefined);
  await client.callTool({ name: "variable_set", arguments: { name: "Altitude" } });
  const current = await summary();
  assert.ok(
    current.variables.some((v) => v.name === "Altitude"),
    JSON.stringify(current),
  );
  assert.notEqual(current.projectRevision, first.projectRevision);
});

test("batch results distinguish a door's script owner and variable update actions", async (t) => {
  const project = await copyStarter(t);
  const client = await connected(t, { projectRoot: project });
  const sceneId = "12f07015-0a42-504a-8d39-3f689e13ad3a";
  const triggerId = "c3e453ca-6d39-40be-99af-411f019a5067";
  const operations = [
    { type: "trigger.create", id: triggerId, name: "Door", x: 4, y: 4, width: 1, height: 1 },
    { type: "scene.transition", target: { sceneId, triggerId }, destinationSceneId: sceneId, x: 2, y: 2, direction: "down" },
    { type: "variable.update", action: "upsert", variableId: "7", name: "Lamp" },
  ];
  const { structuredContent: batch } = await client.callTool({
    name: "scene_apply",
    arguments: { sceneId, operations },
  });
  assert.ok(batch.operationResults, JSON.stringify(batch));
  const [, transition, upsert] = batch.operationResults;
  assert.equal(transition.resourceId, triggerId);
  assert.equal(transition.resourceType, "trigger");
  assert.equal(upsert.action, "upsert");
  const { structuredContent: deletion } = await client.callTool({
    name: "scene_apply",
    arguments: { sceneId, operations: [{ type: "variable.update", action: "delete", variableId: "7" }] },
  });
  assert.equal(deletion.operationResults?.[0].action, "delete", JSON.stringify(deletion));
});

test("advice leaves out what the calling chat's agent lacks", async (t) => {
  const project = await copyStarter(t);
  const client = await connected(t, { projectRoot: project });
  const said = async (name, args, lacks) => {
    const _meta = lacks && { "hermretro/withheld": lacks };
    const { structuredContent } = await client.callTool({ name, arguments: args, _meta });
    return structuredContent;
  };
  const { scenes } = await said("project_inventory", {});
  const wrongEvent = {
    action: "insert",
    target: { sceneId: scenes[0].id },
    event: { command: "EVENT_MUSIC_PLAYS", args: {} },
  };
  const moved = { settings: { startX: 5 } };

  assert.match((await said("script_edit", wrongEvent)).error, /Nearest events: EVENT_MUSIC_PLAY,.* \(event_describe describes them\)\./);
  assert.match((await said("settings_update", moved)).startReminder, /testStart/);

  const lacks = ["emulator_run.testStart", "event_describe"];
  assert.match((await said("script_edit", wrongEvent, lacks)).error, /Nearest events: EVENT_MUSIC_PLAY,[^(]*\. GB Studio/);
  assert.doesNotMatch((await said("settings_update", moved, lacks)).startReminder, /testStart/);

  assert.doesNotMatch((await said("script_edit", wrongEvent)).error, /event_describe/, "a call of the studio's own changes nothing");
  assert.match((await said("script_edit", wrongEvent, [])).error, /event_describe/, "an agent that has it hears of it");
});

test("concurrent calls keep their engine and offered tools across awaits", async () => {
  const read = async () => {
    await Promise.resolve();
    return [modretro(), offered("example")];
  };
  const native = { "hermretro/modretro": true, "hermretro/withheld": ["example"] };
  const other = { "hermretro/modretro": "true", "hermretro/withheld": [] };
  const results = await Promise.all([withToolProfile(native, read), withToolProfile(other, read), read()]);
  assert.deepEqual(results, [[true, false], [false, true], [false, true]]);
});

test("only ModRetro requires a contact sheet to set scene magnification", async (t) => {
  const project = await copyStarter(t);
  const client = await connected(t, { projectRoot: project });
  const sceneId = "12f07015-0a42-504a-8d39-3f689e13ad3a";
  const _meta = { "hermretro/modretro": true };
  const name = "graphics_preview_scene";
  const args = { sceneId, magnification: 2, outputPath: "scratch/single.png" };
  const refused = await client.callTool({ name, arguments: args, _meta });
  assert.equal(refused.isError, true);
  assert.match(refused.structuredContent.error, /sceneIds for contact-sheet layout options/);
  const studio = await client.callTool({ name, arguments: args });
  assert.equal(studio.structuredContent.magnification, 2);
  const sheet = await client.callTool({ name, arguments: { sceneIds: [sceneId], outputPath: "scratch/sheet.png" }, _meta });
  assert.equal(sheet.structuredContent.magnification, 1);
});
