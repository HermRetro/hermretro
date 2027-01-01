import { editableRuntime } from "../shared/runtime.js";
import { readFile } from "node:fs/promises";
import { GameStudioProjectError } from "../project/project-error.js";
import { resolveProjectPath } from "../project/project-files.js";
import { variableBase, variablePath } from "./c-variable.js";

export const C_SYMBOL_MAX_BYTES = 256;
const DEBUG_FOLDERS = ["build/game.gbc.debug", "build/game.gb.debug"];
const REGIONS = [
  { region: "sram", name: "cartridge RAM", start: 0xa000, end: 0xbfff },
  { region: "wram", name: "work RAM", start: 0xc000, end: 0xdfff },
  { region: "hram", name: "high RAM", start: 0xff80, end: 0xfffe },
];
const SUGGESTIONS = 3;
const CARTRIDGE_RAM_BANK_KIB = 8;
const WORK_RAM_BANK_OFFSET = 0x1000;

function refused(code, message, resourcePath) {
  return new GameStudioProjectError(code, message, resourcePath);
}
const hex = (address) => `0x${address.toString(16).padStart(4, "0")}`;

async function debugFile(root, folder, name) {
  const file = await resolveProjectPath(root, `${folder}/${name}`, { mustExist: true }).catch((error) => {
    if (error?.code === "RESOURCE_NOT_FOUND") {
      throw refused(
        "SYMBOLS_UNAVAILABLE",
        `The selected game has no ${folder}/${name}. Run rom_build and start the resulting ROM.`,
      );
    }
    throw error;
  });
  return readFile(file, "utf8");
}

/** The C variables game.noi names, by their C name, to their address (a banked one above 0xFFFF). */
export function noiVariables(text) {
  const variables = new Map();
  for (const [, name, address] of text.matchAll(/^DEF _([A-Za-z_][A-Za-z0-9_]*) 0x([0-9A-Fa-f]+)$/gm)) {
    variables.set(name, Number.parseInt(address, 16));
  }
  return variables;
}

function distance(left, right) {
  let previous = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (const [row, letter] of [...left].entries()) {
    const current = [row + 1];
    for (const [column, other] of [...right].entries()) {
      current.push(
        Math.min(previous[column + 1] + 1, current[column] + 1, previous[column] + (letter === other ? 0 : 1)),
      );
    }
    previous = current;
  }
  return previous[right.length];
}

function nearest(variables, symbol, runtime) {
  return [...variables]
    .filter(([, address]) => REGIONS.some((region) => address >= region.start && address <= region.end))
    .map(([name]) => ({ name, edits: distance(symbol, name) }))
    .filter(({ edits }) => runtime !== 3 || edits <= Math.max(1, Math.floor(symbol.length / 3)))
    .sort((left, right) => left.edits - right.edits || left.name.localeCompare(right.name))
    .slice(0, SUGGESTIONS)
    .map(({ name }) => name);
}

/**
 * Where a C variable of the selected game lies, for a read of `length` bytes from the ROM the emulator runs: refused
 * unless that ROM is the build the game's symbols describe and the variable lies wholly in RAM the read can reach.
 */
export async function cSymbolLocation(project, runningRomSha256, symbol, length) {
  return (await symbolRead(project, runningRomSha256, symbol, length)).location;
}

async function symbolRead(project, digest, symbol, length, runtime) {
  if (length !== undefined && (!Number.isInteger(length) || length < 1 || length > C_SYMBOL_MAX_BYTES)) {
    throw refused("INVALID_INPUT", `A read by symbol is 1 to ${C_SYMBOL_MAX_BYTES} bytes.`);
  }
  const table = await cSymbolTable(project, digest);
  // This register is a single inspection, never a RAM range or a watch probe.
  if (runtime === 3 && symbol === "LCDC_REG" && table.hasLcdc) {
    if (length !== undefined && length !== 1)
      throw refused("SYMBOL_NOT_READABLE", "LCDC_REG is one byte. Use length 1 or omit length.");
    return { location: { region: "lcdc", offset: 0 }, length: 1 };
  }
  if (length === undefined) length = table.scalarWidth(symbol);
  return { location: table(symbol, length), length };
}

