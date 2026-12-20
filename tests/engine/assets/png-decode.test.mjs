import assert from "node:assert/strict";
import { deflateSync } from "node:zlib";
import test from "node:test";
import { PNG } from "pngjs";

import { decodePngBytes, decodeValidatedPng, validatePixels } from "../../../engine/src/assets/png.js";

let crcTable;
function crc32(bytes) {
  if (!crcTable) {
    crcTable = new Uint32Array(256);
    for (let n = 0; n < 256; n += 1) {
      let c = n;
      for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      crcTable[n] = c >>> 0;
    }
  }
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i += 1) c = crcTable[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const header = Buffer.alloc(8);
  header.writeUInt32BE(data.length, 0);
  header.write(type, 4, 4, "ascii");
  const body = Buffer.concat([header.subarray(4), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([header, data, crc]);
}

function makePng({ width, height, colorType, depth = 8, interlace = 0, plte, trns, rawScanlines, extraChunks = [] }) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = depth;
  ihdr[9] = colorType;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = interlace;
  const chunks = [
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    ...(plte ? [chunk("PLTE", plte)] : []),
    ...(trns ? [chunk("tRNS", trns)] : []),
    ...extraChunks,
    chunk("IDAT", deflateSync(rawScanlines)),
    chunk("IEND", Buffer.alloc(0)),
  ];
  return Buffer.concat(chunks);
}

test("decodeValidatedPng matches pngjs pixel-for-pixel across all 5 PNG filter types and 8-bit color types", () => {
  const width = 16;
  const height = 12;
  // Test all 5 filter types (0=None, 1=Sub, 2=Up, 3=Avg, 4=Paeth) via pngjs encoder and raw scanlines.
  for (const filterType of [0, 1, 2, 3, 4]) {
    const src = new PNG({ width, height });
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        const i = (y * width + x) * 4;
        src.data[i] = (x * 17 + y * 9) & 0xff;
        src.data[i + 1] = (x * 5 + y * 23) & 0xff;
        src.data[i + 2] = ((x ^ y) * 13) & 0xff;
        src.data[i + 3] = (x + y) % 3 === 0 ? 128 : 255;
      }
    }
    const bytes = PNG.sync.write(src, { colorType: 6, filterType });
    const fast = decodeValidatedPng(bytes);
    const ref = PNG.sync.read(bytes, { checkCRC: true });
    assert.deepEqual(fast.data, ref.data, `RGBA filterType=${filterType}`);
  }

  // RGB (colorType 2) with and without tRNS (filters 0..4 across rows; keyed non-zero pixels in unfiltered row 0)
  const rgbRows = Buffer.alloc(height * (width * 3 + 1));
  for (let y = 0; y < height; y += 1) {
    const row = y * (width * 3 + 1);
    rgbRows[row] = y % 5;
    for (let x = 0; x < width; x += 1) {
      const px = row + 1 + x * 3;
      if (y === 0 && x % 5 === 0) {
        rgbRows[px] = 7;
        rgbRows[px + 1] = 14;
        rgbRows[px + 2] = 21;
      } else {
        rgbRows[px] = (x * 7 + y * 11) & 0xff;
        rgbRows[px + 1] = (x * 13 + y * 5) & 0xff;
        rgbRows[px + 2] = (x * 3 + y * 17) & 0xff;
      }
    }
  }
  for (const trns of [undefined, Buffer.from([0, 7, 0, 14, 0, 21])]) {
    const bytes = makePng({ width, height, colorType: 2, trns, rawScanlines: rgbRows });
    const decoded = decodeValidatedPng(bytes).data;
    assert.deepEqual(decoded, PNG.sync.read(bytes, { checkCRC: true }).data);
    if (trns) assert.deepEqual([...decoded.subarray(0, 4)], [0, 0, 0, 0], "keyed RGB pixel zeroes RGBA like pngjs");
  }

  // Indexed (colorType 3) with PLTE + tRNS
  const plte = Buffer.from([7, 24, 33, 48, 104, 80, 134, 192, 108, 224, 248, 207]);
  const trns = Buffer.from([0, 128, 255]);
  const idxRows = Buffer.alloc(height * (width + 1));
  for (let y = 0; y < height; y += 1) {
    const row = y * (width + 1);
    idxRows[row] = 0;
    for (let x = 0; x < width; x += 1) idxRows[row + 1 + x] = (x + y) % 4;
  }
  const idxBytes = makePng({ width, height, colorType: 3, plte, trns, rawScanlines: idxRows });
  assert.deepEqual(decodeValidatedPng(idxBytes).data, PNG.sync.read(idxBytes, { checkCRC: true }).data);

  // Grayscale (colorType 0) with non-zero tRNS key and Grayscale+Alpha (colorType 4)
  const grayRows = Buffer.alloc(height * (width + 1));
  for (let y = 0; y < height; y += 1) {
    const row = y * (width + 1);
    grayRows[row] = 0;
    for (let x = 0; x < width; x += 1) grayRows[row + 1 + x] = (x + y) % 4 === 0 ? 77 : (x * 15 + y * 19) & 0xff;
  }
  const grayBytes = makePng({ width, height, colorType: 0, trns: Buffer.from([0, 77]), rawScanlines: grayRows });
  const grayDecoded = decodeValidatedPng(grayBytes).data;
  assert.deepEqual(grayDecoded, PNG.sync.read(grayBytes, { checkCRC: true }).data);
  assert.deepEqual([...grayDecoded.subarray(0, 4)], [0, 0, 0, 0], "keyed grayscale pixel zeroes RGBA like pngjs");

  const gaRows = Buffer.alloc(height * (width * 2 + 1));
  for (let y = 0; y < height; y += 1) {
    const row = y * (width * 2 + 1);
    gaRows[row] = 1;
    for (let x = 0; x < width * 2; x += 1) gaRows[row + 1 + x] = (x * 13 + y * 3) & 0xff;
  }
  const gaBytes = makePng({ width, height, colorType: 4, rawScanlines: gaRows });
  assert.deepEqual(decodeValidatedPng(gaBytes).data, PNG.sync.read(gaBytes, { checkCRC: true }).data);
});

