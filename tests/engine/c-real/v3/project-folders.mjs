import { mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { temporaryFolder } from "../../c-game-fixture.mjs";

// The compilers key their object caches by project path. Keep the path stable
// within one test worker, but always create a new, empty directory for a game.
export async function projectFolders(worker) {
  const parent = await temporaryFolder(worker, "v3-");
  return async (t, prefix) => {
    const folder = path.join(parent, prefix);
    try {
      await mkdir(folder);
    } catch (error) {
      // A test can have several games open at once.
      if (error.code === "EEXIST") return temporaryFolder(t, prefix);
      throw error;
    }
    t.after(() => rm(folder, { recursive: true, force: true }));
    return folder;
  };
}
