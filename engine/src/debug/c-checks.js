import { readWorkRam } from "./frame-memory.js";
import { cSymbolTable } from "./c-symbols.js";
import { fail } from "./source-debug-error.js";
import { MAX_V3_STEP_FIELDS } from "../emulator/emulator-limits.js";

// NOI records addresses only. Editable runtimes have separate per-module types. Never infer a width from an expected value.
export async function cChecks(project, digest) {
  const locate = await cSymbolTable(project, digest);
  function variable(name, expected) {
    const { type, base, offset: displacement } = locate.describe(name);
    const symbol = name.split(":")[0];
    const kind = type[0],
      bits = type.slice(1);
    const length = Number(bits) / 8;
    const signed = kind === "i";
    const limit = 2 ** (Number(bits) - Number(signed));
    if (expected !== undefined && (expected < (signed ? -limit : 0) || expected >= limit))
      fail("INVALID_INPUT", `${expected} does not fit ${symbol}:${kind}${bits}. Check the C type.`);
    const location = locate(base, displacement + length);
    const offset = location.offset + displacement;
    // Only editable builds record bank assignments. Old or unmanaged builds
    // cannot distinguish an overlay from a regular bank-1 allocation.
    const limitBytes = locate.checkedWorkRam ? 8192 : 4096;
    if (location.region !== "wram" || offset + length > limitBytes)
      fail(
        "SYMBOL_NOT_READABLE",
        `Use a global in ${locate.checkedWorkRam ? "ordinary" : "fixed"} work RAM for checks. Inspect ${symbol} separately by symbol.`,
      );
    return { name, symbol, address: Number(location.address) + displacement, offset, length, signed };
  }
  function validate(expect) {
    if (expect.scene !== undefined) fail("INVALID_INPUT", "C checks use variables, not scenes.");
    const addresses = new Set();
    for (const [name, value] of Object.entries(expect.variables ?? {})) {
      const { address } = variable(name, value);
      if (addresses.has(address)) fail("INVALID_INPUT", `Name ${name} only once.`);
      addresses.add(address);
    }
  }
  async function read(service, names) {
    const variables = [];
    for (const { name, offset, length, signed } of names.map((name) => variable(name))) {
      const { hex } = await readWorkRam(service, offset, length);
      const bytes = Buffer.from(hex, "hex");
      variables.push({ name, value: signed ? bytes.readIntLE(0, length) : bytes.readUIntLE(0, length) });
    }
    return { variables };
  }
  function references(name) {
    const { source, lines } = locate.describe(name);
    if (typeof source !== "string" || !source.startsWith("src/") || !Array.isArray(lines) || !lines.length) return;
    return { resourcePath: source, lines: lines.filter(Number.isSafeInteger).slice(0, 3) };
  }
  const maxStepFields = locate.runtime === 3 ? MAX_V3_STEP_FIELDS : 8;
  return {
    variable,
    validate,
    read,
    references,
    checkDebugNames: locate.checkDebugNames,
    maxStepFields,
    frameEntry: locate.frameEntry,
  };
}
