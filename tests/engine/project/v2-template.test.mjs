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
