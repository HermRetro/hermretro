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
    { rect: [1, 0, 1, 1], length: 1 },
    { offset: 1 },
    { symbol: "hp" },
    { visibleOnly: true },
  ]) {
    await assert.rejects(inspectScreen(emulator, { view: "screen", ...options }, 3), /screen|pixel/);
  }
  await assert.rejects(inspectScreen(emulator, { view: "screen" }, 2), /V3 screen/);
});

test("a crop can request its most frequent colors without losing less common pixels", async () => {
  const png = new PNG({ width: 160, height: 144 });
  png.data.fill(255);
  const colors = [0x001122, 0x00aa00, 0xaabbcc, 0x001122, 0x00aa00, 0x001122, 0x001122, 0x001122];
  for (const [i, rgb] of colors.entries()) {
    const offset = (17 + Math.floor(i / 4)) * 160 + 9 + (i % 4);
    png.data.writeUIntBE(rgb, 4 * offset, 3);
  }
  const pngBase64 = PNG.sync.write(png).toString("base64");
  const emulator = { observe: async () => ({ samples: [{ frame: 43, pngBase64 }] }) };
  const crop = { view: "screen", rect: [9, 17, 4, 2] };
  const pixels = await inspectScreen(emulator, crop, 3);
  assert.equal(pixels.topRGB, undefined);
  assert.equal(pixels.colors, 3);
  assert.deepEqual(pixels.rows, [".12.", "1..."]);
  assert.deepEqual(await inspectScreen(emulator, { ...crop, limit: 2 }, 3), {
    ...pixels,
    topRGB: { "001122": 5, "00aa00": 2 },
  });
});

test("a paged crop counts colors beyond the first page and retains the original row budget", async () => {
  const png = new PNG({ width: 160, height: 144 });
  png.data.fill(255, 25 * 160 * 4);
  const pngBase64 = PNG.sync.write(png).toString("base64");
  const emulator = { observe: async () => ({ samples: [{ frame: 90, pngBase64 }] }) };
  const page = await inspectScreen(emulator, { view: "screen", rect: [0, 0, 160, 60], limit: 1 }, 3);
  assert.deepEqual(page.topRGB, { ffffff: 35 * 160 });
  assert.equal(page.rows.length, 25);
  assert.deepEqual(page.next, [0, 25, 160, 35]);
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
  const result = await inspectScreen(emulator, { view: "screen", rect: [128, 112, 32, 32], limit: 40 }, 3);
  assert.equal(result.key, "RRGGBB per pixel");
  assert.equal(result.colors, 1024);
  assert.equal(Object.keys(result.topRGB).length, 40);
  assert.equal(result.topRGB[result.rows[0].slice(0, 6)], 1);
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
