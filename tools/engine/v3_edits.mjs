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

async function generate(python, root, game, pluginEdit) {
  await stageCSources(starter, root, "gbdk.json", 3);
  await writeFile(path.join(root, "assets/art/make.py"), game);
  const args = ["-B", "assets/art/make.py"];
  if (pluginEdit) {
    const file = path.join(root, "assets/plugins/drift/src/plugin.c");
    const original = await readFile(file, "utf8");
    const updated = original.replace(...pluginEdit);
    assert.notEqual(updated, original, "Update V3 plugin edit");
    await writeFile(file, updated);
    args.push("accept", "drift");
  }
  await promisify(execFile)(python, args, { cwd: root, timeout: 30000 });
}

export async function v3Edits(work, toolchainRoot) {
  const python = runtimeExecutablePaths(toolchainRoot).emulatorPython;
  const pairs = [];
  const before = path.join(work, "unchanged");
  for (const [id, from, to] of changes) {
    const after = path.join(work, id);
    const plugin = id === "plugin";
    const game = from && !plugin ? recipe.replace(from, to) : recipe;
    if (from && !plugin) assert.notEqual(game, recipe, "Update V3 edit " + id);
    await generate(python, after, game, plugin ? [from, to] : null);
    pairs.push({ id, before, after });
  }

  // Keep target and boot probe fixed. Changing the pad count must invalidate
  // the input interrupt in core.c in both directions, including 4 back to 1.
  const sgb = recipe.replace('Game("Workshop")', 'Game("Workshop", target="compatible")\ng.sgb.detect()');
  const solo = path.join(work, "solo");
  const multi = path.join(work, "multi");
  await generate(python, solo, sgb);
  await generate(python, multi, sgb.replace("g.build()", "g.sgb.pad(4)\ng.build()"));
  pairs.push({ id: "pads-on", before: solo, after: multi }, { id: "pads-off", before: multi, after: solo });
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
