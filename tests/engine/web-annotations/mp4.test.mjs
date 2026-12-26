import assert from "node:assert/strict";
import test from "node:test";

import { indexRecording } from "../../../engine/src/web-annotations/mp4.js";
import { editedRecording, header, recording } from "./recording-mp4.mjs";

const mp4 = (bytes) => new Blob([bytes], { type: "video/mp4;codecs=avc1.42E01F,opus" });
const bytes = async (file) => Buffer.from(await file.arrayBuffer());

function tables(index, name) {
  const rows = [];
  let at = index.indexOf(name);
  while (at !== -1) {
    const end = at - 4 + index.readUInt32BE(at - 4);
    assert.equal(index.readUInt32BE(at + 4), 0);
    const values = [];
    for (let i = at + 8; i < end; i += 4) values.push(index.readUInt32BE(i));
    rows.push(values);
    at = index.indexOf(name, end);
  }
  return rows;
}

test("the index preserves sample locations, seeking, fragment times and the 25 ms audio delay", async () => {
  const raw = recording();
  const original = mp4(raw);
  const { media: indexed } = await indexRecording(original);
  assert.equal(indexed.type, original.type);
  const data = await bytes(indexed);
  assert.equal(data.readBigUInt64BE(24), BigInt(raw.length - 16));
  assert.deepEqual(data.subarray(32, raw.length), raw.subarray(32));
  const index = data.subarray(raw.length);
  assert.equal(index.toString("ascii", 4, 8), "moov");
  assert.deepEqual(tables(index, "stts"), [[1, 4, 500], [1, 2, 1600]]);
  assert.deepEqual(tables(index, "stss"), [[2, 1, 3]]);
  assert.deepEqual(tables(index, "stsc"), [[1, 1, 2, 1], [1, 1, 1, 1]]);
  assert.deepEqual(tables(index, "stsz"), [[0, 4, 3, 2, 3, 2], [0, 2, 4, 4]]);
  assert.deepEqual(tables(index, "stco"), [
    [2, data.indexOf("pix0!"), data.indexOf("pix1!")],
    [2, data.indexOf("aud0"), data.indexOf("aud1")],
  ]);
  assert.deepEqual(tables(index, "elst"), [[1, 67, 0, 65536], [2, 25, 0xffffffff, 65536, 67, 0, 65536]]);
  assert.equal((await indexRecording(indexed)).media, indexed);
});

test("other MP4 layouts, repeated runs and out-of-range samples keep the original file", async () => {
  const missing = recording();
  missing.write("free", missing.lastIndexOf("mdat"));
  for (const raw of [missing, recording({ repeat: true }), recording({ offset: -1 }), recording({ offset: 5 })]) {
    const original = mp4(raw);
    assert.equal((await indexRecording(original)).media, original);
  }
});

test("a track with existing edits needs samples, then keeps its original timing", async () => {
  const raw = editedRecording();
  await assert.rejects(indexRecording(mp4(raw.subarray(0, raw.indexOf("moof") - 4))), /empty/);
  const file = mp4(raw);
  assert.equal((await indexRecording(file)).media, file);
});

test("a recording cut short keeps its complete fragments, or reports an empty capture", async () => {
  const raw = recording();
  const first = raw.subarray(0, raw.lastIndexOf("moof") - 4);
  const kept = await bytes((await indexRecording(mp4(first))).media);
  assert.deepEqual(await bytes((await indexRecording(mp4(raw.subarray(0, -1)))).media), kept);
  await assert.rejects(indexRecording(mp4(first.subarray(0, -1))), /empty/);
  for (let size = 1; size <= header.length; size++)
    await assert.rejects(indexRecording(mp4(header.subarray(0, size))), /empty/, `cut at byte ${size}`);
  const larger = Buffer.from(header.subarray(0, 24));
  larger.writeUInt32BE(32);
  await assert.rejects(indexRecording(mp4(larger)), /empty/);
});

test("the upload budget includes the index and keeps the longest complete prefix", async () => {
  const raw = recording();
  const first = raw.subarray(0, raw.lastIndexOf("moof") - 4);
  const one = await indexRecording(mp4(first));
  const both = await indexRecording(mp4(raw));
  assert.ok(both.media.size > raw.length);
  assert.equal((await indexRecording(mp4(raw), both.media.size)).omittedBytes, 0);
  for (const limit of [one.media.size, both.media.size - 1]) {
    const { media, omittedBytes } = await indexRecording(mp4(raw), limit);
    assert.deepEqual(await bytes(media), await bytes(one.media));
    assert.equal(omittedBytes, raw.length - first.length);
  }
  await assert.rejects(indexRecording(mp4(raw), one.media.size - 1), /limit/);
});
