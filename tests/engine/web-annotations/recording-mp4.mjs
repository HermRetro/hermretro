// Two short Chromium-style fragments. Each fragment's final duration is a guess.
function words(...values) {
  const data = Buffer.alloc(4 * values.length);
  values.forEach((number, i) => data.writeUInt32BE(number, i * 4));
  return data;
}

function box(name, ...parts) {
  const body = Buffer.concat(parts);
  return Buffer.concat([words(body.length + 8), Buffer.from(name), body]);
}

function track(number, kind, scale) {
  const table = box("stbl", box("stsd", words(0, 1), box(number === 1 ? "avc1" : "Opus")));
  return box(
    "trak",
    box("tkhd", words(0x1000003, 0, 0, 0, 0, number, 0, 0, 0)),
    box("mdia", box("mdhd", words(0x1000000, 0, 0, 0, 0, scale, 0, 0)),
      box("hdlr", words(0, 0), Buffer.from(kind)), box("minf", table)),
  );
}

export const header = Buffer.concat([
  box("ftyp", Buffer.from("isom"), words(512)),
  box("moov", box("mvhd", words(0x1000000, 0, 0, 0, 0, 1000, 0, 0)),
    track(1, "vide", 30000), track(2, "soun", 48000), box("mvex")),
]);

function fragment(n, { repeat = false, offset = 0 } = {}) {
  const runs = (position) => {
    const pictures = box("trun", words(0x1000305, 2, (position + offset) >>> 0, 0x2000000, 500, 3, 999, 2));
    return box(
      "moof",
      box("traf", box("tfhd", words(0x20020, 1, 0x1010000)),
        box("tfdt", words(0x1000000, 0, 30000 + n * 1000)), pictures, ...(repeat ? [pictures] : [])),
      box("traf", box("tfhd", words(0x20020, 2, 0x2000000)),
        box("tfdt", words(0x1000000, 0, 49200 + n * 1600)), box("trun", words(0x1000301, 1, position + 5, 1008, 4))),
    );
  };
  return Buffer.concat([runs(runs(0).length + 8), box("mdat", Buffer.from(`pix${n}!aud${n}`))]);
}

export const recording = (options) => Buffer.concat([header, fragment(0), fragment(1, options)]);

export function editedRecording() {
  const raw = recording();
  const edits = box("edts", box("elst", words(0, 1, 67, 0, 65536)));
  for (const name of ["moov", "trak"]) {
    const at = raw.indexOf(name) - 4;
    raw.writeUInt32BE(raw.readUInt32BE(at) + edits.length, at);
  }
  const at = raw.indexOf("mdia") - 4;
  return Buffer.concat([raw.subarray(0, at), edits, raw.subarray(at)]);
}