/** List names without reading memory. Use the same ROM identity check as an actual read. */
export async function inspectCSymbols(emulator, selectedProject, input, runtime) {
  const { view, symbol, region, offset, bank, length } = input;
  if (view === "symbols") {
    if (runtime !== 3 || Object.keys(input).some((key) => !["view", "symbol", "offset", "limit"].includes(key))) {
      throw new Error("For V3 symbols use only an optional symbol filter, offset and limit.");
    }
    return listCSymbols(await selectedProject(), emulator.romDigest, input);
  }
  if (
    runtime === 3 &&
    (input.visibleOnly !== undefined ||
      input.includeScanlineSummary !== undefined ||
      (input.limit !== undefined && input.limit !== length))
  )
    throw new Error("Use symbol and optional byte length. Omit limit, visibleOnly and includeScanlineSummary.");
  if (
    view !== "memory" ||
    region !== undefined ||
    (offset !== undefined && (runtime !== 3 || offset !== 0)) ||
    (bank !== undefined && (runtime !== 3 || bank !== 0)) ||
    (length === undefined && runtime !== 3)
  ) {
    throw new Error("A read by symbol is the memory view with symbol and length, and no region, offset or bank.");
  }
  return readCSymbol(emulator, await selectedProject(), symbol, length, bank, runtime);
}

export async function listCSymbols(project, digest, { symbol = "", offset = 0, limit = 16 }) {
  const { symbols, types, banks, runtime } = await checkedSymbols(project, digest);
  const query = symbol.toLowerCase();
  const names = [...symbols]
    .filter(
      ([name, address]) =>
        name.length <= 100 &&
        name.toLowerCase().includes(query) &&
        REGIONS.some((region) => address >= region.start && address <= region.end) &&
        (!banks || !Object.hasOwn(banks, name) || banks[name] === 1),
    )
    .map(([name]) => name)
    .sort();
  const page = names.slice(offset, offset + limit);
  const entries = page.map((name) => {
    const info = runtime === 3 && types && Object.hasOwn(types, name) ? types[name] : undefined;
    const type =
      info && !info.dimensions?.length && /^[iu](8|16)$/.test(info.type) && info.size * 8 === Number(info.type.slice(1))
        ? info.type
        : "bytes";
    return [name, type];
  });
  const next = offset + page.length;
  return {
    view: "symbols",
    symbols: Object.fromEntries(entries),
    total: names.length,
    ...(next < names.length && { next }),
  };
}

async function checkedSymbols(project, runningRomSha256) {
  if (project.format !== "c") {
    throw refused(
      "NOT_C_GAME",
      "symbol reads a variable of a game written in C; a GB Studio game's variables are read with emulator_debug.",
    );
  }
  if (runningRomSha256 === undefined) {
    throw refused(
      "EMULATOR_NOT_RUNNING",
      "No ROM is running. Use emulator_run with the default .gb or .gbc build first.",
    );
  }
  // After a target change both outputs can exist. Read the table from
  // the folder whose build record names the running bytes, regardless of age.
  let missing;
  const digests = [];
  for (const folder of DEBUG_FOLDERS) {
    let metadata;
    try {
      metadata = JSON.parse(await debugFile(project.projectRoot, folder, "build.json"));
    } catch (error) {
      if (error?.code === "SYMBOLS_UNAVAILABLE") {
        missing ??= error;
        continue;
      }
      if (!(error instanceof SyntaxError)) throw error;
    }
    if (metadata?.romSha256 !== runningRomSha256) {
      digests.push(String(metadata?.romSha256).slice(0, 12));
      continue;
    }
    const symbols = noiVariables(await debugFile(project.projectRoot, folder, "game.noi"));
    return {
      symbols,
      ...(editableRuntime(metadata.runtime) && {
        runtime: metadata.runtime,
        types: metadata.types,
        banks: metadata.wramBanks,
      }),
    };
  }
  if (!digests.length) throw missing;
  throw refused(
    "SYMBOLS_DO_NOT_MATCH",
    `The running ROM (${runningRomSha256.slice(0, 12)}) is not the build the selected game's symbols describe (${digests.join(", ")}): build with rom_build and start the resulting ROM.`,
  );
}

