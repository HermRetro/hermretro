// GBDK's linker accounts for ordinary data. A variable given an address with __at
// occupies bytes without advancing the linker. Compare the two layouts explicitly.
const START = 0xc000;
const BANKED = 0xd000;
const END = 0xe000;
const STACK_BYTES = 512;
const hex = (n) => "0x" + n.toString(16).toUpperCase();

function diagnostic(item, code, message) {
  return {
    severity: "error",
    code,
    symbol: item.name,
    ...(item.resourcePath ? { resourcePath: item.resourcePath } : {}),
    message,
    suggestedAction:
      "Move the allocation or let the linker place it. Keep the stack free. For an intentional bank switch, declare the variable's wramBanks entry in gbdk.json.",
  };
}

function allocations(areas, placed, symbols) {
  const entries = [{ name: "shadow OAM", address: START, size: 160, managed: true }];
  const known = new Set();
  for (const area of areas) {
    if (area.address < START || area.address >= END) continue;
    // An area can span several printed pages with the same header.
    const key = [area.name, area.address, area.size].join("/");
    if (!known.has(key)) entries.push({ ...area, managed: true });
    known.add(key);
  }
  const measured = new Set();
  for (const variable of placed) {
    if (variable.address < START || variable.address >= END) continue;
    entries.push(variable);
    measured.add(`_${variable.name}:${variable.address}`);
  }
  for (const symbol of symbols) {
    if (symbol.address < START || symbol.address >= END || measured.has(`${symbol.name}:${symbol.address}`)) continue;
    // For an assembly equate only the first byte is known.
    entries.push({ ...symbol, size: 1 });
  }
  return entries;
}

export function workRam(areas, placed, symbols, banks = {}) {
  const diagnostics = [];
  const entries = allocations(areas, placed, symbols);
  const slots = Array.from({ length: 8 }, () => []);
  const managed = entries.filter((entry) => entry.managed);
  let start = START;
  for (const { address, size } of managed) start = Math.max(start, address + size);
  let limit = END - STACK_BYTES;

  for (const item of entries) {
    const { address, size, name } = item;
    const end = address + size;
    const bank = !item.managed && Object.hasOwn(banks, name) ? banks[name] : 1;
    if (bank !== 1 && address < BANKED) {
      diagnostics.push(diagnostic(item, "INVALID_WRAM_BANK", `${name} at ${hex(address)} is in fixed work RAM.`));
      continue;
    }
    const ceiling = bank === 1 ? END - STACK_BYTES : END;
    if (end > ceiling) {
      const why = bank === 1 ? `the ${STACK_BYTES} bytes reserved for the stack` : `the end of WRAM bank ${bank}`;
      diagnostics.push(
        diagnostic(
          item,
          "WORK_RAM_OVERFLOW",
          `${name} ends at ${hex(end - 1)}, beyond ${hex(ceiling - 1)} before ${why}.`,
        ),
      );
    }
    if (!item.managed && bank === 1 && address >= start) limit = Math.min(limit, address);
    slots[bank].push(item);
  }
  for (const [bank, entries] of slots.entries()) {
    let previous;
    for (const item of entries.sort((a, b) => a.address - b.address)) {
      if (previous && item.address < previous.address + previous.size) {
        const location = item.address < BANKED ? "fixed WRAM" : `WRAM bank ${bank}`;
        const end = Math.min(item.address + item.size, previous.address + previous.size) - 1;
        diagnostics.push(
          diagnostic(
            item.managed ? previous : item,
            "WORK_RAM_OVERLAP",
            `${item.name} overlaps ${previous.name} in ${location} at ${hex(item.address)}–${hex(end)}.`,
          ),
        );
      }
      if (!previous || item.address + item.size > previous.address + previous.size) previous = item;
    }
  }
  return { diagnostics, budget: { stackReserved: STACK_BYTES, contiguousFree: Math.max(0, limit - start) } };
}
