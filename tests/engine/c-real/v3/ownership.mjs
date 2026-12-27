import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { promisify } from "node:util";
import { compose, paths, skip } from "./fixture.mjs";

test("native ownership survives reconversion and the ROM always executes the edited unit", { skip }, async (t) => {
  const make = `from hermretro import Game
g = Game(count=2)
g.check("start","-:6",count=2)
g.build(own=["art.c"])`;
  const { root, call, write, attempt, build } = await compose(t, make);
  const inspect = await call("project_inspect", { summary: true });
  assert.deepEqual(inspect.lastConversion.editableUnits, ["art.c"]);
  const file = "src/baked/art.c";
  assert.ok(inspect.sources.includes(file));
  const original = await readFile(root + "/" + file, "utf8");
  const edited = original.replace("count = 2", "count = 3");
  assert.notEqual(edited, original);
  await write(file, edited);
  const changed = await call("rom_build");
  assert.notEqual(changed.rom.sha256, build.rom.sha256);
  assert.equal(changed.verification, "failed");
  assert.equal(changed.routeChecks.results[0].observed.variables[0].value, 3);
  await write("assets/art/make.py", make.replace('"-:6",count=2', '"-:6",count=3'));
  await promisify(execFile)(paths.emulatorPython, ["-B", "assets/art/make.py"], { cwd: root, timeout: 30000 });
  assert.equal(await readFile(root + "/" + file, "utf8"), edited);
  const retested = await call("rom_build");
  assert.equal(retested.verification, "passed");
  assert.equal(retested.incremental.compiled, 0);
  assert.equal(retested.rom.sha256, changed.rom.sha256);
  await write("src/baked/art.h", "// accidental edit\n");
  const bad = await attempt("rom_build");
  assert.match(JSON.stringify(bad), /src\/baked\/art\.h/);
  assert.ok(!bad.structuredContent?.rom);
});
