import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, symlink, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { PNG } from "pngjs";

import { gridFile } from "../../../engine/src/assets/picture-grid.js";
import { decodePng } from "../../../engine/src/graphics/graphics.js";
import { evaluateGrid } from "../../../engine/src/graphics/grid.js";
import { cStudio, engineServer, outsideFile, pngOf } from "../c-game-fixture.mjs";
import { copyStarter } from "../support.mjs";
import { chart, chartOptions } from "./keyed-grid-fixture.mjs";

const template = new URL("../../../skills/pixel-art/assets/keyed-grid-32x32.png", import.meta.url);
const ok = (result) => {
  assert.notEqual(result.isError, true, result.content[0]?.text);
  return result.structuredContent;
};

// Pinned from ModRetro 1.0.35's evaluate-grid.mjs: every JSON field (except the machine's
// absolute path), followed by the five uncompressed RGBA buffers in the helper's order.
function originalDigest(analysis, images) {
  const normalized = { ...analysis, source: { ...analysis.source, path: "" } };
  const digest = createHash("sha256").update(JSON.stringify(normalized));
  for (const image of Object.values(images)) digest.update(image.data);
  return digest.digest("hex");
}

test("the installed blank chart yields all 1,024 transparent pixels and 33 guides on both axes", async (t) => {
  const { call } = await cStudio(t);
  const bytes = await readFile(template);
  const staged = await call("graphics_grid", {
    action: "template",
    sourcePng: bytes.toString("base64"),
    outputPath: "art/chart.png",
  });
  assert.deepEqual([staged.width, staged.height], [1024, 1024]);
  assert.deepEqual(await readFile(staged.outputPath), bytes);
  const result = await call("graphics_grid", {
    sourcePath: staged.outputPath,
    outputPath: "art/review/blank.png",
    grid: "32,32,30,30",
    cells: 32,
    palette: "transparent=#ff00ff,ink=#22303a,green=#86c06c,cream=#e0f8cf",
  });
  assert.equal(result.strict.status, "pass-grid-fidelity");
  assert.equal(result.strict.groups.empty.pass, 1024);
  assert.deepEqual(result.guides, { both: true, columns: { strong: 33, pitch: 30 }, rows: { strong: 33, pitch: 30 } });
  const report = JSON.parse(await readFile(result.reportPath, "utf8"));
  const images = {};
  for (const [name, filename] of Object.entries(result.images)) {
    const image = PNG.sync.read(await readFile(filename));
    if (name.endsWith("-zoom")) assert.deepEqual([image.width, image.height], [512, 512]);
    else images[name] = image;
  }
  assert.equal(Object.keys(result.images).length, 9);
  assert.equal(originalDigest(report, images), "f6a1a3b9bd2007004ff93f4ce77c143a6fe9aa76736f8cb51d2b0f07b0aeb149");
});

test("a shifted, cropped grid yields a GB Studio sprite without altering the source palette candidate", async (t) => {
  const project = await copyStarter(t);
  const call = await engineServer(t, project, undefined);
  const bytes = chart();
  const staged = ok(
    await call("graphics_grid", {
      action: "stage",
      sourcePng: bytes.toString("base64"),
      outputPath: "art/original.png",
    }),
  );
  assert.deepEqual(await readFile(staged.outputPath), bytes);
  const result = ok(
    await call("graphics_grid", {
      ...chartOptions,
      sourcePath: staged.outputPath,
      outputPath: "art/hero.png",
    }),
  );
  assert.equal(result.strict.status, "pass-grid-fidelity");
  assert.equal(result.strict.groups.occupied.pass, 36);
  assert.equal(result.strict.groups.empty.pass, 220);
  const report = JSON.parse(await readFile(result.reportPath));
  assert.deepEqual(report.protocol.effectiveGrid, { x: 9.55, y: 7.3, pitchX: 20, pitchY: 20 });
  const raw = PNG.sync.read(await readFile(result.outputPath));
  const mapped = PNG.sync.read(await readFile(result.spritePath));
  const ink = (5 * 16 + 6) * 4;
  assert.equal(raw.data.readUInt32BE(ink), 0x22303aff);
  assert.equal(mapped.data.readUInt32BE(ink), 0x071821ff);
  assert.equal(mapped.data[3], 0);
  const imported = ok(
    await call("asset_import", {
      sourcePath: result.spritePath,
      kind: "sprite",
      sprite: { profile: "static" },
      assetPath: "assets/sprites/hero.png",
    }),
  );
  assert.equal(imported.profile, "static");
  assert.deepEqual([imported.width, imported.height], [16, 16]);
  assert.deepEqual(await readFile(staged.outputPath), bytes);
});

