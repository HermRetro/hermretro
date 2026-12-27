// Built-in edit cases for compare_builds.mjs. Only the repository's own
// converter runs, in new folders. External pairs are always data-only.
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { stageCSources } from "../../engine/src/build/c-sources.js";
import { runtimeExecutablePaths } from "../../engine/src/platform.js";

const starter = fileURLToPath(new URL("../../engine/examples/v3", import.meta.url));
const recipe = `from hermretro import Game
g = Game("Workshop")
g.use("drift", speed=2)
g.terrain("#", ["12"*4]*8, "solid")
g.room("yard", ["."*20]*16+["#."*10,"#"*20])
g.sprite("leaf","12...... 122..... 1223.... 13333... .1333... ...1.... ....1... .....1..")
g.draw("leaf","hrp_drift_x","hrp_drift_y")
g.check("edge","left:54",hrp_drift_x=0)
g.build()
`;

const changes = [
  ["unchanged", null, null],
  ["check", "left:54", "left:60"],
  ["art", "13333...", "13233..."],
  ["map", '"#."*10', '".#"*10'],
  ["rule", 'g.draw("leaf",', 'g.on("pressed & J_A","hrp_drift_y=30")\ng.draw("leaf",'],
  ["setting", "speed=2", "speed=3"],
  ["plugin", "HR(y) = 68;", "HR(y) = 60;"],
];

export async function v3Edits(work, toolchainRoot) {
  const python = runtimeExecutablePaths(toolchainRoot).emulatorPython;
  const pairs = [];
  const before = path.join(work, "unchanged");
  for (const [id, from, to] of changes) {
    const after = path.join(work, id);
    await stageCSources(starter, after, "gbdk.json", 3);
    const plugin = id === "plugin";
    const file = path.join(after, plugin ? "assets/plugins/drift/src/plugin.c" : "assets/art/make.py");
    const original = plugin ? await readFile(file, "utf8") : recipe;
    const source = from ? original.replace(from, to) : original;
    if (from) assert.notEqual(source, original, "Update V3 edit " + id);
    await writeFile(file, source);
    if (plugin) await writeFile(path.join(after, "assets/art/make.py"), recipe);
    const args = ["-B", "assets/art/make.py", ...(plugin ? ["accept", "drift"] : [])];
    await promisify(execFile)(python, args, { cwd: after, timeout: 30000 });
    pairs.push({ id, before, after });
  }
  return pairs;
}

export function verifyEdit(id, first, reused) {
  const codeChange = id !== "unchanged" && id !== "check";
  assert.equal(reused.sourcesDigest !== first.sourcesDigest, id !== "unchanged", id + " source identity");
  assert.equal(reused.sha256 !== first.sha256, codeChange, id + " ROM identity");
  assert.equal(reused.compiled > 0, codeChange, id + " compiled objects");
  if (["art", "map", "rule", "plugin"].includes(id)) {
    assert.ok(reused.reused > 0, id + " should reuse untouched objects");
  }
}
