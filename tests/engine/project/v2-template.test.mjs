import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { cStudio, standInToolchain } from "../c-game-fixture.mjs";
import { PROJECT_TEMPLATES } from "../../../engine/src/project/project-session.js";

test("the private capability chooses V2 for a new C game without changing public templates", async (t) => {
  assert.deepEqual(PROJECT_TEMPLATES, ["starter", "c"]);
  for (const version of [undefined, "2", 1, 2]) {
    const {root, attempt} = await cStudio(t, "Starter", {"hermretro/runtime":version});
    const config = JSON.parse(await readFile(path.join(root,"gbdk.json"),"utf8"));
    assert.equal(config.hermretro, version === 2 ? 2 : undefined);
    assert.equal(config.name, "Starter");
    for (const file of ["src/core.c","src/save.c","src/baked/index.json","assets/art/make.py"]) {
      assert.equal(existsSync(path.join(root, file)), version === 2, file);
    }
    const other = await attempt("project_create",{name:"Other",destinationPath:path.join(root,"other"),template:"v2"});
    assert.equal(other.isError,true);
  }
});

test("a foundation is private to a V2 C creation and never selects a caller-supplied directory", async (t) => {
  const { root, attempt } = await cStudio(t, "Initial", {"hermretro/runtime":2});
  const destinationPath = path.join(root,"other");
  for (const [version, template, choice] of [[1,"c","bare"], [2,"starter","bare"], [2,"c","../c"], [2,"c",null]]) {
    const result = await attempt("project_create",{name:"Other",destinationPath,template},{
      "hermretro/runtime":version,"hermretro/foundation":choice,
    });
    assert.equal(result.isError,true);
    assert.match(result.content[0].text,/bare or runtime/);
    assert.equal(existsSync(destinationPath),false);
  }
});

test("V2 summaries distinguish converted art and route names from tested goals", async (t) => {
  const { call, attempt, write } = await cStudio(t, "Bay", { "hermretro/runtime": 2 });
  await write("play-routes.json", JSON.stringify({ "lost-star": [], "cross": { moves: [] } }));
  const info = await call("project_inspect", { summary: true });
  assert.deepEqual(info.lastConversion.scenes, ["coast"]);
  assert.deepEqual(info.lastConversion.poses, ["ship_fly", "star_glow"]);
  assert.equal(info.lastConversion.rooms, undefined);
  assert.deepEqual(info.routeNames, ["lost-star", "cross"]);
  assert.equal(info.routeChecks, undefined);
  assert.ok(info.bakedFiles > 0);
  assert.ok(info.sources.includes("src/main.c"));
  assert.ok(info.sources.every((name) => !name.startsWith("src/baked/")));
  const legacy = (await attempt("project_inspect", {summary:true}, {})).structuredContent;
  assert.equal(legacy.lastConversion, undefined);
  assert.equal(legacy.routeNames, undefined);
  assert.ok(legacy.sources.includes("src/baked/art.c"));
  const game = {rooms:[null,"night",null], loop:"immediate", restart:"manual", fields:[], groups:{},
    rules:0, checks:[], poses:[], native:false, detached:false};
  await write("src/baked/index.json", JSON.stringify({game}));
  const mixed = (await call("project_inspect", {summary:true})).lastConversion;
  assert.equal(mixed.rooms, 3);
  assert.deepEqual(mixed.scenes, ["night"]);
  assert.equal(mixed.loop, "immediate");
  await write("src/baked/index.json", JSON.stringify({ game: { scenes:["../escape"], poses: [] } }));
  await write("play-routes.json", JSON.stringify({ "wrong name": [] }));
  const invalid = await call("project_inspect", { summary: true });
  assert.equal(invalid.lastConversion, undefined);
  assert.equal(invalid.routeNames, undefined);
  assert.ok(invalid.sources.includes("src/baked/art.c"));
});

test("unconverted V2 art is refused before compiler startup, with no implicit execution", async (t) => {
  const compiler = await standInToolchain(t);
  const previous = process.env.GB_STUDIO_TOOLCHAIN_ROOT;
  process.env.GB_STUDIO_TOOLCHAIN_ROOT = compiler.toolchainRoot;
  t.after(() => {
    if (previous === undefined) delete process.env.GB_STUDIO_TOOLCHAIN_ROOT;
    else process.env.GB_STUDIO_TOOLCHAIN_ROOT = previous;
  });
  const {root, attempt} = await cStudio(t, "Fresh", {"hermretro/runtime":2});
  const marker = path.join(root,"should-not-run");
  await writeFile(path.join(root,"assets/art/make.py"),"open('should-not-run','w').close()\n");
  for (const tool of ["rom_build", "c_check"]) {
    const result = await attempt(tool);
    assert.equal(result.isError,true);
    assert.match(result.content[0].text,/assets\/art\/make.py/);
    assert.deepEqual(await compiler.calls(),[]);
    assert.equal(existsSync(marker),false);
  }
});