// Only known GBDK routines in fixed ROM. Aliases at the same address count once.
export async function frameHooks(project, digest) {
  const { symbols } = await checkedSymbols(project, digest);
  const hooks = {};
  const seen = new Set();
  for (const name of [
    "joypad",
    "vsync",
    "wait_vbl_done",
    "set_bkg_palette",
    "set_sprite_palette",
    "set_bkg_palette_entry",
    "set_sprite_palette_entry",
    "set_bkg_tiles",
    "set_win_tiles",
    "set_bkg_tile_xy",
    "set_win_tile_xy",
    "set_bkg_data",
    "set_sprite_data",
    "set_tiles",
    "set_vram_byte",
    "set_vram_data",
    "move_sprite",
    "set_sprite_tile",
    "fill_bkg_rect",
    "fill_win_rect",
  ]) {
    const address = symbols.get(name);
    if (!(address >= 0x150 && address < 0x4000) || seen.has(address)) continue;
    seen.add(address);
    hooks[name === "wait_vbl_done" ? "vsync" : name] ??= address;
  }
  return hooks;
}

export async function cSymbolTable(project, runningRomSha256) {
  const { symbols, types, banks, runtime } = await checkedSymbols(project, runningRomSha256);
  const describe = (name) => variablePath(types, name);
  const hasLcdc = runtime === 3 && symbols.get("LCDC_REG") === 0xff40;
  function checkDebugNames(names) {
    if (runtime !== 3) return;
    const missing = new Set(names.map(variableBase).filter((name) => name && !symbols.has(name)));
    // Keep the nearest-name suggestion for one miss without searching for every absent name.
    if (missing.size > 1)
      throw refused(
        "SYMBOL_NOT_FOUND",
        `This build has no symbols for ${[...missing].join(", ")}. Static variables have no symbol. ` +
          "List non-static globals with emulator_inspect view:symbols and correct debug.variableNames. Nothing advanced.",
      );
  }
  function scalarWidth(symbol) {
    // variablePath defaults an untyped global to u8 for watches. A memory
    // read must never silently return just the first byte of a larger value.
    if (runtime === 3 && !symbols.has(symbol)) locate(symbols, symbol, 1, runtime);
    if (runtime !== 3 || !types || !Object.hasOwn(types, symbol)) {
      throw refused("INVALID_INPUT", "No compiled width for " + symbol + ". Specify length in bytes.");
    }
    return Number(describe(symbol).type.slice(1)) / 8;
  }
  return Object.assign(
    (symbol, length) => {
      if (banks && Object.hasOwn(banks, symbol) && banks[symbol] !== 1) {
        throw refused("SYMBOL_NOT_READABLE", symbol + " uses a switched WRAM bank. Inspect a copy in fixed WRAM.");
      }
      return locate(symbols, symbol, length, runtime);
    },
    {
      describe,
      scalarWidth,
      checkDebugNames,
      hasLcdc,
      runtime,
      checkedWorkRam: !!banks,
      frameEntry: symbols.get("hr_frame"),
    },
  );
}

function locate(variables, symbol, length, runtime) {
  const address = variables.get(symbol);
  if (address === undefined) {
    if (runtime === 3 && /^_?[A-Z][A-Z0-9_]*_REG$/.test(symbol))
      throw refused(
        "SYMBOL_NOT_FOUND",
        `No global named ${symbol}. For hardware registers, inspect a non-static WRAM copy kept by the game.`,
      );
    const near = nearest(variables, symbol, runtime);
    const hint = runtime === 3 ? " List non-static globals with emulator_inspect view:symbols." : "";
    throw refused(
      "SYMBOL_NOT_FOUND",
      `The build has no variable named ${symbol} (a static one has no symbol).${near.length > 0 ? ` Nearest: ${near.join(", ")}.` : ""}${hint}`,
    );
  }
  if (address > 0xffff) {
    throw refused(
      "SYMBOL_NOT_READABLE",
      `${symbol} is in bank ${address >> 16} at ${hex(address & 0xffff)}: a banked symbol cannot be read by name, since the read cannot choose its bank.`,
    );
  }
  const region = REGIONS.find((candidate) => address >= candidate.start && address <= candidate.end);
  if (region === undefined) {
    throw refused(
      "SYMBOL_NOT_READABLE",
      `${symbol} is at ${hex(address)}, outside work RAM, high RAM and cartridge RAM: a const or a function is in ROM, and only variables are read by name.`,
    );
  }
  if (address + length - 1 > region.end) {
    throw refused(
      "SYMBOL_NOT_READABLE",
      `${length} bytes from ${symbol} (${hex(address)}) run past the end of ${region.name} at ${hex(region.end)}.`,
    );
  }
  return { region: region.region, offset: address - region.start, address: hex(address) };
}

