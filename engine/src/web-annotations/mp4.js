// Chromium's fragmented MP4 drifts in macOS players. Give downloads and uploads the same
// sample tables as backend/player/mp4.py. Only headers enter memory, never the encoded tracks.
class Unsupported extends Error {}
const check = (value) => {
  if (!value) throw new Unsupported();
};
const view = (data) => new DataView(data.buffer, data.byteOffset, data.byteLength);
const nameAt = (data, at) => String.fromCharCode(...data.subarray(at, at + 4));
const read = async (file, start, end) => new Uint8Array(await file.slice(start, end).arrayBuffer());

async function fileBox(file, at) {
  if (file.size - at < 8) return;
  const data = await read(file, at, at + 16);
  const size = view(data).getUint32(0);
  const body = at + (size === 1 ? 16 : 8);
  if (body > file.size) return;
  const end = at + (size === 1 ? Number(view(data).getBigUint64(8)) : size);
  if (body <= end && end <= file.size) return { name: nameAt(data, 4), body, end };
}

function children(data) {
  const fields = [];
  let at = 0;
  while (at < data.length) {
    const size = view(data).getUint32(at);
    check(8 <= size && size <= data.length - at);
    fields.push([nameAt(data, at + 4), data.subarray(at + 8, at + size)]);
    at += size;
  }
  return fields;
}

function field(fields, kind) {
  const found = fields.filter(([name]) => name === kind);
  check(found.length === 1);
  return found[0][1];
}

function box(name, ...parts) {
  const data = new Uint8Array(parts.reduce((total, part) => total + part.length, 8));
  view(data).setUint32(0, data.length);
  data.set(
    Array.from(name, (letter) => letter.charCodeAt(0)),
    4,
  );
  let at = 8;
  for (const part of parts) {
    data.set(part, at);
    at += part.length;
  }
  return data;
}

function changed(name, body, changes) {
  return box(
    name,
    ...children(body).flatMap(([part, data]) => (Object.hasOwn(changes, part) ? changes[part](data) : box(part, data))),
  );
}

function timed(name, body, at, length) {
  check(body[0] === 1);
  const data = body.slice();
  view(data).setBigUint64(at, BigInt(length));
  return box(name, data);
}

function table(name, rows, ...before) {
  const values = [0, ...before, rows.length].concat(rows.flat());
  const data = new Uint8Array(4 * values.length);
  const output = view(data);
  values.forEach((value, i) => {
    check(Number.isInteger(value) && value >= 0 && value <= 0xffffffff);
    output.setUint32(4 * i, value);
  });
  return box(name, data);
}

class Track {
  lengths = [];
  sizes = [];
  keys = [];
  chunks = [];
  offsets = [];

  constructor(body) {
    const fields = children(body);
    const media = children(field(fields, "mdia"));
    check(!fields.some(([name]) => name === "edts"));
    this.body = body;
    this.id = view(field(fields, "tkhd")).getUint32(20);
    this.scale = view(field(media, "mdhd")).getUint32(20);
    this.video = nameAt(field(media, "hdlr"), 8) === "vide";
    check(this.scale);
  }

  add(fragment, fields, media) {
    const header = view(field(fields, "tfhd"));
    const time = view(field(fields, "tfdt"));
    const run = view(field(fields, "trun"));
    const layout = run.getUint32(0) & 0xffffff;
    const count = run.getUint32(4);
    const first = layout & 4;
    check(header.byteLength === 12 && header.getUint32(0) === 0x20020 && time.getUint8(0) === 1);
    check((layout ^ first) === 0x301 && run.byteLength === 12 + first + 8 * count);
    // Empty runs have a meaningless timestamp, even in the middle of the file.
    if (!count) return;
    const offset = fragment + run.getInt32(8);
    check(offset >= media.body);
    const flags = first ? run.getUint32(12) : header.getUint32(8);
    if (!(flags & 0x10000)) this.keys.push(this.sizes.length + 1);
    const at = Number(time.getBigUint64(4));
    check(Number.isSafeInteger(at));
    // The last duration in a fragment is an estimate. The next decode time tells us its real length.
    if (this.lengths.length) this.lengths[this.lengths.length - 1] += at - this.end;
    else this.start = at / this.scale;
    this.end = at;
    let after = offset;
    for (let i = 12 + first; i < run.byteLength; i += 8) {
      const length = run.getUint32(i);
      const size = run.getUint32(i + 4);
      this.lengths.push(length);
      this.sizes.push(size);
      this.end += length;
      after += size;
    }
    check(after <= media.end);
    if (this.chunks.at(-1)?.[1] !== count) this.chunks.push([this.offsets.length + 1, count, 1]);
    this.offsets.push(offset);
  }

