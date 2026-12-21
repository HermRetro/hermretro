import assert from "node:assert/strict";
import { cp, mkdtemp, readFile, readdir, realpath, rm, symlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { runSceneTest } from "../../../engine/src/build/scene-test.js";
import { engineServer } from "../c-game-fixture.mjs";

const starter = fileURLToPath(new URL("../fixtures/starter/", import.meta.url));
const toolchain = process.env.GB_STUDIO_TOOLCHAIN_ROOT;

async function game(t) {
  const projectRoot = await realpath(await mkdtemp(path.join(tmpdir(), "scene-test-")));
  t.after(() => rm(projectRoot, { recursive: true, force: true }));
  await cp(starter, projectRoot, { recursive: true });
  const projectPath = path.join(projectRoot, "project.gbsproj");
  const settings = () => readFile(path.join(projectRoot, "project/settings.gbsres"), "utf8");
  const testStart = { sceneId: JSON.parse(await settings()).startSceneId, x: 3, y: 6 };
  return { projectRoot, projectPath, settings, testStart };
}

test("an invalid temporary start never edits the game or boots a ROM", async (t) => {
  const project = await game(t);
  const { settings, testStart } = project;
  const before = await settings();
  for (const extra of [{ recording: {} }, { romPath: "build/game.gb" }, { debugMode: "source" }]) {
    await assert.rejects(runSceneTest(project, {}, { testStart, ...extra }), /testStart alone/);
  }
  await assert.rejects(runSceneTest({ ...project, format: "c" }, {}, { testStart }), /testStart alone/);
  for (const invalid of [{ sceneId: "unknown" }, { x: 255 }]) {
    await assert.rejects(runSceneTest(project, {}, { testStart: { ...testStart, ...invalid } }), /existing scene/);
  }
  await symlink(project.projectPath, path.join(project.projectRoot, "assets/link"));
  await assert.rejects(runSceneTest(project, {}, { testStart }), /unlinked/);
  assert.equal(await settings(), before);
});

test(
  "Run Scene boots a disposable ROM and leaves the ordinary build playable",
  {
    skip: !toolchain && "needs the compiler and PyBoy",
  },
  async (t) => {
    const { projectRoot, testStart, settings } = await game(t);
    const attempt = await engineServer(t, projectRoot, toolchain);
    async function call(name, args) {
      const result = await attempt(name, args);
      assert.notEqual(result.isError, true, name + " " + result.content[0]?.text?.slice(0, 500));
      return result.structuredContent;
    }
    const { scenes } = await call("project_inventory");
    const { scene } = await call("scene_create", { name: "Later stage", backgroundId: scenes[0].backgroundId });
    const edited = await call("settings_update", { settings: { startX: 5 } });
    assert.match(edited.startReminder, /Permanent/);
    const before = await settings();
    const built = await call("rom_build", { outputPath: "build/game.gbc" });
    assert.ok(built.success, JSON.stringify(built.diagnostics));
    const bytes = await readFile(built.outputPath);
    const files = await readdir(path.join(projectRoot, "build"));
    assert.equal(built.opening.sceneId, testStart.sceneId);
    assert.equal(built.opening.x, 5);
    const spawn = { ...testStart, sceneId: scene.id };
    const trial = await call("emulator_run", { testStart: spawn });
    assert.deepEqual(trial.testStart, spawn);
    assert.notEqual(trial.romSha256, built.rom.sha256);
    assert.ok(trial.testOnly);
    await call("emulator_step", { buttons: ["right"], frames: 6 });
    assert.equal(await settings(), before);
    assert.deepEqual(await readFile(built.outputPath), bytes);
    assert.deepEqual(await readdir(path.join(projectRoot, "build")), files);
    const release = await call("emulator_run", { romPath: built.outputPath, restart: true });
    assert.equal(release.romSha256, built.rom.sha256);
    await call("emulator_close");
  },
);
