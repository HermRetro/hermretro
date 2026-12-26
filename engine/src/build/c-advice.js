import { readFile } from "node:fs/promises";
import path from "node:path";
import { isMissing } from "../project/project-creation.js";

// A specific GBDK 4.5.0 listing loses bit 8 on a widening shift. An ordinary
// 16-bit shift propagates carry into the high byte. A source cast alone is fine.
const SHIFT = /\(\s*(?:u?int16_t|unsigned\s+int)\s*\)\s*\w+\s*<<\s*1\b/;
const LOST_CARRY = /add a, a\nld hl, #_\w+\nld \(hl\+\), a\nxor a, a\nld \(hl\), a/;

export function castAdvice(source, assembly) {
  const warnings = [];
  const locations = [...assembly.matchAll(/^;(.+?\.[ch]):(\d+): (.*)$/gm)];
  for (const [index, match] of locations.entries()) {
    if (match[1] !== source || !SHIFT.test(match[3])) continue;
    const code = assembly
      .slice(match.index + match[0].length, locations[index + 1]?.index)
      .split("\n")
      .filter((line) => line.startsWith("\t"))
      .map((line) => line.trim().replace(/\s+/g, " "))
      .join("\n");
    if (LOST_CARRY.test(code)) {
      warnings.push({
        severity: "warning",
        code: "CHECK_WIDENING_SHIFT",
        resourcePath: source,
        line: Number(match[2]),
        message: source + ":" + match[2] + ": The compiled shift appears to discard the carry above 127.",
        suggestedAction: "Test with 200. For a widened unsigned byte, try multiplying by 2 and check for 400.",
      });
    }
  }
  return warnings;
}

// Keep the checks narrow. A matching C expression alone says nothing about
// what the optimizer emitted. Read the actual compile, including its comments.
const LOCATION = /^;(.+?\.[ch]):(\d+): /;
const ASSIGN = /^;ic:\d+:\s+(iTemp\d+) \[.*?\}\[(\w+)\] := (\w+) \[k/;
const SHIFT_GLOBAL = /^;ic:\d+:\s+(_\w+) \[k.*? = iTemp\d+ .* >> 0x[\da-f]+ /;
const INDIRECT_STORE = /^;ic:\d+:\s+\*\(iTemp\d+ \[k.*?\[l h \]\) := /;

export function assignmentAdvice(source, assembly) {
  const warnings = [];
  const assigned = new Set();
  let line, shift;
  function warn(at, code, message, suggestedAction) {
    if (!at || warnings.length >= 16) return;
    warnings.push({
      severity: "warning",
      code,
      resourcePath: source,
      line: at,
      message: source + ":" + at + ": " + message,
      suggestedAction,
    });
  }
  for (const text of assembly.split("\n")) {
    const mark = LOCATION.exec(text);
    if (mark) {
      line = mark[1] === source ? Number(mark[2]) : undefined;
      continue;
    }
    if (text.startsWith(";ic:")) {
      if (/^;ic:\d+:\s+_entry\(/.test(text)) assigned.clear();
      // The optimizer put a temporary in the stack slot of a parameter,
      // wrote another value there, then assigned the parameter to itself.
      const store = ASSIGN.exec(text);
      if (store) {
        const [, temp, slot, value] = store;
        if (slot === value && assigned.has(temp)) {
          warn(
            line,
            "CHECK_PARAMETER_REUSE",
            "The compiled assignment may have overwritten " + slot + ".",
            "Choose the value once, e.g. value = hit ? " + slot + " : original. Test both paths.",
          );
        }
        assigned.add(temp);
      }
      if (shift?.loaded && INDIRECT_STORE.test(text)) shift.store = true;
      else {
        const target = SHIFT_GLOBAL.exec(text)?.[1];
        shift = target ? { target, line } : undefined;
      }
    } else if (shift && text.startsWith("\t")) {
      // HL now holds the global address. Did the next pointer write reuse
      // it without reloading the original address?
      const instruction = text.trim().replace(/\s+/g, " ");
      if (shift.store && /^ld \(hl\),/.test(instruction)) {
        warn(
          shift.line,
          "CHECK_SHIFTED_STORE",
          "The compiled shift may have lost a field address.",
          "Copy the byte first, then shift the copy. Test both the field and the result.",
        );
      }
      if (instruction === "ld hl, #" + shift.target) shift.loaded = true;
      else shift = undefined;
    }
  }
  return warnings;
}

export async function compilerAdvice(staging, sources, objects) {
  const warnings = [];
  for (const [index, source] of sources.entries()) {
    if (!source.endsWith(".c")) continue;
    const file = path.join(staging, objects[index].replace(/\.o$/, ".asm"));
    try {
      const listing = await readFile(file, "utf8");
      warnings.push(...castAdvice(source, listing), ...assignmentAdvice(source, listing));
    } catch (error) {
      if (!isMissing(error)) throw error;
    }
  }
  return warnings;
}
