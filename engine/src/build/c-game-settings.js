import { editableRuntime } from "../shared/runtime.js";
import path from "node:path";
import { GameStudioProjectError } from "../project/project-error.js";
import { isObject } from "../shared/values.js";

export const C_COLOR_MODES = ["gbc-only", "gbc"];
export const V3_COLOR_MODES = { gbc: "gbc-only", compatible: "gbc", dmg: "dmg" };
const CARTRIDGE_COLORS = {
  "gbc-only": { flag: 0xc0, args: ["-Wm-yC"] },
  gbc: { flag: 0x80, args: ["-Wm-yc"] },
  dmg: { flag: 0, args: [] },
};
export const C_SAVE_KIB = [0, 8, 32, 128];
const RAM_BANK_FLAGS = { 8: "-Wm-ya1", 32: "-Wm-ya4", 128: "-Wm-ya16" };
const RAM_SIZE_CODES = { 0: 0x00, 8: 0x02, 32: 0x03, 128: 0x04 };
const TITLE_BYTES = 15;

function invalidSettings(message) {
  return new GameStudioProjectError("INVALID_C_SETTINGS", message, "gbdk.json");
}
function setting(descriptor, key, allowed, fallback) {
  const value = descriptor[key] === undefined ? fallback : descriptor[key];
  if (!allowed.includes(value)) {
    throw invalidSettings(
      `gbdk.json's ${key} must be one of ${allowed.map((item) => JSON.stringify(item)).join(", ")}.`,
    );
  }
  return value;
}

/** The cartridge header's title from a game's name: upper-case letters, digits and spaces, at most 15. */
export function headerTitle(name) {
  if (typeof name !== "string") return "";
  return name
    .toUpperCase()
    .replace(/[^A-Z0-9 ]/g, "")
    .trim()
    .slice(0, TITLE_BYTES)
    .trim();
}

/** A C game's build settings from its gbdk.json bytes; unknown keys are ignored. */
export function readCGameSettings(bytes, runtimeVersion) {
  let descriptor;
  try {
    descriptor = JSON.parse(bytes.toString("utf8"));
  } catch (error) {
    throw invalidSettings(`gbdk.json is not valid JSON: ${error instanceof Error ? error.message : String(error)}`);
  }
  if (!isObject(descriptor)) throw invalidSettings("gbdk.json must hold a JSON object.");
  // A saved single-file recipe is portable with the project. It grants no tools or filesystem access.
  if (descriptor.standaloneSource !== undefined) {
    const source = descriptor.standaloneSource;
    if (
      typeof source !== "string" ||
      !source.startsWith("src/") ||
      !source.endsWith(".c") ||
      /[\\\x00-\x1f]/.test(source) ||
      source.split("/").some((part) => !part || part.startsWith(".") || part === "__pycache__")
    ) {
      throw invalidSettings("gbdk.json's standaloneSource must name a .c file under src/.");
    }
    return {
      standaloneSource: source,
      colorMode: setting(descriptor, "colorMode", ["dmg", ...C_COLOR_MODES], "dmg"),
      saveKiB: setting(descriptor, "saveKiB", [0], 0),
      title: "",
    };
  }
  const runtime = editableRuntime(runtimeVersion) && descriptor.hermretro === runtimeVersion;
  if (runtimeVersion === 3 && !runtime) {
    throw invalidSettings("The selected V3 game needs hermretro set to 3 in gbdk.json.");
  }
  // A migrated V2 project can retain its original, project-local artwork
  // compiler. This changes validation of its conversion index only.
  const converter = runtimeVersion === 3 ? setting(descriptor, "converterVersion", [2, 3], 3) : undefined;
  const banks = descriptor.wramBanks ?? {};
  if (
    runtime &&
    (!isObject(banks) ||
      Object.entries(banks).some(
        ([name, bank]) => !/^[a-zA-Z_]\w*$/.test(name) || !Number.isInteger(bank) || bank < 1 || bank > 7,
      ))
  ) {
    throw invalidSettings("wramBanks maps C variable names to work RAM banks 1 through 7.");
  }
  return {
    colorMode:
      runtimeVersion === 3 && descriptor.colorMode === undefined
        ? "auto"
        : setting(descriptor, "colorMode", converter === 3 ? Object.values(V3_COLOR_MODES) : C_COLOR_MODES, "gbc-only"),
    saveKiB: setting(descriptor, "saveKiB", C_SAVE_KIB, 0),
    title: headerTitle(descriptor.name),
    ...(runtime ? { runtimeVersion, wramBanks: banks } : {}),
    ...(converter === 2 ? { converterVersion: 2 } : {}),
  };
}

