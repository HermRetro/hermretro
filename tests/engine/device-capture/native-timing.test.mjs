import assert from "node:assert/strict";
import test from "node:test";

import { createTimingDiagnostics } from "../../../engine/src/device-capture/native-timing-diagnostics.js";

test("the timing sampler reads only native and integer-doubled Chromatic fixtures", (t) => {
  const pixels = new Uint8ClampedArray(160 * 144 * 4).fill(255);
  function ink(x, y) {
    const offset = (y * 160 + x) * 4;
    pixels.fill(0, offset, offset + 3);
  }
  // The fixture has four hex zeroes, and all sixteen binary bits clear.
  for (let i = 0; i < 16; i++) ink(17 + i * 8, 68);
  for (let i = 0; i < 4; i++) {
    [0x38, 0x44, 0x4c, 0x54, 0x64, 0x44, 0x38, 0].forEach((row, y) => {
      for (let x = 0; x < 8; x++) if (row & (0x80 >> x)) ink(64 + i * 8 + x, 32 + y);
    });
  }
  const calls = [];
  const context = {
    drawImage(image, ...bounds) { calls.push([this.imageSmoothingEnabled, ...bounds]); },
    getImageData: () => ({ data: pixels }),
  };
  const previous = globalThis.document;
  t.after(() => {
    if (previous === undefined) delete globalThis.document;
    else globalThis.document = previous;
  });
  globalThis.document = { createElement: () => ({ getContext: () => context }) };
  const diagnostics = createTimingDiagnostics(0);
  for (const [naturalWidth, naturalHeight] of [[160, 144], [320, 288], [320, 144]]) {
    diagnostics.observe({ naturalWidth, naturalHeight }, { submittedAt: 10 });
  }
  const summary = diagnostics.summary(1000);
  assert.equal(summary.valid, 2);
  assert.equal(summary.invalid, 1);
  assert.equal(summary.firstCounter, 0);
  assert.deepEqual(calls, Array(2).fill([false, 0, 0, 160, 144]));
});
