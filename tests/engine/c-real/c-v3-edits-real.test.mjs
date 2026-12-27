import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import test from "node:test";
import { promisify } from "node:util";
import { skip } from "./v3/fixture.mjs";

test("incremental V3 edits match clean ROMs, symbols and diagnostics", { skip }, async () => {
  const command = ["--import", "./tests/engine/register.mjs", "tools/engine/compare_builds.mjs", "--v3"];
  const { stdout } = await promisify(execFile)(process.execPath, command, { timeout: 180000 });
  const cases = stdout
    .trim()
    .split("\n")
    .map((line) => JSON.parse(line));
  assert.deepEqual(
    cases.map(({ id }) => id),
    ["unchanged", "check", "art", "map", "rule", "setting", "plugin"],
  );
  for (const { id, reuse } of cases) {
    if (["art", "map", "rule", "plugin"].includes(id)) assert.equal(reuse.compiled, 1, id);
  }
});
