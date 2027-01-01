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
    { dash: Array(9).fill({ inputs: "a:2" }) },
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

test("V3 compact routes are scoped to the editable V3 runtime and validate each pair", async (t) => {
  const { root } = await cGame(t);
  const project = { format: "c", projectRoot: root };
  const read = (version) => savedSteps({ savedRoute: "twist" }, async () => project, true, version);
  const save = (steps) => writeFile(path.join(root, "play-routes.json"), JSON.stringify({ twist: steps }));
  const variables = { "coil[2].length:u16": 65535, turns: -32768 };
  await save({ steps: [{ inputs: "-:2" }, ["a:3 -:1", variables]], screens: [1] });
  assert.deepEqual((await read(3)).route[1], {
    inputs: [{ buttons: ["a"], frames: 3 }, { buttons: [], frames: 1 }],
    expect: { variables },
  });
  await save([["a:3", variables]]);
  for (const version of [undefined, 2]) await assert.rejects(read(version));
  await save(Array(9).fill(["a:3", variables]));
  await assert.rejects(read(3), /steps.*8/);
  const fields = Object.fromEntries(Array.from({ length: 16 }, (_, i) => ["v" + i, i]));
  await save([["a:2", fields]]);
  assert.deepEqual((await read(3)).route[0].expect.variables, fields);
  const many = { ...fields, extra: 1 };
  for (const pair of [
    ["a:2"], ["a:2", {}], ["a:2", many], ["a:2", { length: 65536 }], ["a:2", { length: 1.5 }],
    ["a:2", { "coil.": 1 }], ["a:2", variables, 3], [123, variables],
    ["a:2", { turns: 1, ["__proto__"]: 0 }],
  ]) {
    await save([pair]);
    await assert.rejects(read(3), /twist at steps.0.*globals/);
  }
  await save([["a:0", variables]]);
  await assert.rejects(read(3), /twist at steps.0.inputs/);
  await save([["left+right:4", variables]]);
  await assert.rejects(read(3), /opposite directions/);
});

test("32 short V3 checks share the same file budget as four long checks", async (t) => {
  const { root } = await cGame(t);
  const file = path.join(root, "play-routes.json");
  const read = (version) => savedSteps({ savedRoute: "r0" }, async () => ({ format: "c", projectRoot: root }), true, version);
  const save = (count, frames) => writeFile(file, JSON.stringify(
    Object.fromEntries(Array.from({ length: count }, (_, i) => ["r" + i, [{ inputs: "-:" + frames }]])),
  ));
  await save(32, 450);
  assert.equal((await read(3)).route[0].inputs[0].frames, 450);
  await assert.rejects(read(2), /up to 4 /);
  await assert.rejects(read(), /up to 4 /);
  await save(33, 1);
  await assert.rejects(read(3), /up to 32 /);
  await save(32, 451);
  await assert.rejects(read(3), /14400/);
});
