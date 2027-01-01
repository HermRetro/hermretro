// Replay edits through the production builder, without touching the input projects.
// One JSON line per pair. Source copies and the warm-up are outside the edit timings.
import assert from "node:assert/strict";
import { mkdtemp, readFile, realpath, rename, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildCGame } from "../../engine/src/build/c-build.js";
import { stageCSources } from "../../engine/src/build/c-sources.js";
import { v3Edits, verifyEdit } from "./v3_edits.mjs";

const toolchainRoot = process.env.GB_STUDIO_TOOLCHAIN_ROOT;
if (!toolchainRoot) throw new Error("Set GB_STUDIO_TOOLCHAIN_ROOT to a prepared toolchain.");
const starter = fileURLToPath(new URL("../../engine/examples/v2", import.meta.url));

async function compile(projectRoot, runtimeVersion) {
  const project = { projectRoot, projectPath: path.join(projectRoot, "gbdk.json"), format: "c" };
  const start = performance.now();
  const { result, sourcesDigest } = await buildCGame(project, { toolchainRoot, runtimeVersion });
  const ms = Math.round(performance.now() - start);
  if (!result.success) throw new Error(JSON.stringify(result.diagnostics ?? result.stderr));
  assert.equal(
    Boolean(result.incremental),
    Boolean(runtimeVersion),
    "Use matching runtime descriptors in both snapshots.",
  );
  const rom = await readFile(result.rom.path);
  const debug = await readFile(result.rom.path + ".debug/build.json");
  const codes = (result.diagnostics ?? []).map((item) => item.code);
  return { ms, ...result.incremental, sha256: result.rom.sha256, codes, sourcesDigest, rom, debug };
}

function timings({ ms, reused, compiled, codes }) {
  return { ms, reused, compiled, codes };
}

async function measure(dir, pair, index) {
  const active = path.join(dir, "current");
  const next = path.join(dir, "next");
  const clean = path.join(dir, "clean");
  await stageCSources(pair.before, active, "gbdk.json");
  await stageCSources(pair.after, next, "gbdk.json");
  if (pair.edit) {
    const main = path.join(next, "src/main.c");
    const source = await readFile(main, "utf8");
    const edited = source.replace(...pair.edit);
    assert.notEqual(edited, source, "Update the example edit to match the starter.");
    await writeFile(main, edited);
  }
  await stageCSources(next, clean, "gbdk.json");
  const version = JSON.parse(await readFile(path.join(active, "gbdk.json"), "utf8")).hermretro;
  assert.ok([2, 3].includes(version), "Choose a V2 or V3 project.");
  assert.equal(JSON.parse(await readFile(path.join(next, "gbdk.json"), "utf8")).hermretro, version);
  const first = await compile(active, version);
  assert.equal(first.reused, 0);
  await rename(active, path.join(dir, "prior"));
  await rename(next, active);

  // Alternate order. The cache belongs to the worker and keys by game root.
  const builds = {};
  const order = index % 2 ? ["clean", "reuse"] : ["reuse", "clean"];
  if (pair.ordinary) order.splice(index % 3, 0, "ordinary");
  for (const name of order)
    builds[name] = await compile(name === "reuse" ? active : clean, name === "ordinary" ? undefined : version);
  assert.equal(builds.clean.reused, 0);
  for (const item of Object.values(builds)) {
    assert.equal(item.sourcesDigest, builds.clean.sourcesDigest);
    assert(item.rom.equals(builds.clean.rom), "ROM bytes differ for " + pair.id);
  }
  assert(builds.clean.debug.equals(builds.reuse.debug), "Type information differs for " + pair.id);
  assert.deepEqual(builds.clean.codes, builds.reuse.codes);
  if (file === "--v3") verifyEdit(pair.id, first, builds.reuse);
  console.log(
    JSON.stringify({
      id: pair.id,
      order,
      changed: first.sourcesDigest !== builds.reuse.sourcesDigest,
      sha256: builds.reuse.sha256,
      sources: builds.reuse.sourcesDigest,
      first: timings(first),
      ...Object.fromEntries(Object.entries(builds).map(([name, build]) => [name, timings(build)])),
    }),
  );
}

const file = process.argv[2];
const samples = [
  { id: "unchanged", ordinary: true, before: starter, after: starter },
  { id: "dash", ordinary: true, before: starter, after: starter, edit: ["boost = 8;", "boost = 10;"] },
  { id: "turn", ordinary: true, before: starter, after: starter, edit: ["y -= 2;", "y -= 3;"] },
];
// macOS commonly supplies a temporary path through /var. Stage projects
// under their real directory so the builder can reject links inside a game.
const work = await realpath(await mkdtemp(path.join(os.tmpdir(), "runtime-")));
try {
  const pairs =
    file === "--v3" ? await v3Edits(work, toolchainRoot) : file ? JSON.parse(await readFile(file, "utf8")) : samples;
  for (const [index, pair] of pairs.entries()) {
    await measure(path.join(work, String(index)), pair, index);
  }
} finally {
  await rm(work, { recursive: true, force: true });
}
