import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import test from "node:test";
import { promisify } from "node:util";
import { compose, paths, skip } from "./fixture.mjs";

test("private helpers retain file diagnostics and invalidate only the including game unit", { skip }, async (t) => {
  const file = "assets/art/logic/board.c";
  const source = "static void place(void) {\n\n    stones += STEP;\n}\n";
  const script = `from hermretro import Game
g=Game(stones=0)
g.helper("#define STEP 5").helper(file="logic/board.c")
g.controls(a="place()")
g.check("place","a:6 -:4",stones=5)
g.build()`;
  const { root, call, write, attempt } = await compose(t, script, { [file]: source });
  const { lastConversion } = await call("project_inspect", { summary: true });
  assert.deepEqual(lastConversion.helpers, [file]);
  const convert = () => promisify(execFile)(paths.emulatorPython, ["-B", "assets/art/make.py"], { cwd: root });
  await write(file, source.replace("STEP", "BROKEN"));
  assert.equal((await attempt("rom_build")).isError, true);
  await convert();
  const bad = await attempt("rom_build");
  const failure = bad.structuredContent ?? JSON.parse(bad.content[0].text);
  assert.ok(
    failure.diagnostics?.some((d) => d.resourcePath === file && d.line === 3),
    JSON.stringify(failure),
  );
  await write(file, source.replace("STEP", "STEP + 1"));
  await convert();
  const edited = await call("rom_build");
  assert.equal(edited.incremental.compiled, 1);
  assert.equal(edited.verification, "failed");
  assert.equal(edited.routeChecks.results[0].observed.variables[0].value, 6);
});
