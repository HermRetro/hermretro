// SDCC's secondary -S --debug pass writes per-file .adb records. Never link
// them, or rely on the compiler's generated struct names across modules.
const FIELD = /\(\{(\d+)\}S:S\$(\w+)\$[^()]*\((\{\d+\}[^)]*)\)/g;
const GLOBAL = /^S:G\$(\w+)\$[^()]*\((\{\d+\}[^)]*)\),[A-Z],/gm;
const RECORD = /^T:[^\n$]+\$(\w+)\[(.*)\]$/gm;
const MAX_DEPTH = 8;

export function definedGlobals(assembly) {
  return new Set([...assembly.matchAll(/^_(\w+)::\s*\.ds\s+\d+/gm)].map(([, name]) => name));
}

export function variableTypes(information, globals, assembly, source) {
  const records = new Map([...information.matchAll(RECORD)].map(([, name, contents]) => [name, contents]));
  // These are references in the compiler listing, never a claim that a
  // particular statement caused a failed assertion.
  const lines = new Map();
  for (const [, file, line, code] of assembly.matchAll(/^;(.+?\.c):(\d+): (.*)$/gm)) {
    if (file !== source) continue;
    for (const [word] of code.matchAll(/\b[A-Za-z_]\w*\b/g)) {
      if (!globals.has(word)) continue;
      const seen = lines.get(word) ?? new Set();
      if (seen.size < 3) seen.add(Number(line));
      lines.set(word, seen);
    }
  }
  let remaining = 4096;
  function layout(spec, depth) {
    if (depth > MAX_DEPTH || --remaining < 0) return;
    const match = /^\{(\d+)\}((?:DA\d+d,)*)(SC|SI|ST\w+):([SU])$/.exec(spec);
    if (!match) return; // Skip pointers, wide integers, functions and bitfields.
    const [, total, prefix, type, sign] = match;
    const size = Number(total);
    if (!size || size > 8192) return;
    const dimensions = [...prefix.matchAll(/DA(\d+)d,/g)].map(([, n]) => Number(n));
    if (dimensions.length > MAX_DEPTH) return;
    const width = dimensions.reduce((bytes, count) => bytes / count, size);
    if (!Number.isInteger(width) || width < 1) return;
    const item = { size, ...(dimensions.length ? { dimensions } : {}) };
    if (type === "SC" || type === "SI") {
      if (width !== (type === "SC" ? 1 : 2)) return;
      return { ...item, type: (sign === "S" ? "i" : "u") + width * 8 };
    }
    const fields = [];
    for (const [, offset, name, definition] of (records.get(type.slice(2)) ?? "").matchAll(FIELD)) {
      const field = layout(definition, depth + 1);
      if (field && Number(offset) + field.size <= width) fields.push([name, { ...field, offset: Number(offset) }]);
    }
    if (fields.length) return { ...item, fields: Object.fromEntries(fields) };
  }
  const variables = [];
  for (const [, name, spec] of information.matchAll(GLOBAL)) {
    if (!globals.has(name)) continue;
    const type = layout(spec, 0);
    variables.push([name, type ? { ...type, lines: [...(lines.get(name) ?? [])] } : { size: 0 }]);
  }
  return variables;
}

export function typeTable(sources, analysis) {
  const variables = new Map();
  let remaining = 512 * 1024;
  for (const [i, source] of sources.entries()) {
    for (const [name, type] of analysis[i]?.types ?? []) {
      const item = { ...type, source };
      remaining -= Buffer.byteLength(JSON.stringify([name, item]));
      if (remaining < 0) break;
      variables.set(name, variables.has(name) ? undefined : item);
    }
  }
  return Object.fromEntries(variables);
}
