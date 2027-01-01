// Narrow, advisory patterns only. A source scan cannot establish bus timing,
// audible output or a particular LCD state. Verify those on the actual ROM.
const REGISTER = /\b(?:R_)?(NR5[012]|[BO]CP[SD]|(?:BG|OB)P[ID])(?:_REG)?\s*=(?!=)\s*([^;]+);/g;
const SIMPLE = /^(0x[\da-f]+|\d+)[ul]*$/i;
const FULL_MAP_COPY =
  /\b(?:vram_copy|memcpy|set_data)\s*\(\s*(?:\([^()]{1,40}\)\s*)?0x9[8c]00u?\s*,\s*\w+\s*,\s*(?:360u?|20u?\s*\*\s*18u?)\s*\)/i;

function literal(text) {
  const token = SIMPLE.exec(text.trim());
  if (token) return Number(token[1]);
}

function fixedAddress(value) {
  const address = literal(value);
  if (address !== undefined) return address < 128;
  // Common (palette << 3) | (index << 1) idiom with no control bits.
  const parts = value
    .replace(/\(\s*(?:uint8_t|UINT8)\s*\)/g, "")
    .replace(/[()\s]/g, "")
    .split("|");
  return parts.length === 2 && parts.every((part) => /^\w+<<[13]$/.test(part));
}

export function registerChecks(warn) {
  let audioOff = false;
  let mapReported = false;
  const palettes = new Map();
  return (text, line) => {
    if (!mapReported && FULL_MAP_COPY.test(text)) {
      mapReported = true;
      warn(
        line,
        "C_TILEMAP_STRIDE",
        "A contiguous 360-byte copy to the tilemap may scramble a 20×18 picture. VRAM rows are 32 tiles wide.",
        "Use set_bkg_tiles(0, 0, 20, 18, ids) or copy 20 bytes per row to base + 32 * y. Apply the same stride to attributes.",
      );
    }
    // Only follow straight-line code in one block.
    if (/[{}]|\b(?:if|else|while|for|case|return|goto)\b|^\s*#/.test(text)) {
      audioOff = false;
      palettes.clear();
    }
    for (const [, register, value] of text.matchAll(REGISTER)) {
      if (register === "NR52") {
        audioOff = literal(value) === 0;
      } else if (register.startsWith("NR")) {
        if (audioOff && literal(value) !== 0) {
          warn(
            line,
            "C_MIXER_POWER",
            register + " is written after powering off the audio unit. The mixer setting can be lost.",
            "Power on with NR52_REG = 0x80 before writing NR50_REG and NR51_REG. Verify an audible effect.",
          );
          audioOff = false;
        }
      } else {
        const kind = register[0];
        if (/[SI]$/.test(register)) {
          if (fixedAddress(value)) palettes.set(kind, { line, written: false });
          else palettes.delete(kind);
        } else {
          const index = palettes.get(kind);
          if (!index) continue;
          if (index.written) {
            warn(
              line,
              "C_PALETTE_INDEX",
              "Two writes to " + register + " may target one byte. Index set on line " + index.line + ".",
              "Set bit 7 of the palette index for auto-increment or select the next address before the high byte.",
            );
            palettes.delete(kind);
          } else index.written = true;
        }
      }
    }
  };
}

// Detect a very specific custom encoder error. Leave opaque assets and
// unrelated byte streams alone. Raw tables are always legal.
const LOOP = /^\s*for\s+(\w+)\s+in\s+range\(\s*8\s*\)\s*:\s*$/;
const APPEND = /^\s*(\w+)\.append\(\s*(lo|low|hi|high)\[(\w+)\]\s*\)\s*$/i;
export function splitPlaneChecks(lines, warn) {
  let encoder = false;
  for (const [i, line] of lines.entries()) {
    if (/^\s*def\s/.test(line)) encoder = /^\s*def\s+\w*(?:planar|tile|2bpp)/i.test(line);
    if (!encoder || !LOOP.test(line)) continue;
    const low = APPEND.exec(lines[i + 1]);
    const high = APPEND.exec(lines[i + 3]);
    if (!low || !high || !LOOP.test(lines[i + 2])) continue;
    if (low[1] !== high[1] || !/^lo/i.test(low[2]) || !/^hi/i.test(high[2])) continue;
    if (low[3] !== LOOP.exec(line)[1] || high[3] !== LOOP.exec(lines[i + 2])[1]) continue;
    warn(
      i + 1,
      "CHECK_TILE_PLANES",
      "This encoder groups eight low bytes before the high bytes. Native tiles interleave both bytes on each row.",
      "Use encode_tiles(rows) or verify both bytes of a decoded row. Keep the layout if the table is intentionally raw.",
    );
  }
}
