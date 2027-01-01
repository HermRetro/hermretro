import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { after } from "node:test";
import { runtimeExecutablePaths } from "../../../../engine/src/platform.js";
import { cStudio, engineServer, temporaryFolder } from "../../c-game-fixture.mjs";
import { projectFolders } from "./project-folders.mjs";

const toolchain = process.env.GB_STUDIO_TOOLCHAIN_ROOT;
export const paths = toolchain && runtimeExecutablePaths(toolchain);
export const skip =
  !paths || !existsSync(paths.gbdkCompiler) || !existsSync(paths.emulatorPython)
    ? "Set GB_STUDIO_TOOLCHAIN_ROOT to test V3 with GBDK and PyBoy"
    : false;
export const projectFolder = skip ? temporaryFolder : await projectFolders({ after });
export const meta = { "hermretro/runtime": 3, "hermretro/playtests": true };

export function fixture(name) {
  return readFile(new URL(`../../fixtures/v3/${name}.py`, import.meta.url), "utf8");
}

export async function compose(t, code, files = {}) {
  const { execFile } = await import("node:child_process");
  const { promisify } = await import("node:util");
  const studio = await cStudio(t, "Workshop", meta, projectFolder);
  for (const [file, content] of Object.entries(files)) await studio.write(file, content);
  await studio.write("assets/art/make.py", code);
  await promisify(execFile)(paths.emulatorPython, ["-B", "assets/art/make.py"], { cwd: studio.root, timeout: 30000 });
  const reply = await studio.attempt("rom_build");
  assert.notEqual(reply.isError, true, reply.content[0]?.text);
  const build = reply.structuredContent;
  const images = reply.content.filter(({ type }) => type === "image").map(({ data }) => Buffer.from(data, "base64"));
  assert.ok(build.rom, JSON.stringify(build.diagnostics));
  assert.ok(build.routeChecks?.results?.length, JSON.stringify(build.routeChecks));
  for (const row of build.routeChecks.results) assert.equal(row.status, "passed", JSON.stringify(row));
  return { ...studio, build, images };
}

/** Open an existing game in an independent engine session, scoped to that copy. */
export async function reopen(t, root) {
  const request = await engineServer(t, root, toolchain, meta);
  return async (name, args) => {
    const response = await request(name, args);
    assert.notEqual(response.isError, true, response.content[0]?.text);
    return response.structuredContent;
  };
}
