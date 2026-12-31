import assert from "node:assert/strict";
import test from "node:test";
import { PNG } from "pngjs";
import { inspectScreen } from "../../../engine/src/debug/screen.js";

test("inspect refuses mixed selectors, older runtimes and off-screen rectangles before observation", async () => {
  const emulator = { observe: assert.fail };
  for (const options of [
    { rect: [159, 143, 2, 1] },
    { rect: [0, 0, 1, 0] },
    { rect: [0, 0, 161, 2] },
    { rect: [-1, 0, 1, 1] },
    { rect: [1, 0, 1, 1], limit: 1 },
    { offset: 1 },
    { symbol: "hp" },
    { visibleOnly: true },
  ]) {
    await assert.rejects(inspectScreen(emulator, { view: "screen", ...options }, 3), /screen|pixel/);
  }
  await assert.rejects(inspectScreen(emulator, { view: "screen" }, 2), /V3 screen/);
});

test("V3 screen requests can include the real OAM scanline summary", async () => {
  const pngBase64 = PNG.sync.write(new PNG({ width: 160, height: 144 })).toString("base64");
  const scanlineSummary = { peakObjects: 11, hardwareLimit: 10, overLimitScanlines: 3, peakScanlines: [1, 2, 3] };
  const emulator = {
    observe: async () => ({ samples: [{ frame: 25, pngBase64 }] }),
    inspect: async (options) => {
      assert.deepEqual(options, { view: "oam", limit: 1, includeScanlineSummary: true, visibleOnly: false });
      return { scanlineSummary, objects: [{ index: 0 }] };
    },
  };
  const result = await inspectScreen(emulator, { view: "screen", includeScanlineSummary: true }, 3);
  assert.equal(result.frame, 25);
  assert.deepEqual(result.scanlineSummary, scanlineSummary);
  assert.equal(result.objects, undefined);
  assert.equal(result.density.length, 18);
});

test("color keys stay exact across palette changes within a frame", async () => {
  const png = new PNG({ width: 160, height: 144 });
  for (let i = 0; i < 160 * 144; i++) png.data.writeUInt32BE(i * 256 + 255, 4 * i);
  const pngBase64 = PNG.sync.write(png).toString("base64");
  const emulator = { observe: async () => ({ samples: [{ frame: 123, pngBase64 }] }) };
  const result = await inspectScreen(emulator, { view: "screen", rect: [128, 112, 32, 32] }, 3);
  assert.equal(result.key, "RRGGBB per pixel");
  assert.equal(result.colors, 1024);
  assert.equal(result.rows.at(-1).slice(-6), (160 * 144 - 1).toString(16).padStart(6, "0"));
});

test("full-width strips and multi-page reads preserve every pixel without moving", async () => {
  const png = new PNG({ width: 160, height: 144 });
  for (let y = 0; y < 144; y++) {
    for (let x = 0; x < 160; x++) png.data.writeUInt32BE(((x + y) % 4) * 256 + 255, (y * 160 + x) * 4);
  }
  const pngBase64 = PNG.sync.write(png).toString("base64");
  const emulator = { observe: async () => ({ samples: [{ frame: 50, pngBase64 }] }) };
  let next = [0, 0, 160, 144];
  let line = 0;
  while (next) {
    const page = await inspectScreen(emulator, { view: "screen", rect: next }, 3);
    assert.deepEqual(page.rect, [0, line, 160, page.rows.length]);
    assert.ok(page.rows.length * 160 <= 4096);
    for (const row of page.rows) {
      assert.equal(row.length, 160);
      for (let x = 0; x < 160; x++) assert.equal(parseInt(page.key[row[x]], 16), (x + line) % 4);
      line++;
    }
    next = page.next;
  }
  assert.equal(line, 144);
  const top = await inspectScreen(emulator, { view: "screen", limit: 2 }, 3);
  assert.equal(Object.keys(top.topRGB).length, 2);
});