/** A V3 conversion chooses the header by default. Bare C keeps descriptor settings. */
export function settingsForTarget(settings, target, sgb = false) {
  if (settings.runtimeVersion !== 3) return settings;
  return {
    ...settings,
    ...(settings.colorMode === "auto" && { colorMode: V3_COLOR_MODES[target ?? "gbc"] }),
    ...(sgb && (target === "compatible" || target === "dmg") && { sgb: true }),
  };
}

/** The same one-step lcc invocation for an independent C probe and for its retained game. */
export function standaloneArguments(source, rom, colorMode) {
  return [...CARTRIDGE_COLORS[colorMode ?? "dmg"].args, "-o", rom, source];
}

export function compileArguments(source, object, standalone, listing = false) {
  // V2 reads the optimizer's annotations in the assembly comments. Keep the
  // target, optimizer and linker settings identical to the ordinary C build.
  // Ask the preprocessor to report time macros even when a macro pasted their names together.
  const notes = !standalone && listing && source.endsWith(".c") ? ["-Wf--i-code-in-asm", "-Wf-Wp-Wdate-time"] : [];
  return [...(standalone ? [] : ["-Isrc"]), "-Wf-MD", ...notes, "-c", "-o", object, source];
}

/** sdcc's preprocessor alone on `source` in `staging`, writing the files it read to `dependencies`: each by its
 * absolute path, as `source` and src/ are named by theirs, and a header it could not find as the source spells it. */
export function preprocessArguments(staging, source, object, dependencies, standalone) {
  const sources = path.join(staging, "src");
  return [
    ...(standalone ? [] : [`-I${sources}`]),
    "-Wf-M",
    `-Wf-Wp-MG,-MF,${dependencies}`,
    "-c",
    "-o",
    object,
    path.join(staging, source),
  ];
}

/** A compile of `source` to `assembly` alone, with sdcc's debug information beside it. */
export function debugArguments(source, assembly, typesOnly = false) {
  // V2 needs global declarations and absolute addresses from most sources.
  // Local register allocation and peephole optimization cannot affect them.
  // These flags never reach an object file or the linker.
  const fast = typesOnly ? ["-Wf--max-allocs-per-node", "-Wf1", "-Wf--no-peep"] : [];
  return ["-Isrc", "-Wf--debug", ...fast, "-S", "-o", assembly, source];
}

export function linkArguments(settings, objects, rom) {
  return [
    "-autobank",
    "-Wb-ext=.rel",
    "-Wl-m",
    "-Wl-w",
    "-Wl-j",
    "-Wm-yS",
    ...CARTRIDGE_COLORS[settings.colorMode].args,
    ...(settings.sgb ? ["-Wm-ys"] : []),
    "-Wm-yoA",
    ...(settings.saveKiB === 0 ? ["-Wm-yt0x19"] : ["-Wm-yt0x1B", RAM_BANK_FLAGS[settings.saveKiB]]),
    ...(settings.title ? [`-Wm-yn${settings.title}`] : []),
    "-o",
    rom,
    ...objects,
  ];
}

/** The header bytes a build with these settings must write. */
export function expectedCartridge(settings) {
  const colorFlag = CARTRIDGE_COLORS[settings.colorMode].flag;
  if (settings.standaloneSource) {
    return { cartridgeType: 0, ramSizeCode: 0, colorFlag };
  }
  return {
    cartridgeType: settings.saveKiB === 0 ? 0x19 : 0x1b,
    ramSizeCode: RAM_SIZE_CODES[settings.saveKiB],
    ...(settings.sgb && { sgb: true }),
    colorFlag,
  };
}
