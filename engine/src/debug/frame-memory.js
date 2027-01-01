// GBDK uses bank 1 above 0xcfff. An ordinary DMG or bank-1 read needs
// one round trip. Resolve a different active window explicitly on the
// same paused frame. A word may straddle the two 4 KiB banks.
export async function readWorkRam(service, offset, length) {
  const end = offset + length;
  const switched = end > 4096;
  const read = (args) => service.inspect({ view: "memory", region: "wram", ...args }, { keepSession: true });
  const data = await read({ offset, length, ...(switched && { workRamBank: true }) });
  if (!switched || data.workRamBank === 1) return data;
  const split = Math.max(offset, 4096);
  const high = await read({ offset: split - 4096, length: end - split, bank: 1 });
  if (high.frame !== data.frame || high.bank !== 1) throw new Error("Work RAM bank changed during inspection");
  return { frame: data.frame, hex: data.hex.slice(0, (split - offset) * 2) + high.hex };
}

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
    const data = await readWorkRam(service, offset, end - offset);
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
