import { assetError } from "./asset-common.js";
import { PNG_SIGNATURE } from "../shared/bytes.js";
import { modretro } from "../shared/offered.js";
import zlib, { inflateSync } from "node:zlib";
import { PNG } from "pngjs";
import { resolveProjectPath } from "../project/project-files.js";
import path from "node:path";
import { open } from "node:fs/promises";
export const MAX_PNG_BYTES = 16 * 1024 * 1024;
const MAX_PNG_CHUNKS = 4_096;
const MAX_BACKGROUND_DIMENSION = 2040;
const MAX_BACKGROUND_PIXELS = 1_048_320;
// At most eight bytes per source pixel (16-bit RGBA), plus Adam7 filter bytes.
const MAX_PNG_INFLATED_BYTES = MAX_BACKGROUND_PIXELS * 8 + MAX_BACKGROUND_DIMENSION * 7;
const PNG_IHDR = 0x49484452;
const PNG_PLTE = 0x504c5445;
const PNG_TRNS = 0x74524e53;
const PNG_GAMA = 0x67414d41;
const PNG_IDAT = 0x49444154;
const PNG_IEND = 0x49454e44;
const ADAM7_PASSES = [
  [0, 0, 8, 8],
  [4, 0, 8, 8],
  [0, 4, 4, 8],
  [2, 0, 4, 4],
  [0, 2, 2, 4],
  [1, 0, 2, 2],
  [0, 1, 1, 2],
];
const BACKGROUND_COLORS = new Set(["#071821", "#306850", "#86c06c", "#e0f8cf"]);
const BACKGROUND_RGB = new Set([0x071821, 0x306850, 0x86c06c, 0xe0f8cf]);
const SPRITE_RGB = new Set([0x071821, 0x86c06c, 0xe0f8cf, 0x65ff00]);
const CHANNELS_BY_COLOR_TYPE = new Map([
  [0, 1],
  [2, 3],
  [3, 1],
  [4, 2],
  [6, 4],
]);
let crcTable;
function computeCrc32(bytes) {
  if (typeof zlib.crc32 === "function") return zlib.crc32(bytes) >>> 0;
  if (crcTable === undefined) {
    crcTable = new Uint32Array(256);
    for (let n = 0; n < 256; n += 1) {
      let c = n;
      for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      crcTable[n] = c >>> 0;
    }
  }
  let crc = 0xffffffff;
  for (let index = 0; index < bytes.length; index += 1) crc = crcTable[(crc ^ bytes[index]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}
function paethPredictor(left, up, upLeft) {
  const estimate = left + up - upLeft;
  const distLeft = Math.abs(estimate - left);
  const distUp = Math.abs(estimate - up);
  const distUpLeft = Math.abs(estimate - upLeft);
  if (distLeft <= distUp && distLeft <= distUpLeft) return left;
  return distUp <= distUpLeft ? up : upLeft;
}
function unfilterEightBit(inflated, width, height, bpp) {
  const stride = width * bpp;
  const rowBytes = stride + 1;
  for (let y = 0; y < height; y += 1) {
    const rowStart = y * rowBytes;
    const filter = inflated[rowStart];
    const cur = rowStart + 1;
    const prev = cur - rowBytes;
    if (filter === 0) continue;
    if (filter === 1) {
      for (let i = bpp; i < stride; i += 1) inflated[cur + i] = (inflated[cur + i] + inflated[cur + i - bpp]) & 0xff;
    } else if (filter === 2) {
      if (y > 0)
        for (let i = 0; i < stride; i += 1) inflated[cur + i] = (inflated[cur + i] + inflated[prev + i]) & 0xff;
    } else if (filter === 3) {
      for (let i = 0; i < stride; i += 1) {
        const left = i >= bpp ? inflated[cur + i - bpp] : 0;
        const up = y > 0 ? inflated[prev + i] : 0;
        inflated[cur + i] = (inflated[cur + i] + ((left + up) >> 1)) & 0xff;
      }
    } else if (filter === 4) {
      for (let i = 0; i < stride; i += 1) {
        const left = i >= bpp ? inflated[cur + i - bpp] : 0;
        const up = y > 0 ? inflated[prev + i] : 0;
        const upLeft = y > 0 && i >= bpp ? inflated[prev + i - bpp] : 0;
        inflated[cur + i] = (inflated[cur + i] + paethPredictor(left, up, upLeft)) & 0xff;
      }
    } else {
      throw new Error(`Unsupported PNG filter type: ${filter}`);
    }
  }
}
function expandEightBitToRgba({ width, height, colorType, channels, inflated, plte, trns }) {
  const stride = width * channels;
  const rowBytes = stride + 1;
  const data = Buffer.allocUnsafe(width * height * 4);
  if (colorType === 6) {
    for (let y = 0; y < height; y += 1) {
      const cur = y * rowBytes + 1;
      inflated.copy(data, y * width * 4, cur, cur + stride);
    }
    return data;
  }
  if (colorType === 2) {
    const hasKey = trns !== undefined;
    const keyR = hasKey ? trns.readUInt16BE(0) : -1;
    const keyG = hasKey ? trns.readUInt16BE(2) : -1;
    const keyB = hasKey ? trns.readUInt16BE(4) : -1;
    let out = 0;
    for (let y = 0; y < height; y += 1) {
      const cur = y * rowBytes + 1;
      for (let x = 0; x < stride; x += 3) {
        const r = inflated[cur + x];
        const g = inflated[cur + x + 1];
        const b = inflated[cur + x + 2];
        if (hasKey && r === keyR && g === keyG && b === keyB) {
          data[out] = 0;
          data[out + 1] = 0;
          data[out + 2] = 0;
          data[out + 3] = 0;
        } else {
          data[out] = r;
          data[out + 1] = g;
          data[out + 2] = b;
          data[out + 3] = 255;
        }
        out += 4;
      }
    }
    return data;
  }
  if (colorType === 3) {
    const paletteEntries = plte.length / 3;
    let out = 0;
    for (let y = 0; y < height; y += 1) {
      const cur = y * rowBytes + 1;
      for (let x = 0; x < width; x += 1) {
        const idx = inflated[cur + x];
        if (idx >= paletteEntries) return undefined;
        const p = idx * 3;
        data[out] = plte[p];
        data[out + 1] = plte[p + 1];
        data[out + 2] = plte[p + 2];
        data[out + 3] = trns !== undefined && idx < trns.length ? trns[idx] : 255;
        out += 4;
      }
    }
    return data;
  }
  if (colorType === 0) {
    const hasKey = trns !== undefined;
    const keyGray = hasKey ? trns.readUInt16BE(0) : -1;
    let out = 0;
    for (let y = 0; y < height; y += 1) {
      const cur = y * rowBytes + 1;
      for (let x = 0; x < width; x += 1) {
        const v = inflated[cur + x];
        if (hasKey && v === keyGray) {
          data[out] = 0;
          data[out + 1] = 0;
          data[out + 2] = 0;
          data[out + 3] = 0;
        } else {
          data[out] = v;
          data[out + 1] = v;
          data[out + 2] = v;
          data[out + 3] = 255;
        }
        out += 4;
      }
    }
    return data;
  }
  let out = 0;
  for (let y = 0; y < height; y += 1) {
    const cur = y * rowBytes + 1;
    for (let x = 0; x < stride; x += 2) {
      const v = inflated[cur + x];
      data[out] = v;
      data[out + 1] = v;
      data[out + 2] = v;
      data[out + 3] = inflated[cur + x + 1];
      out += 4;
    }
  }
  return data;
}
function colorAt(image, offset) {
  return `#${(image.data[offset] ?? 0).toString(16).padStart(2, "0")}${(image.data[offset + 1] ?? 0)
    .toString(16)
    .padStart(2, "0")}${(image.data[offset + 2] ?? 0).toString(16).padStart(2, "0")}`;
}
function validatePngDimensions(width, height, resourcePath) {
  if (
    !Number.isSafeInteger(width) ||
    !Number.isSafeInteger(height) ||
    width < 1 ||
    height < 1 ||
    width > MAX_BACKGROUND_DIMENSION ||
    height > MAX_BACKGROUND_DIMENSION ||
    width * height > MAX_BACKGROUND_PIXELS
  ) {
    assetError("INVALID_ASSET_DIMENSIONS", "PNG dimensions exceed bounded native game asset limits.", resourcePath);
  }
}
function validatePngHeader(bytes, resourcePath) {
  if (
    bytes.length < 24 ||
    !bytes.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE) ||
    bytes.readUInt32BE(8) !== 13 ||
    bytes.readUInt32BE(12) !== PNG_IHDR
  ) {
    assetError("INVALID_PNG", "The asset is not a valid PNG image.", resourcePath);
  }
  validatePngDimensions(bytes.readUInt32BE(16), bytes.readUInt32BE(20), resourcePath);
}
function parsePngStream(bytes, limits, checkCrc) {
  if (bytes.length < 33) throw new Error("Truncated IHDR chunk.");
  const width = bytes.readUInt32BE(16),
    height = bytes.readUInt32BE(20);
  const depth = bytes[24],
    colorType = bytes[25],
    interlace = bytes[28];
  const channels = CHANNELS_BY_COLOR_TYPE.get(colorType);
  const depths = colorType === 0 ? [1, 2, 4, 8, 16] : colorType === 3 ? [1, 2, 4, 8] : [8, 16];
  if (
    channels === undefined ||
    !depths.includes(depth) ||
    bytes[26] !== 0 ||
    bytes[27] !== 0 ||
    (interlace !== 0 && interlace !== 1)
  ) {
    throw new Error("Unsupported PNG color, depth, compression, filter, or interlace method.");
  }
  let compressedLength = 0;
  let idatCount = 0;
  let singleIdatStart = 0;
  let chunkCount = 0;
  let idatState = 0; // 0: before IDAT, 1: consecutive IDAT chunks, 2: after IDAT.
  let plte;
  let trns;
  let hasGamma = false;
  let hasEnd = false;
  for (let offset = 8; offset < bytes.length;) {
    if (++chunkCount > limits.chunks) throw new Error(`PNG exceeds the ${limits.chunks}-chunk safety limit.`);
    if (bytes.length - offset < 12) throw new Error("Truncated PNG chunk.");
    const length = bytes.readUInt32BE(offset),
      type = bytes.readUInt32BE(offset + 4);
    if (length > bytes.length - offset - 12) throw new Error("PNG chunk length exceeds the input.");
    const end = offset + length + 12;
    if (checkCrc) {
      const expectedCrc = bytes.readUInt32BE(offset + 8 + length);
      if (computeCrc32(bytes.subarray(offset + 4, offset + 8 + length)) !== expectedCrc) {
        throw new Error("PNG chunk CRC mismatch.");
      }
    }
    if (type === PNG_IHDR) {
      if (offset !== 8 || length !== 13) throw new Error("PNG requires one leading 13-byte IHDR chunk.");
    } else if (type === PNG_PLTE) {
      if (plte !== undefined || idatState !== 0 || length === 0 || length > 768 || length % 3 !== 0) {
        throw new Error("PNG requires at most one palette of 1–256 entries before IDAT.");
      }
      plte = bytes.subarray(offset + 8, offset + 8 + length);
    } else if (type === PNG_IDAT) {
      if (idatState === 2) throw new Error("PNG IDAT chunks must be consecutive.");
      idatState = 1;
      if (idatCount === 0) singleIdatStart = offset + 8;
      idatCount += 1;
      compressedLength += length;
    } else {
      if (idatState === 1) idatState = 2;
      if (type === PNG_IEND) {
        if (length !== 0 || end !== bytes.length) throw new Error("PNG requires a terminal empty IEND chunk.");
        hasEnd = true;
      } else if (type === PNG_TRNS) {
        if (idatState !== 0 || trns !== undefined) throw new Error("PNG tRNS chunk must appear once before IDAT.");
        trns = bytes.subarray(offset + 8, offset + 8 + length);
      } else if (type === PNG_GAMA) {
        hasGamma = true;
      } else if (checkCrc && (type & 0x20000000) === 0) {
        throw new Error("PNG contains an unsupported critical chunk.");
      }
    }
    offset = end;
  }
  if (!hasEnd || compressedLength === 0 || (colorType === 3 && plte === undefined))
    throw new Error("PNG is missing image data, palette, or IEND.");
  const passes = interlace === 1 ? ADAM7_PASSES : [[0, 0, 1, 1]];
  let inflatedLength = 0;
  for (const [startX, startY, stepX, stepY] of passes) {
    const passWidth = Math.max(0, Math.ceil((width - startX) / stepX));
    const passHeight = Math.max(0, Math.ceil((height - startY) / stepY));
    if (passWidth && passHeight) inflatedLength += (Math.ceil((passWidth * channels * depth) / 8) + 1) * passHeight;
  }
  if (!Number.isSafeInteger(inflatedLength) || inflatedLength < 1 || inflatedLength > limits.inflated) {
    throw new Error("PNG decompression exceeds the bounded source-pixel limit.");
  }
  let compressed;
  if (idatCount === 1) {
    compressed = bytes.subarray(singleIdatStart, singleIdatStart + compressedLength);
  } else {
    // Copy in a second pass rather than allocating an array per untrusted chunk.
    compressed = Buffer.allocUnsafe(compressedLength);
    let written = 0;
    for (let offset = 8; offset < bytes.length;) {
      const length = bytes.readUInt32BE(offset);
      if (bytes.readUInt32BE(offset + 4) === PNG_IDAT) {
        bytes.copy(compressed, written, offset + 8, offset + 8 + length);
        written += length;
      }
      offset += length + 12;
    }
  }
  // pngjs's Adam7 branch has no output cap and its other one can truncate: prove the length with Node's capped inflater.
  const inflated = inflateSync(compressed, { maxOutputLength: inflatedLength });
  if (inflated.length !== inflatedLength) throw new Error("PNG scanline data does not match its header dimensions.");
  return { width, height, depth, colorType, channels, interlace, inflated, plte, trns, hasGamma };
}
/** Check the exact stream pngjs will inflate, before its parser can allocate. */
export function validatePngStream(bytes, limits = { inflated: MAX_PNG_INFLATED_BYTES, chunks: MAX_PNG_CHUNKS }) {
  const { width, height } = parsePngStream(bytes, limits, false);
  return { width, height };
}
function validTrns(colorType, plte, trns) {
  if (trns === undefined) return true;
  if (colorType === 3) return trns.length <= plte.length / 3;
  if (colorType === 0) return trns.length === 2;
  if (colorType === 2) return trns.length === 6;
  return false;
}
/** Validate chunks, CRCs and bounded inflation, decoding 8-bit non-interlaced PNGs in a single inflate pass. */
export function decodeValidatedPng(bytes, limits = { inflated: MAX_PNG_INFLATED_BYTES, chunks: MAX_PNG_CHUNKS }) {
  const parsed = parsePngStream(bytes, limits, true);
  if (
    parsed.depth === 8 &&
    parsed.interlace === 0 &&
    !parsed.hasGamma &&
    validTrns(parsed.colorType, parsed.plte, parsed.trns)
  ) {
    unfilterEightBit(parsed.inflated, parsed.width, parsed.height, parsed.channels);
    const data = expandEightBitToRgba(parsed);
    if (data !== undefined) {
      return {
        width: parsed.width,
        height: parsed.height,
        depth: parsed.depth,
        interlace: false,
        palette: parsed.colorType === 3,
        color: parsed.colorType === 2 || parsed.colorType === 3 || parsed.colorType === 6,
        alpha: parsed.colorType === 4 || parsed.colorType === 6 || parsed.trns !== undefined,
        bpp: parsed.channels,
        colorType: parsed.colorType,
        data,
        gamma: 0,
      };
    }
  }
  const image = PNG.sync.read(bytes, { checkCRC: true });
  if (
    image.width !== parsed.width ||
    image.height !== parsed.height ||
    image.data.length !== parsed.width * parsed.height * 4
  ) {
    throw new Error("Decoded PNG dimensions or RGBA length differ from the bounded header.");
  }
  return image;
}
export function decodePngBytes(bytes, resourcePath) {
  if (bytes.length > MAX_PNG_BYTES) {
    assetError("ASSET_TOO_LARGE", `PNG exceeds the ${MAX_PNG_BYTES}-byte safety limit.`, resourcePath);
  }
  // Do not let a caller's shared backing buffer change between preflight and decode.
  const input = Buffer.from(bytes);
  validatePngHeader(input, resourcePath);
  try {
    return decodeValidatedPng(input);
  } catch (error) {
    assetError(
      "INVALID_PNG",
      `PNG decoding or CRC validation failed: ${error instanceof Error ? error.message : String(error)}`,
      resourcePath,
    );
  }
}
export async function readBoundedPng(projectRoot, filename) {
  const safePath = await resolveProjectPath(projectRoot, filename, { mustExist: true });
  if (path.extname(safePath).toLowerCase() !== ".png") {
    assetError("INVALID_ASSET_PATH", "Native image assets must use the .png extension.", safePath);
  }
  const handle = await open(safePath, "r");
  try {
    const info = await handle.stat();
    if (!info.isFile()) assetError("INVALID_ASSET", "A native game asset must be a regular PNG file.", safePath);
    if (info.size > MAX_PNG_BYTES) {
      assetError("ASSET_TOO_LARGE", `PNG exceeds the ${MAX_PNG_BYTES}-byte safety limit.`, safePath);
    }
    const header = Buffer.alloc(24);
    const { bytesRead } = await handle.read(header, 0, header.length, 0);
    validatePngHeader(header.subarray(0, bytesRead), safePath);
    const bytes = await handle.readFile();
    return { bytes, image: decodePngBytes(bytes, safePath) };
  } finally {
    await handle.close();
  }
}
export function validatePixels(image, kind, autoColor) {
  const data = image.data;
  if (kind === "background") {
    for (let index = 0; index < data.length; index += 4) {
      if ((data[index + 3] ?? 0) !== 255) {
        assetError("BACKGROUND_TRANSPARENCY", "native game backgrounds must be completely opaque.");
      }
      if (!autoColor) {
        const rgb = ((data[index] ?? 0) << 16) | ((data[index + 1] ?? 0) << 8) | (data[index + 2] ?? 0);
        if (!BACKGROUND_RGB.has(rgb)) {
          assetError(
            "INVALID_BACKGROUND_COLOR",
            modretro()
              ? `Manual-color backgrounds cannot contain ${colorAt(image, index)}.`
              : `Manual-color backgrounds cannot contain ${colorAt(image, index)}: use only ${[...BACKGROUND_COLORS].join(", ")}.`,
          );
        }
      }
    }
    return;
  }
  for (let index = 0; index < data.length; index += 4) {
    const alpha = data[index + 3] ?? 0;
    if (alpha === 0) continue;
    if (alpha !== 255) {
      assetError("SPRITE_PARTIAL_TRANSPARENCY", "native game sprites cannot contain partially transparent pixels.");
    }
    const rgb = ((data[index] ?? 0) << 16) | ((data[index + 1] ?? 0) << 8) | (data[index + 2] ?? 0);
    if (!SPRITE_RGB.has(rgb)) {
      assetError("INVALID_SPRITE_COLOR", `native game sprite source artwork cannot contain ${colorAt(image, index)}.`);
    }
  }
}
export function validateBackgroundDimensions(width, height) {
  validatePngDimensions(width, height);
  if (width < 160 || height < 144 || width % 8 !== 0 || height % 8 !== 0) {
    assetError(
      "INVALID_BACKGROUND_DIMENSIONS",
      "Backgrounds must be at least 160 × 144 and divisible into 8 × 8 tiles.",
    );
  }
}
export function validateBackgroundPng(image, autoColor = false) {
  validatePngDimensions(image.width, image.height);
  if (image.data.length !== image.width * image.height * 4) {
    assetError("INVALID_PNG", "Decoded PNG pixels must contain exactly four RGBA bytes per pixel.");
  }
  validatePixels(image, "background", autoColor);
  validateBackgroundDimensions(image.width, image.height);
}
