import path from "node:path";
import { GameStudioProjectError } from "../project/project-error.js";
import { isObject } from "../shared/values.js";

export const C_COLOR_MODES = ["gbc-only", "gbc"];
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
export function readCGameSettings(bytes) {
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
  return {
    colorMode: setting(descriptor, "colorMode", C_COLOR_MODES, "gbc-only"),
    saveKiB: setting(descriptor, "saveKiB", C_SAVE_KIB, 0),
    title: headerTitle(descriptor.name),
  };
}

/** The same one-step lcc invocation for an independent C probe and for its retained game. */
export function standaloneArguments(source, rom, colorMode) {
  const colorFlags = colorMode === "gbc-only" ? ["-Wm-yC"] : colorMode === "gbc" ? ["-Wm-yc"] : [];
  return [...colorFlags, "-o", rom, source];
}

export function compileArguments(source, object, standalone) {
  return [...(standalone ? [] : ["-Isrc"]), "-Wf-MD", "-c", "-o", object, source];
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
export function debugArguments(source, assembly) {
  return ["-Isrc", "-Wf--debug", "-S", "-o", assembly, source];
}

export function linkArguments(settings, objects, rom) {
  return [
    "-autobank",
    "-Wb-ext=.rel",
    "-Wl-m",
    "-Wl-w",
    "-Wl-j",
    "-Wm-yS",
    settings.colorMode === "gbc" ? "-Wm-yc" : "-Wm-yC",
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
  if (settings.standaloneSource) {
    const colorFlag = settings.colorMode === "dmg" ? 0 : settings.colorMode === "gbc" ? 0x80 : 0xc0;
    return { cartridgeType: 0, ramSizeCode: 0, colorFlag };
  }
  return {
    cartridgeType: settings.saveKiB === 0 ? 0x19 : 0x1b,
    ramSizeCode: RAM_SIZE_CODES[settings.saveKiB],
    colorFlag: settings.colorMode === "gbc" ? 0x80 : 0xc0,
  };
}
