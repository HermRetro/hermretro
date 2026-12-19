import assert from "node:assert/strict";
import { mkdtemp, realpath, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { compiledFont } from "../../../engine/src/events/text-overflow.js";
import { inventoryProject } from "../../../engine/src/project/project.js";
import { BLANK_PROJECT_GAME_TYPES, ProjectSession } from "../../../engine/src/project/project-session.js";
import { decodeResourceBytes } from "../../../engine/src/project/resource-codec.js";
import { projectFiles } from "../support.mjs";

const workshop = new URL("../fixtures/starter/project.gbsproj", import.meta.url);
const sample = await projectFiles(fileURLToPath(workshop));
const artwork = new Set([...sample].filter(([file]) => file.endsWith(".png")).map(([, hash]) => hash));

for (const type of ["starter", ...BLANK_PROJECT_GAME_TYPES]) {
  test(`creating a game with ${type} leaves the Workshop sample out of the project`, async (t) => {
    const workspaceRoot = await realpath(await mkdtemp(path.join(tmpdir(), "clean-start-")));
    t.after(() => rm(workspaceRoot, { recursive: true, force: true }));
    const session = new ProjectSession({ workspaceRoot });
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
