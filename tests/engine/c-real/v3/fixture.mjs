import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { runtimeExecutablePaths } from "../../../../engine/src/platform.js";
import { cStudio } from "../../c-game-fixture.mjs";

const toolchain = process.env.GB_STUDIO_TOOLCHAIN_ROOT;
export const paths = toolchain && runtimeExecutablePaths(toolchain);
export const skip =
  !paths || !existsSync(paths.gbdkCompiler) || !existsSync(paths.emulatorPython)
    ? "Set GB_STUDIO_TOOLCHAIN_ROOT to test V3 with GBDK and PyBoy"
    : false;
export const meta = { "hermretro/runtime": 3, "hermretro/playtests": true };

export async function compose(t, code) {
  const { execFile } = await import("node:child_process");
  const { promisify } = await import("node:util");
  const studio = await cStudio(t, "Workshop", meta);
  await studio.write("assets/art/make.py", code);
  await promisify(execFile)(paths.emulatorPython, ["-B", "assets/art/make.py"], { cwd: studio.root, timeout: 30000 });
  const build = await studio.call("rom_build");
  assert.ok(build.rom, JSON.stringify(build.diagnostics));
  assert.ok(build.routeChecks?.results?.length, JSON.stringify(build.routeChecks));
  for (const row of build.routeChecks.results) assert.equal(row.status, "passed", JSON.stringify(row));
  return { ...studio, build };
}
