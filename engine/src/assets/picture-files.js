import { rm } from "node:fs/promises";
import { decodePng, loadPng } from "../graphics/graphics.js";
import { exclusiveWrite } from "./asset-imports.js";
import { assetError } from "./asset-common.js";

/** The source picture: a PNG in the project, or one from outside it given as its bytes. */
export async function loadSource(projectRoot, input) {
  if ((input.sourcePath === undefined) === (input.sourcePng === undefined)) {
    assetError("INVALID_INPUT", "Give the picture as sourcePath or as sourcePng, one of them.");
  }
  if (input.sourcePath !== undefined) {
    return loadPng(projectRoot, input.sourcePath);
  }
  const content = Buffer.from(input.sourcePng, "base64");
  return { content, image: decodePng(content, "sourcePng") };
}
/** New files only, and all of them or none. */
export async function writeNew(files) {
  const created = [];
  try {
    for (const [filename, content] of files) {
      await exclusiveWrite(filename, content, created);
    }
  } catch (error) {
    await Promise.allSettled(created.map((filename) => rm(filename, { force: true })));
    throw error;
  }
}
