// Opt-in, no model. Compile the broken and healthy starters, plus each partial C repair, using the real toolchain.
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { cp, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { buildRom } from "../../../../engine/src/build/build.js";
import { buildCGame } from "../../../../engine/src/build/c-build.js";
import { runtimeExecutablePaths } from "../../../../engine/src/platform.js";
import { discoverProject } from "../../../../engine/src/project/project.js";

const root = fileURLToPath(new URL("../../../../", import.meta.url));
const toolchainRoot = process.env.GB_STUDIO_TOOLCHAIN_ROOT;
assert.ok(toolchainRoot, "Set GB_STUDIO_TOOLCHAIN_ROOT to the development toolchain folder.");
const { emulatorPython } = runtimeExecutablePaths(toolchainRoot);

const reset = "  FAIL B + Right resets exactly to spawn";
const overlap = "  FAIL Green win stays visible at exact overlap";

async function check(game, kind, failures, extraFailures = kind === "gbdk" ? [reset, overlap] : []) {
  const result = kind === "gbdk"
    ? (await buildCGame(await discoverProject(game), { toolchainRoot })).result
    : await buildRom({ projectRoot: game, projectPath: "project.gbsproj", colorMode: "gbc", toolchainRoot });
  assert.equal(result.success, true, JSON.stringify(result.diagnostics));
  const probe = spawnSync(emulatorPython, ["-I", "tools/dev/bench/probe.py", kind, result.outputPath], {
    cwd: root, encoding: "utf8", timeout: 60000,
  });
  const observed = probe.stdout.split("\n").filter((line) => line.startsWith("FAIL "));
  assert.equal(probe.status, failures.length ? 1 : 0, probe.stderr + probe.stdout);
  assert.deepEqual(observed, failures);
  assert.deepEqual(probe.stdout.split("\n").filter((line) => line.startsWith("  FAIL ")), extraFailures);
  assert.equal(probe.stdout.match(/^  (PASS|FAIL) /gm)?.length ?? 0, kind === "gbdk" ? 2 : 0);
  assert.equal(probe.stdout.match(/^(PASS|FAIL) /gm)?.length, kind === "gbdk" ? 4 : 6);
}

for (const kind of ["gbstudio", "gbdk"]) {
  test(`repair probes distinguish a broken ${kind} starter from the original`, async (t) => {
    const temp = await mkdtemp(path.join(tmpdir(), "repair-"));
    t.after(() => rm(temp, { recursive: true, force: true }));
    const trial = path.join(temp, "trial");
    const game = path.join(trial, "game");
    const original = path.join(temp, "original");
    await cp(path.join(root, kind === "gbdk" ? "engine/examples/c" : "tests/engine/fixtures/starter"), original, { recursive: true });
    execFileSync("python", ["tools/dev/bench/repair.py", kind, trial], { cwd: root });
    if (kind === "gbstudio") {
      await check(game, kind, ["FAIL Courier visible facing up"]);
    } else {
      const hidden = "FAIL Gold target visible at spawn";
      const shortcut = "FAIL Distant A leaves play active";
      const file = path.join(game, "src/main.c");
      const seeded = await readFile(file, "utf8");
      await check(game, kind, [hidden, shortcut]);
      await writeFile(file, seeded.replace("dx >= -109", "dx >= -9"));
      await check(game, kind, [hidden]);
      const visible = seeded.replace("RGB(0,0,0), RGB(2,4,8)", "RGB(0,0,0), RGB(31,24,8)");
      await writeFile(file, visible);
      await check(game, kind, [shortcut]);
      await writeFile(file, visible.replace("dx >= -109", "dx >= -90"));
      await check(game, kind, [shortcut]); // fixed only at spawn
      const repaired = visible.replace("dx >= -109", "dx >= -9");
      await writeFile(file, repaired);
      await check(game, kind, []); // another valid shade of gold
      const resetFirst = (text) => text.replace("if (!cleared)", "else if (!cleared)");
      const showWin = repaired.replace("        move_sprite(0,", "        if (cleared && x == tx && y == ty) hide_sprite(0); else move_sprite(0,");
      await writeFile(file, resetFirst(repaired));
      await check(game, kind, [], [overlap]);
      await writeFile(file, showWin);
      await check(game, kind, [], [reset]);
      await writeFile(file, resetFirst(showWin));
      await check(game, kind, [], []);
    }
    await check(original, kind, []);
  });
}
