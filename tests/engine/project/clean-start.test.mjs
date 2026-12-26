import assert from "node:assert/strict";
import { cp, mkdtemp, realpath, rm, symlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { compiledFont } from "../../../engine/src/events/text-overflow.js";
import { inventoryProject } from "../../../engine/src/project/project.js";
import { BLANK_PROJECT_GAME_TYPES, ProjectSession } from "../../../engine/src/project/project-session.js";
import { decodeResourceBytes } from "../../../engine/src/project/resource-codec.js";
import { withToolProfile } from "../../../engine/src/shared/offered.js";
import { projectFiles } from "../support.mjs";

const workshop = new URL("../fixtures/starter/project.gbsproj", import.meta.url);
const sample = await projectFiles(fileURLToPath(workshop));
const artwork = new Set([...sample].filter(([file]) => file.endsWith(".png")).map(([, hash]) => hash));
const native = (action) => withToolProfile({ "hermretro/modretro": true }, action);

async function workspace(t) {
  const root = await realpath(await mkdtemp(path.join(tmpdir(), "clean-start-")));
  t.after(() => rm(root, { recursive: true, force: true }));
  return root;
}

for (const type of ["starter", ...BLANK_PROJECT_GAME_TYPES]) {
  test(`creating a game with ${type} leaves the Workshop sample out of the project`, async (t) => {
    const session = new ProjectSession({ workspaceRoot: await workspace(t) });
    const input = { name: "Garden", destinationPath: "garden", select: true };
    const project = type === "starter"
      ? await session.create({ ...input, template: "starter" })
      : await session.createBlank({ ...input, gameType: type, colorMode: "mixed" });

    const files = await projectFiles(project.projectPath);
    for (const [file, content] of files) {
      assert.doesNotMatch(file + "\n" + content, /workshop|courier|bench[ _-]mono/i);
      if (file.endsWith(".png")) assert.ok(!artwork.has(content), file);
    }
    const inventory = await inventoryProject(project.projectPath);
    const { diagnostics, scenes, assets, settings } = inventory;
    assert.deepEqual(diagnostics, []);
    assert.equal(scenes.length, 1);
    const [scene] = scenes;
    assert.equal(scene.type, type === "starter" ? "TOPDOWN" : type);
    assert.equal(settings.colorMode, type === "starter" ? "color" : "mixed");
    const size = scene.width * scene.height;
    assert.deepEqual(decodeResourceBytes(scene.collisions, { maximumValues: size }), new Uint8Array(size));
    const assetId = (kind) => {
      const matches = assets.filter((asset) => asset.type === kind);
      assert.equal(matches.length, 1, kind);
      return matches[0].id;
    };
    assert.equal(scene.backgroundId, assetId("background"));
    assert.equal(settings.defaultFontId, assetId("font"));
    const font = await compiledFont(inventory);
    assert.equal(font.firstCode, 32);
    assert.deepEqual(font.widths.slice(0, 95), Array(95).fill(8), "every printable ASCII character takes one tile");
    const marker = assetId("sprite");
    for (const key of [...BLANK_PROJECT_GAME_TYPES, "LOGO"]) assert.equal(settings.defaultPlayerSprites[key], marker);
  });
}

test("ModRetro starter and blank games use Chromatic movement defaults, directional art and solid walls", async (t) => {
  const session = new ProjectSession({ workspaceRoot: await workspace(t) });
  const create = (destinationPath) => session.create({ name: "Test", template: "starter", destinationPath });
  const garden = await native(() => create("sample"));
  const regular = await create("regular");
  const movement = (files) => {
    const { engineFieldValues } = JSON.parse(files.get("project/engine_field_values.gbsres"));
    const fields = Object.fromEntries(engineFieldValues.map(({ id, value }) => [id, value]));
    return [fields.FEAT_PLATFORM_COYOTE_TIME, fields.FEAT_PLATFORM_DROP_THROUGH, fields.SHOOTER_MOVEMENT_TYPE];
  };
  const sampleFiles = await projectFiles(garden.projectPath);
  assert.deepEqual(movement(sampleFiles), [0, 0, "MOVEMENT_TYPE_LOCK_PERPENDICULAR"]);
  assert.deepEqual(movement(await projectFiles(regular.projectPath)), [1, 1, "MOVEMENT_TYPE_FREE"]);
  const { scenes, settings, diagnostics } = await inventoryProject(garden.projectPath);
  assert.deepEqual(diagnostics, []);
  assert.equal(scenes.length, 1);
  const [scene] = scenes;
  assert.deepEqual([scene.type, scene.actors, scene.triggers, scene.script], ["TOPDOWN", [], [], []]);
  assert.equal(scene.collisions, JSON.parse(sample.get("project/scenes/start/scene.gbsres")).collisions);
  const sprite = JSON.parse(sampleFiles.get("assets/sprites/sprout.png.gbsres"));
  assert.equal(sprite.id, settings.defaultPlayerSprites.TOPDOWN);
  assert.deepEqual([sprite.width, sprite.height, sprite.numTiles], [48, 16, 5]);
  assert.equal(sprite.states[0].animationType, "multi");
  assert.equal(JSON.parse(sampleFiles.get("assets/backgrounds/garden.png.gbsres")).id, scene.backgroundId);
  for (const [file, hash] of sampleFiles) {
    if (file.endsWith(".png")) assert.ok(!artwork.has(hash), file);
    assert.doesNotMatch(file, /blank\.png|marker\.png/);
  }
  for (const gameType of BLANK_PROJECT_GAME_TYPES) {
    const blank = await native(() =>
      session.createBlank({ name: "Test", destinationPath: gameType, gameType, colorMode: "mixed" }),
    );
    const empty = await inventoryProject(blank.projectPath);
    assert.deepEqual(empty.diagnostics, []);
    assert.deepEqual(empty.settings, { ...settings, defaultSceneTypeId: gameType, colorMode: "mixed" });
    assert.deepEqual(empty.scenes, [{ ...scene, type: gameType }]);
    const files = await projectFiles(blank.projectPath);
    for (const [file, content] of sampleFiles) {
      if (file !== "project/settings.gbsres" && file !== scene.resourcePath) {
        assert.equal(files.get(file), content, `${gameType}: ${file}`);
      }
    }
  }
});

test("ModRetro refuses a redirected sample before creating the destination", async (t) => {
  const runtimeRoot = await workspace(t);
  const examples = path.join(runtimeRoot, "examples");
  const templates = new URL("../../../engine/examples/", import.meta.url);
  await cp(new URL("starter", templates), path.join(examples, "starter"), { recursive: true });
  await symlink(fileURLToPath(new URL("garden", templates)), path.join(examples, "garden"));
  const session = new ProjectSession({ runtimeRoot, workspaceRoot: runtimeRoot });
  const input = { name: "Sample", template: "starter", destinationPath: "game" };
  await assert.rejects(native(() => session.create(input)), { code: "INVALID_PROJECT" });
  await assert.rejects(session.create({ ...input, destinationPath: "examples/garden/inside" }), { code: "INVALID_INPUT" });
  assert.equal((await session.create(input)).projectRoot, path.join(runtimeRoot, "game"));
});
