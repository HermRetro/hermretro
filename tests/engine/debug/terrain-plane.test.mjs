import assert from "node:assert/strict";
import test from "node:test";
import { deflateSync } from "node:zlib";

import { terrainPlane } from "../../../engine/src/debug/terrain-plane.js";

const frame = 53;
const pack = (cells) => deflateSync(Buffer.from(cells)).toString("base64");
const room = { width: 160, height: 144 };

function read({ edits = [], count = edits.length, paused = frame, camera = room, cells, ...overrides } = {}) {
  const spec = {
    materials: [
      [0, 0, 0],
      [0, 0, 1],
      [1, 0, 4],
    ],
    collision: {
      width: 20,
      height: 18,
      first: 4,
      changes: 16,
      cells: pack(cells ?? new Uint8Array(360).fill(1)),
      ...overrides,
    },
  };
  const offsets = new Map([["hr_progress.changed", 0]]);
  const memory = Buffer.alloc(1 + 4 * edits.length);
  memory[0] = count;
  for (const [i, [region, offset, tile]] of edits.entries()) {
    const key = "hr_progress.changes[" + i + "].";
    const at = 1 + 4 * i;
    offsets.set(key + "region", at);
    offsets.set(key + "offset", at + 2);
    offsets.set(key + "tile", at + 3);
    memory.writeUInt16LE(region, at);
    memory[at + 2] = offset;
    memory[at + 3] = tile;
  }
  const symbols = {
    variable(name) {
      assert.ok(offsets.has(name), name);
      return { name, offset: offsets.get(name), length: name.endsWith(".region") ? 2 : 1 };
    },
  };
  const service = {
    inspect({ offset, length }) {
      return { frame: paused, hex: memory.subarray(offset, offset + length).toString("hex") };
    },
  };
  return terrainPlane(service, symbols, frame, camera, spec);
}

test("the collision view reads only in-room cells and applies edits without changing the source", async () => {
  const at = await read({
    edits: [
      [3, 0, 2],
      [4, 0, 0],
      [7, 19, 2],
      [8, 0, 2],
    ],
  });
  assert.equal(at(19, 17), 4);
  assert.equal(at(0, 0), 0);
  assert.equal(at(1, 0), 1);
  assert.equal(at(20, 0), undefined);
  assert.equal(at(0, -1), undefined);
  assert.equal((await read({ changes: 0 }))(19, 17), 1);
});

test("bad dimensions, cell ids, mutation records and frame changes cannot yield a terrain diagnosis", async () => {
  for (const [options, message] of [
    [{ first: 5999 }, /does not match/],
    [{ camera: { width: 144, height: 144 } }, /does not match/],
    [{ cells: [0, 1] }, /Invalid debug terrain/],
    [{ cells: new Uint8Array(360).fill(4) }, /Invalid debug terrain/],
    [{ cells: new Uint8Array(1_000_000) }, /larger|length|buffer/i],
    [{ count: 17 }, /exceed/],
    [{ edits: [[7, 20, 1]] }, /Invalid terrain edit/],
    [{ edits: [[4, 0, 3]] }, /Invalid terrain edit/],
    [{ paused: 54 }, /Frame changed/],
  ])
    await assert.rejects(read(options), message);
});