test("decodePngBytes rejects corrupted CRCs and unknown critical chunks", () => {
  const src = new PNG({ width: 8, height: 8 });
  src.data.fill(255);
  const valid = PNG.sync.write(src);

  const badCrc = Buffer.from(valid);
  badCrc[badCrc.length - 1] ^= 0xff;
  assert.throws(() => decodePngBytes(badCrc), /CRC|INVALID_PNG/i);

  const unknownCritical = makePng({
    width: 4,
    height: 4,
    colorType: 6,
    rawScanlines: Buffer.alloc(4 * (4 * 4 + 1)),
    extraChunks: [chunk("ABCD", Buffer.from([1, 2, 3]))],
  });
  assert.throws(() => decodePngBytes(unknownCritical), /critical|INVALID_PNG/i);
});

test("validatePixels validates backgrounds and sprites accurately without allocating on valid pixels", () => {
  const bg = {
    width: 2,
    height: 1,
    data: Buffer.from([0x07, 0x18, 0x21, 255, 0xe0, 0xf8, 0xcf, 255]),
  };
  validatePixels(bg, "background", false);
  validatePixels({ width: 1, height: 1, data: Buffer.from([12, 34, 56, 255]) }, "background", true);
  assert.throws(
    () => validatePixels({ width: 1, height: 1, data: Buffer.from([12, 34, 56, 255]) }, "background", false),
    /cannot contain #0c2238/,
  );
  assert.throws(
    () => validatePixels({ width: 1, height: 1, data: Buffer.from([0x07, 0x18, 0x21, 128]) }, "background", true),
    /opaque/,
  );

  const sprite = {
    width: 2,
    height: 1,
    data: Buffer.from([1, 2, 3, 0, 0x65, 0xff, 0x00, 255]),
  };
  validatePixels(sprite, "sprite", false);
  assert.throws(
    () => validatePixels({ width: 1, height: 1, data: Buffer.from([0x65, 0xff, 0x00, 100]) }, "sprite", false),
    /partially transparent/,
  );
  assert.throws(
    () => validatePixels({ width: 1, height: 1, data: Buffer.from([0x11, 0x22, 0x33, 255]) }, "sprite", false),
    /cannot contain #112233/,
  );
});
