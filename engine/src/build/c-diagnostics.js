import { offered } from "../shared/offered.js";
import path from "node:path";

const ERROR =
  /\b(?:fatal error|error(?:\s+\d+)?\s*[:#]|undefined (?:symbol|global)|unresolved symbol|syntax error)(?:\s|$)/i;
const LOCATION = /^(.+?):(\d+)(?::\d+)?:/;
const WARNING = /^.+?:\d+(?::\d+)?: warning\b/i;
const TOO_LARGE_FOR_BANK =
  /^BankPack: ERROR! Area \S+, bank \d+, size (\d+) is too large for bank size (\d+) \(file (?:build\/obj\/)?(.+?)(?:\.o)?\)$/;
const OUT_OF_BANKS = /^BankPack: ERROR! Failed to assign bank for Area \S+, bank \d+, size (\d+)\. Out of banks!$/;
const UNDEFINED = /^\?ASlink-Warning-Undefined Global '(.+)' referenced by module '(.*)'$/;
const DUPLICATE = /^Multiple definition of (\S+)$/;
const CLEANUP_UNCONFIRMED = /compiler process cleanup could not be confirmed/i;

/** How a game's file defines `symbol`, as the linker spells it: in C without the linker's leading _, in assembly as an
 * exported label. */
function definitions(symbol) {
  const label = `${symbol}:: in a .s file`;
  return symbol.startsWith("_") ? `${symbol.slice(1)} in a .c file or ${label}` : label;
}

const folded = (name) => name.normalize("NFC").toLowerCase();

/** The staged file the compiler names `reported`, as it was staged: on a disk that ignores letter case another
 * spelling opens it, and `onDisk`, the staged copy's lookup, finds that spelling. */
async function stagedSpelling(reported, staged, onDisk) {
  if (staged.includes(reported)) return reported;
  const same = staged.find((name) => folded(name) === folded(reported));
  return same && (await onDisk(reported)) ? same : undefined;
}

/** The staged file and line a compiler's message names at its start, as `file:line:`; none for any other file. */
async function located(line, staged, onDisk) {
  const match = LOCATION.exec(line);
  const resourcePath = match && (await stagedSpelling(path.posix.normalize(match[1]), staged, onDisk));
  return resourcePath ? { resourcePath, line: Number(match[2]) } : {};
}

// SDCC also reports "too many parameters" when it has not seen the declaration.
// Name a header only for known APIs and only on an implicit declaration warning.
function warningAction(line) {
  if (line.includes(": warning 94: comparison is always")) {
    return "Check the comparison against the variable's range. A uint8_t counter wraps after 255. Use uint16_t to reach larger bounds.";
  }
  if (line.includes(": warning 126: unreachable code")) {
    return "Check the preceding branch or loop, especially an always-true comparison. A constant feature switch can also exclude this code.";
  }
  const name = /: warning 112: function '([A-Za-z_]\w*)' implicit declaration$/.exec(line)?.[1];
  if (name) {
    if (/^(set_(bkg|sprite)_palette(_entry)?|cpu_(slow|fast)|set_default_palette|cgb_compatibility)$/.test(name)) {
      return `Include <gb/cgb.h> before calling ${name}. Recheck the argument count after rebuilding.`;
    }
    if (/^(move_metasprite(_ex|_flip[xy]|_flipxy)?|hide_metasprite|hide_sprites_range)$/.test(name)) {
      return `Include <gb/metasprites.h> before calling ${name}.`;
    }
    return `Declare ${name} or include its header before this call. Check the spelling.`;
  }
  if (line.includes(": warning 147: excess elements in array initializer")) {
    return "The initializer has more values than the array holds. Check the declared size and remove any extra values.";
  }
  return "Check this line for an out-of-range value, missing return or other unintended behavior.";
}

async function warning(line, staged, onDisk) {
  const where = WARNING.test(line) ? await located(line, staged, onDisk) : {};
  return (
    where.resourcePath && {
      severity: "warning",
      code: "COMPILER_WARNING",
      message: line,
      ...where,
      suggestedAction: warningAction(line),
    }
  );
}

function linkFailure(line) {
  const tooLarge = TOO_LARGE_FOR_BANK.exec(line);
  if (tooLarge) {
    const [, size, bank, resourcePath] = tooLarge;
    return {
      code: "BANKED_FILE_TOO_LARGE",
      message: `${resourcePath} is banked and holds ${size} bytes, more than one bank's ${bank}: everything in one banked file goes in one bank. Nothing was replaced.`,
      resourcePath,
      suggestedAction: offered("graphics_to_c")
        ? `Make what ${resourcePath} holds fit in one bank, then rebuild: split hand-written data into several files, each starting with #pragma bank 255 and holding at most 16 KiB, and convert a picture again with graphics_to_c in pieces whose tables each fit in a bank (a background's take 2 bytes a map tile and 16 a distinct tile).`
        : `Split ${resourcePath} into files of at most 16 KiB, each starting with #pragma bank 255. Rebuild the game.`,
    };
  }
  const outOfBanks = OUT_OF_BANKS.exec(line);
  if (outOfBanks) {
    return {
      code: "ROM_OUT_OF_BANKS",
      message: `The game's banked files need more than the 255 switchable banks of 16 KiB that GBDK's bank packer fills for this cartridge: it had no bank left for an area of ${outOfBanks[1]} bytes. Nothing was replaced.`,
      suggestedAction:
        "Make the game's banked data and code smaller (fewer or smaller pictures and tables), then rebuild.",
    };
  }
  const undefinedSymbol = UNDEFINED.exec(line);
  if (undefinedSymbol) {
    const [, symbol, module] = undefinedSymbol;
    return {
      code: "UNDEFINED_SYMBOL",
      message: `${symbol} is used ${module ? `in module ${module}` : "in an assembly file"} but defined in none of the files the build linked, the game's or GBDK's. Nothing was replaced.`,
      symbol,
      suggestedAction: `Define it once under src/, as ${definitions(symbol)}, correct its name, or remove its use, then rebuild.`,
    };
  }
  const duplicate = DUPLICATE.exec(line);
  if (duplicate) {
    const [, symbol] = duplicate;
    return {
      code: "SYMBOL_DEFINED_TWICE",
      message: `${symbol} is defined more than once among the files the build linked: in more than one of the game's, or in one of them and in GBDK, which defines some names itself. Nothing was replaced.`,
      symbol,
      suggestedAction: `If several of the game's files define it (as ${definitions(symbol)}), keep one definition and have the others use it (declared extern in C, a shared header does it once; a .s file uses it by name), or make each file's own private (static in C, a label with one colon in a .s file); if only one does, GBDK has that name: rename the game's. Then rebuild.`,
    };
  }
  return undefined;
}

function atlasAction(name, atlasExports) {
  const array = /^(\w+)_(ids|attrs)$/.exec(name);
  if (array) {
    const [, base, kind] = array;
    const alternate = base.endsWith("_map") ? base.slice(0, -4) : base + "_map";
    const key = atlasExports.has(base) ? base : alternate;
    const table = atlasExports.get(key);
    if (table) {
      return `${table.resourcePath} defines ${key}_${kind}. Check the spelling and make its declaration visible before use.`;
    }
  }
  const size = /^(\w+)_(W|H|WIDTH|HEIGHT)$/.exec(name);
  if (size) {
    const base = size[1].toLowerCase();
    const key = atlasExports.has(base) ? base : base + "_map";
    const table = atlasExports.get(key);
    if (!table) return;
    const field = size[2].startsWith("W") ? "width" : "height";
    return `${table.resourcePath} loads ${key}_ids at ${table.width}×${table.height} tiles. For that map, emit #define ${name} ${table[field]} from the atlas ${field} in your generator.`;
  }
}

function errorAction(line, where, atlasExports) {
  if (where.line === undefined) {
    return "Find the source the retained compiler output names for this symbol or file, fix it, then rebuild.";
  }
  const spriteSize = /: error 20: Undefined identifier 'SPRITES_8X(8|16)'$/.exec(line);
  if (spriteSize) return "Use SPRITES_8x" + spriteSize[1] + " from <gb/gb.h>. The x is lowercase.";
  const window = /: error 20: Undefined identifier '(HIDE|SHOW)_WINDOW'$/.exec(line);
  if (window) return `Use ${window[1]}_WIN from <gb/gb.h>.`;
  const name = atlasExports?.size && /: error 20: Undefined identifier '(\w+)'$/.exec(line)?.[1];
  const action = name && atlasAction(name, atlasExports);
  if (action) return action;
  if (line.endsWith(": error 146: two or more storage classes in declaration for 'reset'"))
    return "GBDK declares reset() in <gb/gb.h>. Rename your restart helper and its calls to game_reset().";
  return "Fix the named source file at that line (the retained compiler output has the rest), then rebuild.";
}

async function lineDiagnostic(line, success, staged, onDisk, atlasExports) {
  const severity = success ? "warning" : "error";
  if (CLEANUP_UNCONFIRMED.test(line)) {
    return {
      severity,
      code: "BUILD_CLEANUP_UNCONFIRMED",
      message: line,
      suggestedAction:
        "Inspect the reported compiler process before starting another build. No successful build or debug receipt is claimed.",
    };
  }
  const found = await warning(line, staged, onDisk);
  if (found) return found;
  const failure = linkFailure(line);
  if (failure) return { severity, ...failure };
  if (!ERROR.test(line)) return undefined;
  // The line number is in SDCC's temporary assembly, not in the C file.
  const assembly = /^build\/obj\/(src\/.+\.c)\.asm:\d+: Error: <([mp])> /.exec(line);
  if (assembly && staged.includes(assembly[1])) {
    return {
      severity,
      code: "COMPILER_ERROR",
      message: line,
      resourcePath: assembly[1],
      suggestedAction:
        assembly[2] === "m"
          ? "Check for duplicate labels or recursive macros. Inline assembly labels like 00101$ can collide with SDCC labels. Rename the label and its jumps together."
          : "Check the preceding assembler errors first. A duplicate label can change addresses between passes.",
    };
  }
  const where = await located(line, staged, onDisk);
  return {
    severity,
    code: "COMPILER_ERROR",
    message: line,
    suggestedAction: errorAction(line, where, atlasExports),
    ...where,
  };
}

// SDCC can emit one warning per statement after a single bad loop. Keep
// distinct causes visible within the response limit. The build log stays raw.
function groupUnreachable(items) {
  const result = [];
  const unreachable = (item) =>
    item.code === "COMPILER_WARNING" && item.message.endsWith(": warning 126: unreachable code");
  for (let i = 0; i < items.length; i++) {
    const first = items[i];
    const lines = [];
    if (unreachable(first)) {
      while (i + 1 < items.length && lines.length < 15) {
        const next = items[i + 1];
        if (next.resourcePath !== first.resourcePath || !unreachable(next)) break;
        lines.push(next.line);
        i++;
      }
    }
    result.push(lines.length ? { ...first, message: first.message + " (also at " + lines.join(", ") + ")" } : first);
  }
  return result;
}

/** What a C build's commands printed, as diagnostics: errors, the link's refusals, and the compiler's warnings in the
 * game's files, the paths it staged (`staged`), which `onDisk` looks up in the staged copy; an error is located in
 * those files the same way. */
export async function cOutputDiagnostics({
  stdout,
  stderr,
  success,
  staged,
  onDisk,
  atlasExports,
  groupWarnings = false,
}) {
  const lines = `${stderr}\n${stdout}`
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const items = (
    await Promise.all(lines.map((line) => lineDiagnostic(line, success, staged, onDisk, atlasExports)))
  ).filter(Boolean);
  // Confirm the other declaration before attributing a conflict to GBDK.
  for (const [i, item] of items.entries()) {
    if (!item.resourcePath || item.code !== "COMPILER_ERROR") continue;
    const name = /: error 91: extern definition for '(\w+)' mismatches with declaration\.$/.exec(item.message)?.[1];
    if (name && /\/gbdk\/include\/gb\/gb\.h:\d+: error 177: previously defined here$/.test(items[i + 1]?.message)) {
      item.suggestedAction = `<gb/gb.h> already declares ${name}. Rename the game's identifier and its uses, or match the header declaration.`;
    }
  }
  return groupWarnings ? groupUnreachable(items) : items;
}
