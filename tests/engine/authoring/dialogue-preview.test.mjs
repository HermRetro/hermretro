import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { copyFile, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { PNG } from "pngjs";

import { previewDialogue } from "../../../engine/src/authoring/dialogue-preview.js";
import { analyzeDialogue } from "../../../engine/src/authoring/dialogue.js";
import { withToolProfile } from "../../../engine/src/shared/offered.js";
import { START } from "../crafted-project.mjs";
import { copyStarter } from "../support.mjs";

const chromatic = (action) => withToolProfile({ "hermretro/modretro": true }, action);

// Compare the decoded pixels from Chromatic 1.0.35, independent of PNG compression.
async function pixels(project, input) {
  const image = await previewDialogue(project, { sceneId: START, ...input, outputPath: "preview.png" });
  const bytes = await readFile(path.join(path.dirname(project), image.path));
  return createHash("sha256").update(PNG.sync.read(bytes).data).digest("hex");
}

test("ModRetro measures and paginates against the three-line Chromatic frame", async (t) => {
  const project = await copyStarter(t);
  const text = "A\nB\nC\nD";
  const result = await chromatic(() => analyzeDialogue(project, { text, includeSuggestion: true }));
  assert.deepEqual(result.layout, {
    screenWidth: 160,
    screenHeight: 144,
    maxWidthPx: 128,
    maxVisibleLines: 3,
    avatarPresent: false,
  });
  assert.equal(result.diagnosticCounts.PAGE_OVERFLOW, 1);
  assert.deepEqual(result.suggestion.pages, ["A\nB\nC", "D"]);
  assert.equal("maxWidthPx" in result.events[0], false);
  assert.equal("maxVisibleLines" in result.events[0], false);
  assert.equal((await analyzeDialogue(project, { text })).valid, true);
});

test("ModRetro insets the frame and leaves the drawing area independent of the analysis width", async (t) => {
  const project = await copyStarter(t);
  const input = { text: "Good day" };
  const bottom = await chromatic(() => pixels(project, input));
  assert.equal(bottom, "edeb75331ccd56471e420f6d8add15d70ffad37bcc7b4262b26c836254edec93");
  assert.equal(await chromatic(() => pixels(project, { ...input, maxWidthPx: 16 })), bottom);
  assert.equal(
    await chromatic(() => pixels(project, { text: "A\nB\nC\nD", maxVisibleLines: 10 })),
    "9df889c976529f9ea4a94c1bf56ce6d20f27d44766bac1e020000e393c1c7f3e",
  );
  // The regular GB Studio preview keeps its full-width frame.
  assert.equal(await pixels(project, input), "4c30ac0918f5d80a72c403454d7c04e69f4f57005ae2d961efc92a602753170e");
});

test("ModRetro respects a top-positioned event with an avatar and ignores GB Studio box overrides", async (t) => {
  const project = await copyStarter(t);
  const root = path.dirname(project);
  const avatar = path.join(root, "assets/avatars/guide.png");
  await copyFile(new URL("../../../engine/examples/starter/assets/sprites/marker.png", import.meta.url), avatar);
  const metadata = {
    id: "guide",
    _resourceType: "avatar",
    name: "Guide",
    filename: "guide.png",
    width: 16,
    height: 16,
  };
  await writeFile(avatar + ".gbsres", JSON.stringify(metadata));
  const file = path.join(root, "project/scenes/start/scene.gbsres");
  const scene = JSON.parse(await readFile(file, "utf8"));
  const args = { text: "Good day", textX: 6, textY: 2, showFrame: false, position: "top", avatarId: "guide" };
  scene.script = [{ id: "intro", command: "EVENT_TEXT", args }];
  await writeFile(file, JSON.stringify(scene));

  const event = { sceneId: START, eventId: "intro" };
  const { layout } = await chromatic(() => analyzeDialogue(project, event));
  assert.equal(layout.maxWidthPx, 104);
  assert.equal(
    await chromatic(() => pixels(project, event)),
    "bf219be274c47d0947b0bdc5a5a440fb124ffa8c8c63ed8515c29f05d8fa7a0f",
  );
  assert.equal(await pixels(project, event), "ae131502cbead00bbe36047bcaa885f61d2fbe08d1054c3fe7764eb444a9a1d1");
});
