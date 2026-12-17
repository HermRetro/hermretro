import path from "node:path";
import { GameStudioProjectError } from "../project/project-error.js";

// GBDK 4.5.0's lcc aborts with a buffer overflow when the folder it runs from is longer than this (measured).
export const LCC_FOLDER_MAX_BYTES = 115;

export function checkLccPath(lcc) {
  if (Buffer.byteLength(path.dirname(lcc)) > LCC_FOLDER_MAX_BYTES) {
    throw new GameStudioProjectError(
      "TOOLCHAIN_PATH_TOO_LONG",
      `GBDK's lcc aborts when its folder's path is longer than ${LCC_FOLDER_MAX_BYTES} bytes, and this one is longer: ${path.dirname(lcc)}. Prepare the toolchain in a folder with a shorter path, then build again.`,
    );
  }
}
