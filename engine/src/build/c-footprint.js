// Byte contributions of this compilation's object files. The linker map
// remains authoritative for cartridge layout, runtime libraries and headroom.
import path from "node:path";
import { utf16Prefix } from "../shared/values.js";
import { readRegularBytes } from "./build-paths.js";
import { sourceSystem } from "./c-impact.js";

const unitLimit = 4 * 1024 * 1024;
const reportLimit = 48 * 1024 * 1024;
const areaLine = /^A (\S+) size ([\da-f]{1,8}) flags ([\da-f]+) addr ([\da-f]+)$/i;
const keys = ["rom", "wram", "hram", "unclassified"];

function region(name) {
  if (/^_CODE(?:_\d+)?$/.test(name) || ["_HOME", "_GSINIT", "_GSFINAL", "_INITIALIZER"].includes(name)) return "rom";
  if (["_DATA", "_INITIALIZED"].includes(name)) return "wram";
  return name === "_HRAM" ? "hram" : "unclassified";
}

// ASxxxx's XL object format uses hexadecimal numbers, including its area
// count. Count initialized RAM and its ROM initializer separately. Never
// infer the final bank from an auto-bank placeholder such as _CODE_255.
export function objectAreas(text) {
  const header = /^XL[234]\r?\nH ([\da-f]{1,4}) areas [\da-f]+ global symbols\r?\n/i.exec(text);
  if (!header) return;
  const expected = Number.parseInt(header[1], 16);
  const result = {};
  let count = 0;
  for (const [line] of text.matchAll(/^[AT] [^\r\n]*/gm)) {
    if (line.startsWith("T ")) break;
    const match = areaLine.exec(line);
    if (!match) return;
    count++;
    const [, name, size, flags, address] = match;
    const bytes = Number.parseInt(size, 16);
    if (!bytes) continue;
    if (bytes > 8 * 1024 * 1024) return;
    const key = /^0+$/.test(flags + address) ? region(name) : "unclassified";
    result[key] = (result[key] ?? 0) + bytes;
  }
  if (count === expected) return result;
}

function add(total, sizes) {
  for (const key of keys) if (sizes[key]) total[key] = (total[key] ?? 0) + sizes[key];
}

function largest(rows) {
  const selected = new Set();
  for (const key of ["rom", "wram", "hram"]) {
    const sorted = rows.filter((row) => row[key]).sort((a, b) => b[key] - a[key]);
    for (const row of sorted.slice(0, 3)) selected.add(row);
  }
  return [...selected];
}

export async function objectFootprint(staging, sources, objects) {
  const totals = { measured: 0 };
  const rows = [];
  const systems = new Map();
  let remaining = reportLimit;
  for (const [i, source] of sources.entries()) {
    if (!remaining) break;
    let sizes;
    try {
      const limit = Math.min(unitLimit, remaining);
      const bytes = await readRegularBytes(path.join(staging, objects[i]), limit, "object", { singleLink: true });
      remaining -= bytes.length;
      sizes = objectAreas(bytes.toString("latin1"));
    } catch {
      // Optional information. Unavailable files never affect the verdict.
    }
    if (!sizes) continue;
    totals.measured++;
    add(totals, sizes);
    const system = sourceSystem(source);
    if (!systems.has(system)) systems.set(system, { system });
    add(systems.get(system), sizes);
    rows.push({ source: utf16Prefix(source, 160), ...sizes });
  }
  if (totals.measured < sources.length) totals.unmeasured = sources.length - totals.measured;
  return {
    ...totals,
    largestFiles: largest(rows),
    ...(systems.size > 1 && { largestSystems: largest([...systems.values()]) }),
  };
}
