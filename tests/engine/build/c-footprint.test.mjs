import assert from "node:assert/strict";
import path from "node:path";
import { link, symlink, writeFile } from "node:fs/promises";
import test from "node:test";
import { cGame, outsideFile } from "../c-game-fixture.mjs";
import { objectAreas, objectFootprint } from "../../../engine/src/build/c-footprint.js";

function object(...areas) {
  return [
    "XL4",
    "H " + areas.length.toString(16).toUpperCase() + " areas 1 global symbols",
    "M test",
    "S __start Ref00000000",
    ...areas.map(([name, size, flags = 0, address = 0]) => "A " + name + " size " + size + " flags " + flags + " addr " + address),
    "T 00 00",
    "R 00 00",
    "",
  ].join("\n");
}

test("GBDK object areas use hexadecimal sizes and keep separate initializer, work and high RAM costs", () => {
  const text = object(
    ["_CODE", "4A9"], ["_CODE_255", "34a7"], ["_DATA", "8E0"], ["_INITIALIZED", 4],
    ["_INITIALIZER", 4], ["_HRAM", "10"], ["_DABS", 0, 8], ["_GSINIT", 3],
    ["_CODE", 2, 8, "C000"], ["_OTHER", "A"], ["_HOME", 5],
  );
  for (const input of [text, text.replaceAll("\n", "\r\n")]) {
    assert.deepEqual(objectAreas(input), { rom: 0x4a9 + 0x34a7 + 12, wram: 0x8e4, hram: 16, unclassified: 12 });
  }
  assert.deepEqual(objectAreas(object(["_CODE", 0])), {});
  assert.equal(objectAreas(text.replace("XL4", "QH2")), undefined);
  assert.equal(objectAreas(text.replace("4A9", "XXXX")), undefined);
  assert.equal(objectAreas(text.slice(0, text.indexOf("A _OTHER"))), undefined);
});

test("source costs group related plugins and keep RAM-heavy files in a bounded shortlist", async (t) => {
  const sources = [
    "src/baked/plugin_hrp_local__leaf_impl.c", "src/baked/plugin_hrp_local__leaf_part_grow.c",
    "src/baked/game_motion.c", "src/baked/art_tiles.c", "src/baked/music_score.c", "src/custom.c",
  ];
  const objects = sources.map((_, i) => "obj/" + i + ".o");
  const files = Object.fromEntries(objects.map((name, i) => [name, object(["_CODE_255", 6 - i], ["_DATA", i])]));
  const { root } = await cGame(t, files);
  const result = await objectFootprint(root, sources, objects);
  assert.equal(result.measured, 6);
  assert.equal(result.rom, 21);
  assert.equal(result.wram, 15);
  assert.deepEqual(result.largestSystems[0], { system: "local.leaf", rom: 11, wram: 1 });
  assert.deepEqual(result.largestFiles.map((row) => row.source), [...sources.slice(0, 3), ...sources.slice(3).reverse()]);
});

test("partial object measurements omit linked, missing and malformed inputs", async (t) => {
  const { root } = await cGame(t, { "good.o": object(["_CODE", "1A"]), "bad.o": "not an object" });
  const outside = await outsideFile(t, "outside.o");
  await writeFile(outside, object(["_CODE", "F000"]));
  await link(outside, path.join(root, "linked.o"));
  await symlink(outside, path.join(root, "symlink.o"));
  const objects = ["good.o", "linked.o", "bad.o", "missing.o", "symlink.o"];
  assert.deepEqual(await objectFootprint(root, objects.map((name) => "src/" + name + ".c"), objects), {
    measured: 1, unmeasured: 4, rom: 26, largestFiles: [{ source: "src/good.o.c", rom: 26 }],
  });
});
