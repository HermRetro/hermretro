import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdir, symlink } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { promisify } from "node:util";
import { temporaryFolder } from "../c-game-fixture.mjs";
import { skip } from "./v3/fixture.mjs";

test("incremental V3 edits match clean ROMs, symbols and diagnostics", { skip }, async (t) => {
  const folder = await temporaryFolder(t, "v3-edits-");
  await mkdir(path.join(folder, "private"));
  const TMPDIR = path.join(folder, "temp");
  await symlink("private", TMPDIR, "dir");
  const command = ["--import", "./tests/engine/register.mjs", "tools/engine/compare_builds.mjs", "--v3"];
  const { stdout } = await promisify(execFile)(process.execPath, command, { timeout: 180000, env: { ...process.env, TMPDIR } });
  const cases = stdout
    .trim()
    .split("\n")
    .map((line) => JSON.parse(line));
  assert.deepEqual(
    cases.map(({ id }) => id),
    ["unchanged", "check", "art", "map", "rule", "setting", "plugin", "pads-on", "pads-off"],
  );
  assert.notEqual(cases.at(-2).sha256, cases.at(-1).sha256);
  for (const { id, reuse } of cases) {
    if (["art", "map", "rule", "plugin"].includes(id)) assert.equal(reuse.compiled, 1, id);
  }
});
