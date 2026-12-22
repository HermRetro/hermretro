// Run Scene for the CLI. Compile only a private copy and boot it without
// publishing a build, a debug receipt, a recording, or a new player ROM.
import { lstat, mkdir, mkdtemp, readdir, realpath, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { updateSettings } from "../authoring/scene-edits.js";
import { inventoryProject } from "../project/project.js";
import { createIsolatedBuildDirectory, removeIsolatedBuildDirectory } from "./build-directories.js";
import { readRegularBytes, resolveOutputWithinRoot } from "./build-paths.js";
import { buildRom } from "./build.js";

async function copySources(project, destination, signal) {
  let remaining = 256 * 1024 * 1024;
  let entries = 20000;
  async function copy(relative) {
    signal?.throwIfAborted();
    if (--entries < 0) throw new Error("Too many files for a temporary scene test. Use the normal build.");
    const source = path.join(project.projectRoot, relative);
    const target = path.join(destination, relative);
    const info = await lstat(source);
    if (info.isDirectory() && (await realpath(source)) === source) {
      await mkdir(target);
      for (const name of await readdir(source)) await copy(path.join(relative, name));
      return;
    }
    if (!info.isFile() || info.nlink !== 1) throw new Error("Scene tests need regular, unlinked project files.");
    const bytes = await readRegularBytes(source, Math.min(remaining, 64 * 1024 * 1024), relative);
    remaining -= bytes.length;
    await writeFile(target, bytes, { flag: "wx" });
  }
  const descriptor = path.basename(project.projectPath);
  await copy(descriptor);
  const names = await readdir(project.projectRoot);
  for (const dir of ["project", "assets", "plugins"]) {
    if (names.includes(dir)) await copy(dir);
  }
  return path.join(destination, descriptor);
}

async function boot(root, outputPath, emulator, options, signal) {
  // The emulator opens ROMs only in its selected workspace. Transfer just the
  // finished bytes, then discard the temporary file once PyBoy has loaded it.
  const build = await resolveOutputWithinRoot(root, "build");
  await mkdir(build, { recursive: true });
  if ((await realpath(build)) !== build) throw new Error("Scene tests need a real build directory.");
  const folder = await mkdtemp(path.join(build, ".scene-"));
  try {
    const rom = path.join(folder, "test.gbc");
    await writeFile(rom, await readRegularBytes(outputPath, 8 * 1024 * 1024, "Scene ROM"), { flag: "wx" });
    const { romPath, ...running } = await emulator.run(rom, { ...options, restart: true }, "rom", signal);
    return running;
  } finally {
    await rm(folder, { recursive: true, force: true });
  }
}

export async function runSceneTest(project, emulator, input, signal) {
  const { testStart, initialFrames, cgb } = input;
  if (
    project.format === "c" ||
    input.romPath !== undefined ||
    input.recording ||
    input.tryInput ||
    input.debugMode === "source"
  ) {
    throw new Error(
      "Use testStart alone for a temporary native scene. Use the regular ROM for recording or source debug.",
    );
  }
  const root = await createIsolatedBuildDirectory(project.projectRoot);
  try {
    const projectPath = await copySources(project, root, signal);
    const { scenes } = await inventoryProject(projectPath);
    const { sceneId, x, y } = testStart;
    const scene = scenes.find((item) => item.id === sceneId);
    if (!scene || x >= scene.width || y >= scene.height)
      throw new Error("Choose an existing scene and a tile within it.");
    await updateSettings(projectPath, { startSceneId: sceneId, startX: x, startY: y });
    const result = await buildRom({ projectRoot: root, projectPath, signal });
    if (!result.success)
      throw new Error("Temporary scene build failed. " + JSON.stringify(result.diagnostics ?? []).slice(0, 800));
    const running = await boot(project.projectRoot, result.outputPath, emulator, { initialFrames, cgb }, signal);
    return {
      ...running,
      testStart,
      testOnly: "Temporary scene. Verify progression from the normal ROM before delivery.",
    };
  } finally {
    await removeIsolatedBuildDirectory(root, project.projectRoot);
  }
}