  index(clock, pictureAt) {
    if (this.lengths.length > 1) this.lengths[this.lengths.length - 1] = this.lengths.at(-2);
    const runs = [];
    let length = 0;
    for (const duration of this.lengths) {
      if (runs.at(-1)?.[1] === duration) runs.at(-1)[0]++;
      else runs.push([1, duration]);
      length += duration;
    }
    const wait = this.start - pictureAt;
    const skip = Math.max(0, Math.round(-wait * this.scale));
    const delay = Math.max(0, Math.round(wait * clock));
    const played = Math.round(((length - skip) / this.scale) * clock);
    const edits = [[played, skip, 0x10000]];
    if (delay) edits.unshift([delay, 0xffffffff, 0x10000]);
    const duration = delay + played;
    const samples = (data) =>
      box(
        "stbl",
        box("stsd", field(children(data), "stsd")),
        table("stts", runs),
        ...(this.video ? [table("stss", this.keys)] : []),
        table("stsc", this.chunks),
        table("stsz", this.sizes, 0),
        table("stco", this.offsets),
      );
    const track = changed("trak", this.body, {
      tkhd: (body) => [timed("tkhd", body, 28, duration), box("edts", table("elst", edits))],
      mdia: (body) =>
        changed("mdia", body, {
          mdhd: (data) => timed("mdhd", data, 24, length),
          minf: (data) => changed("minf", data, { stbl: samples }),
        }),
    });
    return { duration, track };
  }
}

async function indexed(file) {
  let at = 0;
  let header, movie, end;
  const tracks = new Map();
  while (at < file.size) {
    const part = await fileBox(file, at);
    if (!part) break;
    if (part.name === "moov") {
      if (movie) return file;
      const fields = children(await read(file, part.body, part.end));
      if (!fields.some(([name]) => name === "mvex")) return file;
      header = at;
      movie = field(fields, "mvhd");
      for (const [name, data] of fields) {
        if (name !== "trak") continue;
        const track = new Track(data);
        check(!tracks.has(track.id));
        tracks.set(track.id, track);
      }
    } else if (part.name === "moof") {
      check(movie);
      const media = await fileBox(file, part.end);
      if (!media) break;
      check(media.name === "mdat");
      for (const [name, data] of children(await read(file, part.body, part.end))) {
        if (name !== "traf") continue;
        const fields = children(data);
        const track = tracks.get(view(field(fields, "tfhd")).getUint32(4));
        check(track);
        track.add(at, fields, media);
      }
      at = end = media.end;
      continue;
    }
    at = part.end;
  }
  if (!movie) return file;
  const recorded = [...tracks.values()].filter((track) => track.sizes.length);
  if (!recorded.length) throw new Error("Capture media is empty.");
  const clock = view(movie).getUint32(20);
  check(clock);
  const pictureAt = (recorded.find((track) => track.video) ?? recorded[0]).start;
  const entries = recorded.map((track) => track.index(clock, pictureAt));
  const duration = Math.max(...entries.map((entry) => entry.duration));
  const index = box("moov", timed("mvhd", movie, 24, duration), ...entries.map((entry) => entry.track));
  // Replace the old header with one extended mdat spanning all fragments. No sample offset changes.
  const media = box("mdat", new Uint8Array(8));
  view(media).setUint32(0, 1);
  view(media).setBigUint64(8, BigInt(end - header));
  return new Blob([file.slice(0, header), media, file.slice(header + 16, end), index], { type: file.type });
}

export async function indexRecording(file) {
  try {
    return await indexed(file);
  } catch (error) {
    // Other browsers may produce a different, already playable layout.
    if (error instanceof Unsupported || error instanceof RangeError) return file;
    throw error;
  }
}
