import assert from "node:assert/strict";
import test from "node:test";

import { emulatorSchemas, inspectionOptions } from "../../../engine/src/tool-domains/emulator-schemas.js";

const inspect = (input, version = 3) => inspectionOptions(emulatorSchemas.emulatorInspect.parse(input), version);

test("sprite queries and raw OAM reads keep separate options in V3", () => {
  const sprites = { view: "oam", limit: 2, visibleOnly: true, includeScanlineSummary: false };
  const bytes = { view: "memory", region: "oam", offset: 0, length: 2 };
  assert.deepEqual(inspect({ ...sprites, region: "oam" }), sprites);
  assert.deepEqual(inspect({ ...bytes, limit: 2 }), bytes);
  for (const offset of [0, 36, 39]) {
    assert.deepEqual(inspect({ ...sprites, offset }), { ...sprites, offset });
    assert.deepEqual(inspect({ ...sprites, offset }, 2), sprites);
  }
  for (const field of [{ length: 1 }, { bank: 0 }, { region: "wram" }]) {
    assert.throws(() => inspect({ ...sprites, ...field }), /raw OAM bytes/);
    assert.deepEqual(inspect({ ...sprites, ...field }, 2), sprites);
  }
  for (const field of [{ visibleOnly: true }, { includeScanlineSummary: true }, { limit: 1 }]) {
    assert.throws(() => inspect({ ...bytes, ...field }), /raw bytes|conflicting limit/);
    assert.deepEqual(inspect({ ...bytes, ...field }, 2), bytes);
  }
});

test("V3 distinguishes I/O addresses from relative HRAM offsets", () => {
  const query = (offset) => ({ view: "memory", region: "hram", offset, length: 1 });
  for (const offset of [0, 0x7e]) assert.deepEqual(inspect(query(offset)), query(offset));
  for (const offset of [0xff00, 0xff40, 0xff7f, 0xffff])
    assert.throws(() => inspect(query(offset)), /Hardware registers.*0xff80/);
});

test("route parsing never drops or overwrites an assertion while trimming identifiers", () => {
  const parse = (variables) => emulatorSchemas.emulatorStep.safeParse({
    route: [{ inputs: "a:2", expect: { variables } }],
  });
  for (const key of ["__proto__", " __proto__ ", " hp", "hp "]) {
    const parsed = parse({ hp: 1, [key]: 0 });
    assert.equal(parsed.success, false);
    assert.match(parsed.error.message, key.includes("__proto__") ? /Unsupported variable name/ : /distinct variable names/);
  }
  assert.deepEqual(parse({ " hp ": 1 }).data.route[0].expect.variables, { hp: 1 });
});