test("a plausible majority does not hide an edge blemish, split or missing guide", async (t) => {
  const root = path.dirname(await copyStarter(t));
  const bytes = chart({ split: true, blemish: true });
  const result = await gridFile(root, {
    ...chartOptions,
    sourcePng: bytes.toString("base64"),
    outputPath: "art/split.png",
  });
  assert.equal(result.strict.status, "reject-grid-fidelity");
  assert.equal(result.metrics.exactMajorityCenterDisagreements, 0);
  assert.deepEqual(result.strict.rejected, [[6, 5]]);
  assert.deepEqual(result.strict.review, [[9, 8]]);
  assert.deepEqual(await readFile(result.source.path), bytes);
  const report = JSON.parse(await readFile(result.reportPath));
  assert.equal(report.strict.rejectedCoordinates[0].largestMinority.pixels, 75);
  assert.equal(report.strict.reviewCoordinates[0].largestMinority.pixels, 9);
  const missing = await gridFile(root, {
    ...chartOptions,
    sourcePng: chart({ missing: true, split: true }).toString("base64"),
    outputPath: "art/partial.png",
  });
  assert.equal(missing.strict.status, "unscored-geometry");
  assert.equal(missing.strict.acquiredCells, 224);
  assert.deepEqual(missing.strict.rejected, [[6, 5]]);
  assert.equal(missing.spritePath, undefined);
  assert.equal(PNG.sync.read(await readFile(missing.outputPath)).width, 16);
});

test("grid triage and every sampled pixel match ModRetro 1.0.35 across guide and transparency choices", () => {
  const magenta = pngOf(128, 128, (x, y) =>
    (x - 4) % 30 === 0 || (y - 4) % 30 === 0
      ? [255, 0, 255, 255]
      : [x + 96, 100 + y, Math.floor(0.5 * x + 64), x % 21 === 0 ? 0 : y % 18 === 0 ? 98 : 255],
  );
  const options = { cells: 4, grid: "4,4,30,30", guide: "magenta" };
  for (const [bytes, input, expected] of [
    [chart(), chartOptions, "d0359038fd740b7f344f0897914c549bb9f0ea9a03748310be9554e30ba3054c"],
    [
      chart({ split: true, blemish: true }),
      chartOptions,
      "2c6f0d2307197f78c804ae2b3edcd6a03cba36b4ade6613bc540fbaf9dbc4d4c",
    ],
    [chart({ blemish: true }), chartOptions, "7eeec6c5927af26d9462a4c913756c2e95aec7201be82e97fda02116dccffee8"],
    [
      chart({ split: true, missing: true }),
      chartOptions,
      "37acdd6f370bd97f4c379aaec5306f9e43c809ad25ac330c80a0d84765033d33",
    ],
    [
      magenta,
      { ...options, phaseSearch: 0.4, pitchSearch: 0.2 },
      "c61249ffb52725ea5cac15672451188c2133e59bc45f920d9f0d2caad8e9c476",
    ],
    [
      magenta,
      { ...options, transparent: "none", tolerance: 24, margin: 0.15 },
      "d95483b52680cc2999de9f3056329e7dc7453d76a6557a4680948f3c1cc5a54c",
    ],
    [chart(), {}, "a96d7111d451531c2d76b4e70871bcab4eb84b3a5016fd547219cfda2860a808"],
  ]) {
    const { analysis, images } = evaluateGrid(decodePng(bytes, "test.png"), "test.png", input);
    assert.equal(originalDigest(analysis, images), expected);
  }
});

test("grid outputs stay under art/ and roll back on an existing sibling", async (t) => {
  const root = path.dirname(await copyStarter(t));
  const art = path.join(root, "art");
  await mkdir(art);
  await symlink(path.join(root, "assets"), path.join(art, "alias"));
  const outside = await outsideFile(t);
  await symlink(path.dirname(outside), path.join(art, "outside"));
  const input = { ...chartOptions, sourcePng: chart().toString("base64") };
  for (const outputPath of [
    "art/alias/c.png",
    "art/outside/c.png",
    "art/.hidden/c.png",
    "assets/x.png",
    "art/a.txt",
    "art/../../a.png",
  ]) {
    await assert.rejects(gridFile(root, { ...input, outputPath }), {
      code: /INVALID_GRID_PATH|UNSAFE_SYMLINK|PATH_OUTSIDE_PROJECT/,
    });
  }
  const existing = path.join(art, "sample-strict-overlay.png");
  await writeFile(existing, "original");
  await assert.rejects(gridFile(root, { ...input, outputPath: "art/sample.png" }), { code: "ASSET_ALREADY_EXISTS" });
  assert.equal(await readFile(existing, "utf8"), "original");
  assert.deepEqual((await readdir(art)).sort(), ["alias", "outside", "sample-strict-overlay.png"]);
});

test("bad chart geometry, palettes, oversized searches and undecodable sources write nothing", async (t) => {
  const root = path.dirname(await copyStarter(t));
  const sourcePng = chart().toString("base64");
  const evaluate = (extra) => gridFile(root, { ...chartOptions, outputPath: "art/candidate.png", sourcePng, ...extra });
  for (const bad of [
    { phaseSearch: 20, pitchSearch: 20 },
    { phaseSearch: 337 },
    { pitchSearch: -1 },
    { phaseSearch: Infinity },
    { crop: "0,0,1048,16" },
    { grid: "NaN,1,2,3" },
    { cells: 65 },
    { margin: 0.39 },
    { transparent: "unknown" },
    { spritePalette: ["#123456", "#071821", "#e0f8cf"] },
    { spritePalette: ["#071821"] },
  ])
    await assert.rejects(evaluate(bad), { code: "INVALID_GRID" });
  await assert.rejects(evaluate({ sourcePath: "extra.png" }), { code: "INVALID_INPUT" });
  await assert.rejects(evaluate({ sourcePng: "AQID" }), /valid PNG/);
  await assert.rejects(readdir(path.join(root, "art")), { code: "ENOENT" });
});