/** Refuses a read of cartridge RAM the running cartridge has none of, whose bank the address does not name, or that
 * reads as switched off. */
function checkCartridgeRam(symbol, { kib, enabled }) {
  if (kib === 0) {
    throw refused(
      "SYMBOL_NOT_READABLE",
      `${symbol} is in cartridge RAM, and this cartridge has none: give gbdk.json a saveKiB, build, run, then read again.`,
    );
  }
  if (kib > CARTRIDGE_RAM_BANK_KIB) {
    throw refused(
      "SYMBOL_NOT_READABLE",
      `${symbol} is in cartridge RAM, and this cartridge has ${kib} KiB of it in ${kib / CARTRIDGE_RAM_BANK_KIB} banks: its window at 0xa000 shows whichever bank the game has selected, and the symbol does not say which bank holds ${symbol}, so it is not read by name. A variable in work RAM is (from 0xd000 on, on a frame where the game has work RAM bank 1 selected), and so is one in cartridge RAM with saveKiB 8, one bank.`,
    );
  }
  if (!enabled) {
    throw refused(
      "SYMBOL_NOT_READABLE",
      `${symbol} is in cartridge RAM, whose window reads 0xFF in every byte on this frame, as it does while the game has it disabled: the tool cannot tell that it is enabled, so it is not read. It is read on a frame where the game has it enabled (after ENABLE_RAM, before DISABLE_RAM) and any byte of the window is not 0xFF.`,
    );
  }
}

/** Refuses a read reaching work RAM's switchable window at 0xd000 while it shows a bank other than 1, the bank GBDK
 * places a variable there in. */
function checkWorkRamBank(symbol, address, bank) {
  if (bank === 1) return;
  throw refused(
    "SYMBOL_NOT_READABLE",
    `${symbol} (${address}) reaches work RAM's window at 0xd000, which shows bank ${bank} on this frame: GBDK places a variable there in bank 1, the bank selected at start, so it is not read. It is read on a frame where the game has bank 1 selected (SVBK, 0xff70, at 0 or 1).`,
  );
}

/** A C variable of the selected game, `length` bytes read by name from the build the emulator runs, and its value
 * when it is 1 or 2 bytes. */
export async function readCSymbol(emulator, project, symbol, requestedLength, bank, runtime) {
  const { location, length } = await symbolRead(project, emulator.romDigest, symbol, requestedLength, runtime);
  const cartridge = location.region === "sram";
  const switched = location.region === "wram" && location.offset + length > WORK_RAM_BANK_OFFSET;
  if (bank !== undefined && (bank !== 0 || location.region !== "wram" || switched))
    throw refused("INVALID_INPUT", "Only fixed work RAM can be read with bank 0. Omit bank to read by symbol.");
  const { cartridgeRam, workRamBank, ...read } = await emulator.inspect({
    view: "memory",
    region: location.region,
    offset: location.offset,
    length,
    ...(cartridge ? { cartridgeRam: true } : {}),
    ...(switched ? { workRamBank: true } : {}),
  });
  if (cartridge) checkCartridgeRam(symbol, cartridgeRam);
  if (switched) checkWorkRamBank(symbol, location.address, workRamBank);
  return { ...read, symbol, ...(length <= 2 ? { value: Buffer.from(read.hex, "hex").readUIntLE(0, length) } : {}) };
}
