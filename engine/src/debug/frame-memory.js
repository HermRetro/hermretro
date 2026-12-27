// Read the current C symbols in groups. The emulator remains paused between
// reads and an unexpected change of frame invalidates the view.
export async function readFrame(service, symbols, names, frame) {
  const probes = [...new Set(names)].map((name) => symbols.variable(name)).sort((a, b) => a.offset - b.offset);
  const values = new Map();
  while (probes.length) {
    const offset = probes[0].offset;
    let end = offset,
      count = 0;
    for (const probe of probes) {
      const last = probe.offset + probe.length;
      if (last - offset > 2048) break;
      end = Math.max(end, last);
      count++;
    }
    if (!count) throw new Error("Debug view needs individual 8-bit or 16-bit fields");
    const data = await service.inspect(
      { view: "memory", region: "wram", offset, length: end - offset },
      { keepSession: true },
    );
    if (data.frame !== frame) throw new Error("Frame changed during debug view");
    const bytes = Buffer.from(data.hex, "hex");
    for (const p of probes.splice(0, count)) {
      const at = p.offset - offset;
      values.set(p.name, p.signed ? bytes.readIntLE(at, p.length) : bytes.readUIntLE(at, p.length));
    }
  }
  return (name) => values.get(name);
}

// The world always uses the first background map. Foreground window art and
// raster splits can cover it. Do not infer physics from ambiguous tile IDs.
export async function readMap(service, frame) {
  async function map(bank) {
    const data = await service.inspect(
      { view: "vram", region: "vram", offset: 0x1800, length: 1024, bank },
      { keepSession: true },
    );
    if (data.frame !== frame) throw new Error("Frame changed during tile view");
    return Buffer.from(data.hex, "hex");
  }
  return { tiles: await map(0), attributes: await map(1) };
}
