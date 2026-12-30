import assert from "node:assert/strict";
import test from "node:test";
import { PNG } from "pngjs";
import { inspectScreen } from "../../../engine/src/debug/screen.js";

test("inspect refuses mixed selectors, older runtimes and off-screen rectangles before observation", async () => {
  const emulator = { observe: assert.fail };
  for (const options of [{rect:[159,143,2,1]}, {rect:[0,0,1,0]}, {rect:[0,0,33,2]}, {offset:1}, {symbol:"hp"}]) {
    await assert.rejects(inspectScreen(emulator, {view:"screen",...options}, 3), /screen|pixel/);
  }
  await assert.rejects(inspectScreen(emulator, {view:"screen"},2), /V3 screen/);
});

test("color keys stay exact across palette changes within a frame", async () => {
  const png = new PNG({ width:160, height:144 });
  for(let i=0;i<160*144;i++) png.data.writeUInt32BE(i*256+255,4*i);
  const pngBase64 = PNG.sync.write(png).toString("base64");
  const emulator = {observe:async()=>({samples:[{frame:123,pngBase64}]})};
  const result = await inspectScreen(emulator, {view:"screen",rect:[128,112,32,32]}, 3);
  assert.equal(result.key,"RRGGBB per pixel");
  assert.equal(result.colors,1024);
  assert.equal(result.rows.at(-1).slice(-6),(160*144-1).toString(16).padStart(6,"0"));
});
