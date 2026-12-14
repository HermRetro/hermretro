import { mkdtemp, rm } from "node:fs/promises";
import path from "node:path";

// Keep the backup cleanup local to this invocation, away from retained evidence.
export async function withMovies(root, body) {
  const folder = await mkdtemp(path.resolve(root, "movies-"));
  try {
    return await body({ HERMRETRO_MOVIE_DIR: folder, TMPDIR: folder });
  } finally {
    await rm(folder, { recursive: true, force: true });
  }
}
