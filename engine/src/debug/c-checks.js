import { cSymbolTable } from "./c-symbols.js";
import { fail } from "./source-debug-error.js";

// NOI records addresses only. Never guess a width from the expected value or an adjacent symbol.
export async function cChecks(project, digest) {
  const locate = await cSymbolTable(project, digest);
  function variable(name, expected) {
    const match = /^([a-zA-Z_]\w*)(?::([ui])(8|16))?$/.exec(name);
    if (!match) fail("INVALID_INPUT", "Use a global C name like hp (u8), score:u16 or speed:i8.");
    const [, symbol, kind = "u", bits = "8"] = match;
    const length = Number(bits) / 8;
    const signed = kind === "i";
    const limit = 2 ** (Number(bits) - Number(signed));
    if (expected !== undefined && (expected < (signed ? -limit : 0) || expected >= limit))
      fail("INVALID_INPUT", `${expected} does not fit ${symbol}:${kind}${bits}. Check the C type.`);
    const { region, offset, address } = locate(symbol, length);
    if (region !== "wram" || offset + length > 4096)
      fail("SYMBOL_NOT_READABLE", `Use a global in fixed work RAM for checks. Inspect ${symbol} separately by symbol.`);
    return { name, symbol, address: Number(address), offset, length, signed };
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
      const { hex } = await service.inspect({ view: "memory", region: "wram", offset, length }, { keepSession: true });
      const bytes = Buffer.from(hex, "hex");
      variables.push({ name, value: signed ? bytes.readIntLE(0, length) : bytes.readUIntLE(0, length) });
    }
    return { variables };
  }
  return { variable, validate, read };
}
