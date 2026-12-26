import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { link, symlink, writeFile } from "node:fs/promises";
import { cGame, outsideFile } from "../c-game-fixture.mjs";
import { checkRoutes, savedSteps } from "../../../engine/src/tool-domains/saved-routes.js";

test("route lookup is scoped to the selected game, rereads edits and never takes a file path", async (t) => {
  const { root } = await cGame(t);
  const project = { format: "c", projectRoot: root };
  const select = async () => project;
  const load = () => savedSteps({ savedRoute: "dash" }, select, true);
  const save = (contents) => writeFile(path.join(root, "play-routes.json"), JSON.stringify(contents));
  assert.equal(await checkRoutes(project, {}), undefined);
  await assert.rejects(load, /Unknown route/);
  await assert.rejects(
    savedSteps({ savedRoute: "dash" }, () => assert.fail(), false),
    /HermRetro/,
  );
  await assert.rejects(savedSteps({ savedRoute: "dash", buttons: [] }, select, true), /alone/);
  for (const inputs of ["right:8", "left:4"]) {
    await save({ dash: [{ inputs }] });
    assert.deepEqual(await load(), { route: [{ inputs }] });
  }
  for (const invalid of [
    { "../game": [] },
    { dash: [{ inputs: "a:2", expect: { scene: "other" } }] },
    { dash: [] },
    { dash: [{ inputs: "a:2", unknown: true }] },
    { a: [], b: [], c: [], d: [], e: [] },
    "x".repeat(32768),
  ]) {
    await save(invalid);
    assert.equal((await checkRoutes(project, {})).status, "error");
    await assert.rejects(load);
  }
  await save({});
  assert.equal(await checkRoutes(project, {}), undefined);
});

test("V2 file routes pool the same four frame budgets including every possible wait", async (t) => {
  const { root } = await cGame(t);
  const project = { format: "c", projectRoot: root };
  const load = () => savedSteps({ savedRoute: "ending" }, async () => project, true, true);
  const wait = { inputs: "-:3600", until: { variable: "done", equals: 1 } };
  const save = (frames) => writeFile(path.join(root, "play-routes.json"), JSON.stringify({
    ending: [wait, wait, wait], shortcut: [{ inputs: [{ buttons: ["a"], frames }] }],
  }));
  await save(3600);
  assert.equal((await load()).route.length, 3);
  await writeFile(path.join(root, "play-routes.json"), JSON.stringify({ ending: [wait, { inputs: "a:x" }] }));
  await assert.rejects(load, /ending at steps\.1\.inputs/);
  await writeFile(path.join(root, "play-routes.json"), JSON.stringify({
    ending: [wait, wait, wait], shortcut: [{ inputs: "a:3600" }, { inputs: "-:1" }],
  }));
  await assert.rejects(load, /14400/);
  const result = await checkRoutes(project, {}, undefined, undefined, undefined, { images: [] });
  assert.equal(result.status, "error");
  assert.match(result.problem, /14400/);
});

test("a build refuses linked route files before reading them", async (t) => {
  const source = await outsideFile(t);
  await writeFile(source, "{}");
  for (const make of [link, symlink]) {
    const { root } = await cGame(t);
    await make(source, path.join(root, "play-routes.json"));
    assert.equal((await checkRoutes({ projectRoot: root }, {})).status, "error");
  }
});
