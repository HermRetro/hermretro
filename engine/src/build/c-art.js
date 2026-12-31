import { readFile } from "node:fs/promises";
import path from "node:path";
import { GameStudioProjectError } from "../project/project-error.js";
import { isObject } from "../shared/values.js";
import { customBakedUnit, generatedUnit, nativeUnits } from "./c-units.js";
import { readRegularBytes } from "./build-paths.js";
import { C_SOURCE_LIMITS } from "./c-sources.js";
import { V3_COLOR_MODES } from "./c-game-settings.js";

const INDEX = "src/baked/index.json";
const ART = "assets/art/";
const BAKED = "src/baked/";
const LOCK = "assets/plugins.lock.json";
const PREVIEW = "assets/preview.png";

// A conversion can replace a check without changing a single byte of the ROM.
export async function currentCheck(root, name) {
  try {
    const bytes = await readRegularBytes(path.join(root, INDEX), C_SOURCE_LIMITS.fileBytes, INDEX, {
      singleLink: true,
    });
    const checks = JSON.parse(bytes.toString("utf8"))?.checks;
    if (isObject(checks) && Object.hasOwn(checks, name)) return checks[name];
  } catch (cause) {
    throw new Error("Cannot read the latest game checks. Convert and build again.", { cause });
  }
}

function stale(
  file,
  hint = "Run chromatic_project_script on assets/art/make.py before building. Keep hand edits outside src/baked/.",
) {
  throw new GameStudioProjectError("STALE_ARTWORK", file + " changed. " + hint, file);
}

function invalidIndex(managed) {
  if (managed) stale(INDEX);
  throw new GameStudioProjectError(
    "STALE_ARTWORK",
    "Found src/baked/index.json without a V3 converter, lock or generated units. For runtime games restore the conversion. " +
      "For bare C, inspect the index with a scratch/ helper. If it is custom metadata, preserve a copy under art/, " +
      "update the generator to write there and empty only the old index.",
    INDEX,
  );
}

// Bare V3 games can have an unrelated Python art generator at the same path.
// The converter package, plugin lock or any generated unit requires a valid index.
function requiresIndex(name) {
  return (
    name === LOCK ||
    name.startsWith(ART + "hermretro/") ||
    (name.startsWith(BAKED) && name !== INDEX && !customBakedUnit(name))
  );
}

// Compare the exact staged bytes. No project script runs implicitly at build time.
export async function checkArtwork(staging, files, settings = {}) {
  const legacy = settings.runtimeVersion === 3 && settings.converterVersion === 2;
  const composed = settings.runtimeVersion === 3 && !legacy;
  const input = (name) => name.startsWith(ART) || (composed && name.startsWith("assets/") && name !== PREVIEW);
  const hashes = new Map(files.map((file) => [file.path, file.sha256]));
  const managed = composed
    ? files.some(({ path }) => requiresIndex(path))
    : legacy || hashes.has(ART + "make.py") || files.some(({ path }) => path.startsWith(BAKED));
  if (!hashes.has(INDEX)) {
    if (managed) stale(INDEX);
    return;
  }
  let index;
  try {
    const text = await readFile(path.join(staging, INDEX), "utf8");
    // Helpers can empty a placeholder but cannot remove a file from a game.
    // Recognize only empty containers in a project with no managed artifacts.
    if (!managed && !text.trim()) return;
    index = JSON.parse(text);
    if (!managed && (Array.isArray(index) || isObject(index)) && !Object.keys(index).length) return;
  } catch {
    invalidIndex(managed);
  }
  if (!managed) invalidIndex(false);
  if (!isObject(index) || !isObject(index.inputs) || !isObject(index.outputs)) stale(INDEX);
  if (legacy && (index.version !== undefined || index.nativeUnits !== undefined || hashes.has(LOCK))) {
    throw new GameStudioProjectError(
      "INVALID_C_SETTINGS",
      "converterVersion 2 is only for a copy using its original V2 artwork converter.",
      "gbdk.json",
    );
  }
  const names = composed ? nativeUnits(index) : [];
  if (!names) stale(INDEX);
  const editable = new Set(names);
  const expected = new Map();
  for (const [name, hash] of Object.entries(index.inputs)) {
    if (!input(name)) stale(INDEX);
    expected.set(name, hash);
  }
  for (const [name, hash] of Object.entries(index.outputs)) {
    const output = composed ? generatedUnit : /^(?:art|music)(?:_\w+)?\.[ch]$/;
    if (!output.test(name)) stale(INDEX);
    if (editable.has(name) && !hashes.has(BAKED + name)) {
      throw new GameStudioProjectError(
        "STALE_ARTWORK",
        "Restore the missing native file " + BAKED + name + ".",
        BAKED + name,
      );
    }
    expected.set(BAKED + name, editable.has(name) ? hashes.get(BAKED + name) : hash);
  }
  if (typeof index.preview !== "string") stale(INDEX);
  expected.set(PREVIEW, index.preview);
  function mismatch(name) {
    if (composed && name === LOCK) stale(name, "Restore the plugin lock from the last conversion.");
    if (composed && name.startsWith(BAKED) && hashes.has(name)) {
      stale(name, "Preserve edits outside src/baked/ and restore the generated files before converting.");
    }
    if (composed && name.startsWith(ART) && hashes.has(ART + "make.py")) {
      stale(
        name,
        'Use chromatic_rom_build {"convert":true} or run chromatic_project_script on assets/art/make.py first.',
      );
    }
    stale(name);
  }
  for (const [name, hash] of expected) {
    if (typeof hash !== "string" || hashes.get(name) !== hash) mismatch(name);
  }
  for (const name of hashes.keys()) {
    if (name !== INDEX && (input(name) || name.startsWith(BAKED)) && !expected.has(name)) mismatch(name);
  }
  if (composed) {
    if (index.version !== 3 || !expected.has(LOCK) || !isObject(index.profile)) stale(INDEX);
    const { target } = index.profile;
    if (typeof target !== "string" || !Object.hasOwn(V3_COLOR_MODES, target)) stale(INDEX);
    if (
      index.profile.sgb !== undefined &&
      (typeof index.profile.sgb !== "boolean" || (index.profile.sgb && target === "gbc"))
    )
      stale(INDEX);
    if (settings.colorMode !== "auto" && settings.colorMode !== V3_COLOR_MODES[target]) {
      throw new GameStudioProjectError(
        "INVALID_C_SETTINGS",
        "The cartridge colorMode conflicts with the V3 target. Omit colorMode in gbdk.json to follow Game(target=...).",
        "gbdk.json",
      );
    }
    const sram = index.profile.saveBytes;
    if (!Number.isSafeInteger(sram) || sram < 0 || sram > settings.saveKiB * 1024) {
      throw new GameStudioProjectError(
        "INVALID_C_SETTINGS",
        "Save allocation exceeds saveKiB in gbdk.json.",
        "gbdk.json",
      );
    }
  }
  // Optional hints stay local to this build. Earlier games have no pose index.
  return {
    ...(composed && { target: index.profile.target }),
    ...(composed && index.profile.sgb && { sgb: true }),
    spritePoses: isObject(index.spritePoses) ? index.spritePoses : undefined,
    checks: index.checks,
  };
}
