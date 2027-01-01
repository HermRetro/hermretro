// An ordinary CALL or tail JP from one switchable ROM bank to another
// fetches the right address in the wrong bank. Match emitted instructions,
// then resolve addresses after every link, including on object cache hits.
import { parseNoiDefinitions } from "../debug/debug-symbols.js";
import { readRegularBytes } from "./build-paths.js";

const AREA = /^\s*\.area\s+(\S+)/;
const LABEL = /^(_\w+)(::?)(?:\s|$)/;
const JUMP = /^\s*(?:call|jp)\s+(?:(?:n?[cz])\s*,\s*)?(_\w+)\s*(?:;.*)?$/i;
const LOCATION = /^;([^:]+):([1-9]\d{0,7}):/;

export function directCalls(assembly, source) {
  if (!/^\s*\.area\s+_CODE_[1-9]/m.test(assembly)) return [];
  const regions = new Map();
  const local = new Set();
  let region, caller, line;
  for (const text of assembly.split("\n")) {
    const area = AREA.exec(text);
    if (area) {
      const name = area[1];
      if (/^_CODE_[1-9]\d*$/.test(name) && !regions.has(name)) {
        regions.set(name, { calls: [], labels: new Set() });
      }
      region = regions.get(name);
      caller = line = undefined;
      continue;
    }
    const label = LABEL.exec(text);
    if (label) {
      caller = label[1];
      if (label[2] === ":") local.add(caller);
      else region?.labels.add(caller);
      continue;
    }
    if (!region || !caller) continue;
    const location = LOCATION.exec(text);
    if (location) {
      line = location[1] === source ? Number(location[2]) : undefined;
      continue;
    }
    const target = JUMP.exec(text)?.[1];
    if (target) region.calls.push({ caller, target, line });
  }
  const calls = [];
  for (const { labels, calls: list } of regions.values()) {
    // The assembler may name an automatic area _CODE_255. An exported
    // symbol in that same area gives its final bank, even for static callers.
    const [anchor] = labels;
    if (!anchor) continue;
    for (const call of list) {
      if (!local.has(call.target) && !labels.has(call.target)) calls.push({ ...call, anchor });
    }
  }
  return calls;
}

function switchable(address) {
  const offset = address & 0xffff;
  return offset >= 0x4000 && offset < 0x8000 ? address >>> 16 : 0;
}

export function unsafeCalls(sources, analysis, definitions) {
  const seen = new Set();
  const issues = [];
  for (const [i, unit] of analysis.entries()) {
    for (const { anchor, caller, target, line } of unit.calls ?? []) {
      const from = switchable(definitions.get(anchor));
      const to = switchable(definitions.get(target));
      const key = i + "/" + caller + "/" + target;
      if (!from || !to || from === to || seen.has(key)) continue;
      seen.add(key);
      const name = target.slice(1);
      issues.push({
        severity: "error",
        code: "CROSS_BANK_CALL",
        resourcePath: sources[i],
        ...(line && { line }),
        message: `${caller.slice(1)} in ROM bank ${from} calls ${name} in bank ${to} without switching banks.`,
        suggestedAction: `Add BANKED to both the declaration and definition of ${name} or keep the functions in one source file. The previous ROM is unchanged.`,
      });
    }
  }
  return issues;
}

export async function checkCallBanks(file, sources, analysis, limit) {
  if (!analysis?.some((unit) => unit.calls?.length)) return [];
  try {
    const symbols = await readRegularBytes(file, limit, "linker definitions");
    return unsafeCalls(sources, analysis, parseNoiDefinitions(symbols.toString("utf8")));
  } catch {
    return [
      {
        severity: "error",
        code: "BUILD_FAILED",
        message: "Cannot check direct calls across ROM banks because linker definitions are unavailable.",
        suggestedAction: "Check game.noi in the linker output and rebuild.",
      },
    ];
  }
}
