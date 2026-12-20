import assert from "node:assert/strict";
import test from "node:test";
import { checkLayout, screenLayout } from "../../../engine/src/tool-domains/screen-layout.js";

test("native label bounds and visible sprite intersections use zero-based box indices", () => {
  const layout = screenLayout.parse([
    { x: 88, y: 88, text: "LEAD BALLOON" },
    { x: 140, y: 84, width: 16, height: 16 },
    { x: 88, y: 136, text: "123456789" },
    { x: -2, y: -4, width: 16 },
    { x: 160, y: 88, width: 5 },
    { x: 0, y: 140, width: 88 },
  ]);
  assert.deepEqual(checkLayout(layout), {
    boxes: 6,
    clipped: [
      { index: 0, right: 24 },
      { index: 3, left: 2, top: 4 },
      { index: 4, right: 5 },
      { index: 5, bottom: 4 },
    ],
    overlaps: [[0, 1]],
  });
});

test("geometry requires a bounded box or one line of tile text", () => {
  const box = { x: 0, y: 0, width: 160, height: 144 };
  for (const invalid of [
    [],
    Array(13).fill(box),
    ...[
      { text: "a" },
      { width: 0 },
      { x: 0.1 },
      { height: -1 },
      { width: undefined },
      { width: undefined, text: "a\nb" },
    ].map((change) => [{ ...box, ...change }]),
  ]) {
    assert.equal(screenLayout.safeParse(invalid).success, false);
  }
  assert.deepEqual(checkLayout(screenLayout.parse([box])), { boxes: 1, clipped: [], overlaps: [] });
});
