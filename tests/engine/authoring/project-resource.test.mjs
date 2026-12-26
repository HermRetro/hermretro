import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { link, mkdir, readFile, symlink, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";

import { createGbStudioServer } from "../../../engine/src/entry.js";
import { cStudio } from "../c-game-fixture.mjs";
import { ACTOR_A, START, actor, event, write } from "../crafted-project.mjs";
import { copyStarter, projectFiles } from "../support.mjs";

const settings = "project/settings.gbsres";
const scene = "project/scenes/start/scene.gbsres";
const sprite = "assets/sprites/workshop_player.png.gbsres";
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");

async function resources(t, project, modretro = true) {
  const { server, close } = createGbStudioServer({ projectRoot: project });
  const [serverSide, clientSide] = InMemoryTransport.createLinkedPair();
  await server.connect(serverSide);
  const client = new Client({ name: "hermretro-project-resource-test", version: "1" });
  await client.connect(clientSide);
  t.after(async () => {
    await client.close();
    await close();
  });
  return async (resourcePath, input = {}, error) => {
    const result = await client.callTool({
      name: "project_resource",
      arguments: { resourcePath, ...input },
      _meta: { "hermretro/modretro": modretro },
    });
    if (error) {
      assert.equal(result.isError, true, resourcePath);
      assert.equal(result.structuredContent?.code, error, result.content[0]?.text);
    } else assert.notEqual(result.isError, true, result.content[0]?.text);
    return result.structuredContent;
  };
}

test("a native edit compares file revisions, preserves unknown settings and refreshes the project index", async (t) => {
  const project = await copyStarter(t);
  const file = path.join(path.dirname(project), settings);
  const original = { ...JSON.parse(await readFile(file)), future: { data: [1, false, "unknown"] } };
  await writeFile(file, JSON.stringify(original));
  const resource = await resources(t, project);
  const before = await resource(settings);
  assert.deepEqual(before.resource, original);
  assert.equal(before.revision, digest(await readFile(file)));
  assert.equal(before.resourceRevision, before.revision);
  assert.ok(before.editable.includes("startMoveSpeed"));
  const changes = { startMoveSpeed: 2, startAnimSpeed: 8, defaultMonoBGP: [3, 2, 1, 0], customColorsLight: "AABBCC" };
  const write = { changes, expectedRevision: before.revision };
  const after = await resource(settings, write);
  assert.deepEqual(after.resource, { ...original, ...changes });
  assert.deepEqual(after.resource, JSON.parse(await readFile(file)));
  assert.equal(after.revision, digest(await readFile(file)));
  assert.notEqual(after.projectRevision, before.projectRevision);
  assert.deepEqual(await resource(settings), after);
  await resource(settings, write, "STALE_RESOURCE");
  await writeFile(file, JSON.stringify({ ...after.resource, foreignEdit: true }));
  const external = await readFile(file);
  await resource(settings, { changes, expectedRevision: after.revision }, "STALE_RESOURCE");
  assert.deepEqual(await readFile(file), external);
});

test("native reads include the descriptor, scene, sprite and read-only resources", async (t) => {
  const project = await copyStarter(t);
  const resource = await resources(t, project);
  const before = await projectFiles(project);
  for (const [file, changes] of [
    ["project.gbsproj", { author: "Studio", notes: "Next chapter" }],
    [scene, { autoFadeSpeed: 2, monoOBP0: [0, 1, 3] }],
    [sprite, { animSpeed: 8 }],
  ]) {
    const { resource: original, revision } = await resource(file);
    assert.deepEqual(original, JSON.parse(before.get(file)));
    const updated = await resource(file, { changes, expectedRevision: revision });
    assert.deepEqual(updated.resource, { ...original, ...changes });
  }
  for (const file of [
    "project/palettes/default_ui.gbsres",
    "project/variables.gbsres",
    "assets/backgrounds/workshop.png.gbsres",
  ]) {
    const { resource: original, editable, revision } = await resource(file);
    assert.deepEqual(original, JSON.parse(before.get(file)));
    assert.deepEqual(editable, []);
    await resource(file, { changes: { notes: "change" }, expectedRevision: revision }, "INVALID_INPUT");
  }
});

test("missing revisions, invalid values, identity, paths and script edits fail without a partial write", async (t) => {
  const project = await copyStarter(t);
  const resource = await resources(t, project);
  const before = await projectFiles(project);
  await resource(settings, { changes: { startAnimSpeed: 3 } }, "INVALID_INPUT");
  for (const [file, changes] of [
    [settings, {}],
    [settings, { startMoveSpeed: 0 }],
    [settings, { startAnimSpeed: 256 }],
    [settings, { defaultMonoOBP0: [1, 2, 4] }],
    [settings, { customColorsDark: "blue" }],
    [settings, { customHead: "arbitrary HTML", startMoveSpeed: 2 }],
    [settings, { romFilename: "../outside" }],
    [scene, { id: "changed" }],
    [scene, { _resourceType: "settings" }],
    [scene, { script: [] }],
    [sprite, { filename: "other.png" }],
    ["project.gbsproj", { name: "Rename" }],
    ["project.gbsproj", { _version: "0" }],
  ]) {
    const { revision } = await resource(file);
    await resource(file, { changes, expectedRevision: revision }, "INVALID_INPUT");
  }
  assert.deepEqual(await projectFiles(project), before);
});

test("resource access stays in the selected game and rejects aliases and other file types", async (t) => {
  const project = await copyStarter(t);
  const resource = await resources(t, project);
  const root = path.dirname(project);
  const nested = path.join(root, "project/nested");
  await mkdir(nested);
  await writeFile(path.join(nested, "other.gbsproj"), "{}");
  await writeFile(path.join(nested, "inside.gbsres"), "{}");
  const plain = path.join(root, "source");
  await writeFile(plain, "{}");
  await link(plain, path.join(root, "project/hard.gbsres"));
  for (const file of [
    project,
    "../game.gbsproj",
    "other.gbsproj",
    "project/nested/inside.gbsres",
    "project/../project/settings.gbsres",
    "project/.hidden.gbsres",
    "assets/sprites/workshop_player.png",
    "build/out.gbsres",
  ])
    await resource(file, {}, "INVALID_RESOURCE_PATH");
  await resource("project/hard.gbsres", {}, "RESOURCE_PATH_ALIAS");
  await writeFile(path.join(root, "project/large.gbsres"), JSON.stringify({ data: "a".repeat(1024 * 1024) }));
  await resource("project/large.gbsres", {}, "NATIVE_IMPORT_BOUNDS");
  await symlink(plain, path.join(root, "project/link.gbsres"));
  await resource("project/link.gbsres", {}, "UNSAFE_SYMLINK");
});

test("the native resource tool cannot edit C games", async (t) => {
  const { attempt } = await cStudio(t);
  const result = await attempt("project_resource", { resourcePath: "gbdk.json" });
  assert.equal(result.structuredContent.code, "C_GAME");
});

const shared = "project/scripts/market/shop.gbsres";
const guard = "project/prefabs/actors/town/guard.gbsres";
const gate = "project/prefabs/triggers/gate.gbsres";
const price = event("price", "EVENT_TEXT", { text: "Three coins.", avatarId: "portrait", future: 2 });
const update = (eventId, args) => ({ action: "update", eventId, patch: { args } });

test("shared script dry runs preserve event identity, parameters, custom branches and the file revision", async (t) => {
  const project = await copyStarter(t);
  const root = path.dirname(project);
  const shop = {
    _resourceType: "script",
    id: "shop",
    name: "Market/Shop",
    symbol: "script_shop",
    actors: { 0: { id: "0", name: "Shopkeeper" } },
    variables: { V0: { id: "V0", name: "Coins", passByReference: true } },
    description: "Buy items",
    script: [
      event("stock", "EVENT_IF", { variable: "V0" }, {
        true: [price],
        false: [event("sold", "PLUGIN_SHOW_EQUIPMENT", { custom: [42] })],
      }),
    ],
    unknown: { array: [5, "A"] },
  };
  await write(root, shared, shop);
  const resource = await resources(t, project);
  const before = await resource(shared);
  assert.deepEqual(before.editable, ["description", "script"]);
  const change = {
    expectedRevision: before.revision,
    changes: {
      description: "New prices",
      script: { ...update("price", { text: "Five coins." }), branchPath: [{ eventId: "stock", branch: "true" }] },
    },
  };
  const expected = structuredClone(shop);
  expected.description = change.changes.description;
  expected.script[0].children.true[0].args.text = "Five coins.";
  const files = await projectFiles(project);
  const preview = await resource(shared, { ...change, dryRun: true });
  assert.equal(preview.dryRun, true);
  assert.equal(preview.revision, before.revision);
  assert.equal(preview.projectRevision, before.projectRevision);
  assert.deepEqual(preview.resource, expected);
  assert.deepEqual(await projectFiles(project), files);
  const applied = await resource(shared, change);
  assert.deepEqual(applied.resource, expected);
  assert.deepEqual(JSON.parse(await readFile(path.join(root, shared))), expected);
  assert.notEqual(applied.revision, before.revision);
  assert.notEqual(applied.projectRevision, before.projectRevision);
  await resource(shared, { ...change, dryRun: true }, "STALE_RESOURCE");
  await resource(shared, change, "STALE_RESOURCE");
  assert.deepEqual(await resource(shared), applied);
});

test("prefab scripts support insert, move, update and delete without changing instance overrides", async (t) => {
  const project = await copyStarter(t);
  const root = path.dirname(project);
  const instance = "project/scenes/start/actors/guard.gbsres";
  await write(root, instance, actor(ACTOR_A, "Guard", [], {
    prefabId: "guard",
    prefabScriptOverrides: { price: { id: "price", args: { text: "Friends enter free." } } },
  }));
  await write(root, guard, {
    _resourceType: "actorPrefab", id: "guard", name: "Town/Guard", script: [price],
    startScript: [], updateScript: [], hit1Script: [], hit2Script: [], hit3Script: [],
  });
  await write(root, gate, {
    _resourceType: "triggerPrefab", id: "gate", name: "Gate", script: [price], leaveScript: [event("exit", "EVENT_IDLE")],
  });
  const before = await readFile(path.join(root, instance));
  const resource = await resources(t, project);
  const readGuard = await resource(guard);
  assert.deepEqual(readGuard.editable, [
    "notes", "animSpeed", "moveSpeed", "script", "startScript", "updateScript", "hit1Script", "hit2Script", "hit3Script",
  ]);
  const changed = await resource(guard, {
    expectedRevision: readGuard.revision,
    changes: {
      animSpeed: 7, moveSpeed: 1.5, notes: "Patrol",
      script: update("price", { text: "Welcome." }),
      startScript: { action: "insert", event: { command: "EVENT_IDLE" } },
    },
  });
  assert.equal(changed.resource.script[0].id, "price");
  assert.equal(changed.resource.script[0].args.text, "Welcome.");
  assert.ok(changed.resource.startScript[0].id);
  assert.equal(changed.resource.moveSpeed, 1.5);
  assert.deepEqual(await readFile(path.join(root, instance)), before);
  let trigger = await resource(gate);
  assert.deepEqual(trigger.editable, ["notes", "script", "leaveScript"]);
  for (const [operation, expected] of [
    [{ action: "insert", event: event("switch", "EVENT_SWITCH_SCENE", { sceneId: START }), beforeEventId: "exit" }, ["switch", "exit"]],
    [{ action: "move", eventId: "switch", afterEventId: "exit" }, ["exit", "switch"]],
    [{ action: "delete", eventId: "exit" }, ["switch"]],
  ]) {
    trigger = await resource(gate, { expectedRevision: trigger.revision, changes: { leaveScript: operation } });
    assert.deepEqual(trigger.resource.leaveScript.map(({ id }) => id), expected);
    assert.deepEqual(trigger.resource.script, [price]);
  }
});

test("shared script changes reject malformed, misplaced and ambiguous edits before committing any field", async (t) => {
  const project = await copyStarter(t);
  const root = path.dirname(project);
  const custom = "project/customEvents/greeting.gbsres";
  const misplaced = "project/scripts/not-a-prefab.gbsres";
  await write(root, custom, { _resourceType: "customEvent", id: "hello", script: [price] });
  await write(root, misplaced, { _resourceType: "actorPrefab", id: "bad", script: [price] });
  await write(root, guard, { _resourceType: "actorPrefab", id: "guard", script: [price], startScript: [] });
  const files = await projectFiles(project);
  const resource = await resources(t, project);
  const { revision: expectedRevision } = await resource(guard);
  const changes = { script: update("price", { text: "Proposed" }) };
  await resource(guard, { dryRun: true }, "INVALID_INPUT");
  await resource(guard, { changes, dryRun: true }, "INVALID_INPUT");
  for (const [field, code = "INVALID_INPUT"] of [
    [{ id: "new" }],
    [{ name: "Other" }],
    [{ script: [] }],
    [{ leaveScript: changes.script }],
    [{ hit1Script: changes.script }],
    [{ script: { action: "update", eventId: "price", patch: { id: "new", args: { text: "X" } } } }],
    [{ script: { action: "update", eventId: "price", patch: { children: {} } } }],
    [{ script: update("price", {}) }],
    [{ script: update("missing", { text: "X" }) }, "EVENT_NOT_FOUND"],
    [{ script: update("price", { extra: { constructor: "unsafe" } }) }, "INVALID_PROPERTY"],
    [{ script: { action: "delete", eventId: "price", branchPath: [{ eventId: "price", branch: "prototype" }] } }, "INVALID_PROPERTY"],
    [{ startScript: { action: "insert", event: price } }, "DUPLICATE_EVENT_ID"],
    [{ startScript: { action: "insert", event: event("empty", "") } }, "INVALID_EVENT"],
    [{ startScript: { action: "insert", event: event("bad", "EVENT_SWITCH_SCENE", { sceneId: "absent" }) } }, "SCENE_NOT_FOUND"],
    [{ startScript: { action: "insert", event: event("bad", "EVENT_SWITCH_SCENE", { sceneId: START, x: 1 }) } }, "INVALID_EVENT"],
  ]) {
    await resource(guard, { expectedRevision, changes: { ...changes, notes: "changed", ...field } }, code);
  }
  assert.deepEqual((await resource(misplaced)).editable, []);
  const ordinary = await resources(t, project, false);
  assert.deepEqual((await ordinary(guard)).editable, []);
  await ordinary(guard, { expectedRevision, changes }, "INVALID_INPUT");
  assert.deepEqual(await projectFiles(project), files);
  const current = await resource(custom);
  const edited = await resource(custom, { expectedRevision: current.revision, changes });
  assert.equal(edited.resource.script[0].args.text, "Proposed");
});
