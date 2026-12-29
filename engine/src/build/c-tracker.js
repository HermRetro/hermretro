import { copyFile, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import { compilerDirectories } from "../platform.js";
import { GameStudioProjectError } from "../project/project-error.js";
import { exists, resolveExistingWithinRoot } from "./build-paths.js";

// GBDK links within the staging directory. Use the driver distributed with
// the selected compiler and never accept a library path from a game.
export async function stageTracker(toolchain, staging) {
  const local = "build/hUGEDriver.lib";
  for (const dir of compilerDirectories(toolchain)) {
    const library = path.join(dir, "appData", "engine", "gbvm", "lib", "hUGEDriver.lib");
    if (!(await exists(library))) continue;
    const source = await resolveExistingWithinRoot(toolchain, library);
    if (!(await stat(source)).isFile()) continue;
    await mkdir(path.join(staging, "build"), { recursive: true });
    await copyFile(source, path.join(staging, local));
    return ["-Wl-kbuild", "-Wl-lhUGEDriver.lib"];
  }
  throw new GameStudioProjectError(
    "TOOLCHAIN_UNAVAILABLE",
    "Tracker playback needs hUGEDriver.lib. Prepare the GB Studio toolchain before building the game.",
  );
}
