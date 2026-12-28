import { readFile } from "node:fs/promises";
import path from "node:path";
import { isMissing } from "../project/project-creation.js";
import { debugArguments } from "./c-game-settings.js";
import { definedGlobals, variableTypes } from "./c-types.js";
import { directCalls } from "./c-banks.js";

const EQUATE = /^_\w+\s*=\s*0x[0-9a-f]+\s*$/im;
const DEBUG_EQUATE = /^(\S+)\s*==\s*0x([0-9a-f]+)\s*$/gim;
const DEBUG_SIZE = /^S:(\S+?)\(\{(\d+)\}/gm;

/** The variables a C source places by address (C's __at), from its assembly and debug information as sdcc writes them
 * with --debug: name, as C spells it, address and size in bytes. */
export function placedVariables(assembly, information) {
  const sizes = new Map([...information.matchAll(DEBUG_SIZE)].map(([, key, size]) => [key, Number(size)]));
  return [...assembly.matchAll(DEBUG_EQUATE)].flatMap(([, key, address]) =>
    sizes.has(key) ? [{ name: key.split("$")[1], address: Number.parseInt(address, 16), size: sizes.get(key) }] : [],
  );
}

async function listing(assembly) {
  try {
    return await readFile(assembly, "utf8");
  } catch (error) {
    if (isMissing(error)) return "";
    throw error;
  }
}

// sdcc gives a variable placed by address no size in the object or the linker's map, only in its debug information,
// which would also fill the ROM's symbol files: each source whose assembly places one is compiled again, apart.
/** What the C sources among `sources` place by address, with the file each is in; `failed`, the outcome of a compile
 * for sizes that did not finish. */
export async function measurePlaced(staging, sources, objects, run, cache) {
  async function measure(source, index) {
    const cached = cache?.analysis(source);
    if (cached) return cached;
    if (!source.endsWith(".c")) return {};
    const stem = objects[index].replace(/\.o$/, "");
    const original = await listing(path.join(staging, `${stem}.asm`));
    const calls = directCalls(original, source);
    const globals = cache && definedGlobals(original);
    if (!EQUATE.test(original) && !globals?.size) return calls.length ? { calls } : {};
    const output = `${stem}.sizes.asm`;
    let outcome = await run(debugArguments(source, output, Boolean(cache)));
    if (cache && !outcome.ok && !outcome.cancelled && !outcome.timedOut && !outcome.outputLimit) {
      // A compiler may reject the cheaper register allocation for this file.
      outcome = await run(debugArguments(source, output));
    }
    if (!outcome.ok) return { failed: outcome };
    const [assembly, information] = await Promise.all(
      ["asm", "adb"].map((extension) => readFile(path.join(staging, `${stem}.sizes.${extension}`), "utf8")),
    );
    const placed = placedVariables(assembly, information).map((variable) => ({ ...variable, resourcePath: source }));
    if (!globals) return { placed, calls };
    for (const { name } of placed) globals.add(name);
    return { placed, calls, types: variableTypes(information, globals, original, source) };
  }
  const analysis = [];
  const parallel = cache ? 4 : 1;
  for (let start = 0; start < sources.length; start += parallel) {
    const batch = sources.slice(start, start + parallel);
    const measured = await Promise.all(batch.map((source, i) => measure(source, i + start)));
    const failed = measured.find((item) => item.failed);
    if (failed) return failed;
    analysis.push(...measured);
  }
  return { placed: analysis.flatMap((item) => item.placed ?? []), analysis };
}
