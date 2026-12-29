import { inspectRom, readRomBytes } from "./rom-header.js";
import { sha256Hex } from "../shared/bytes.js";

// GBDK's -msm83:ap cartridge marker, offset 0104 through 0133 inclusive.
const POCKET_MARKER = "53e10b50d2cd49866f400195387605c3b611966d87020398f735ac725d3f979f";

const hex = (value) => `0x${value.toString(16).toUpperCase().padStart(2, "0")}`;

function globalChecksum(bytes) {
  let sum = 0;
  for (let index = 0; index < bytes.length; index += 1) {
    if (index !== 0x14e && index !== 0x14f) sum = (sum + bytes[index]) & 0xffff;
  }
  return sum;
}

/** The checks a ROM fails as a cartridge with the expected header bytes, each in a sentence; none for a good one. */
export async function cartridgeProblems(romPath, expected) {
  let rom;
  let bytes;
  try {
    rom = await inspectRom(romPath);
    bytes = await readRomBytes(rom.path);
  } catch (error) {
    return { problems: [`It could not be read as a ROM: ${error instanceof Error ? error.message : String(error)}`] };
  }
  const problems = [];
  if (expected.pocket) {
    if (sha256Hex(bytes.subarray(0x104, 0x134)) !== POCKET_MARKER)
      problems.push("The Pocket cartridge marker is wrong.");
  } else if (!rom.nintendoLogoValid) problems.push("The Nintendo logo in its header is wrong.");
  if (!rom.headerChecksumValid) problems.push("Its header checksum does not match its header.");
  if (expected.sgb && (bytes[0x146] !== 3 || bytes[0x14b] !== 0x33))
    problems.push("Its header does not enable Super Game Boy commands.");
  if (globalChecksum(bytes) !== bytes.readUInt16BE(0x14e))
    problems.push("Its global checksum does not match its bytes.");
  if (rom.sizeBytes !== rom.declaredRomSizeBytes) {
    problems.push(
      `It is ${rom.sizeBytes} bytes, but its header declares ${rom.declaredRomSizeBytes ?? "an unknown size"}.`,
    );
  }
  if (rom.cartridgeType !== expected.cartridgeType) {
    problems.push(`Its cartridge type is ${hex(rom.cartridgeType)}, not ${hex(expected.cartridgeType)}.`);
  }
  if (rom.ramSizeCode !== expected.ramSizeCode) {
    problems.push(`Its RAM size code is ${hex(rom.ramSizeCode)}, not ${hex(expected.ramSizeCode)}.`);
  }
  if (rom.colorFlag !== expected.colorFlag) {
    problems.push(`Its color flag is ${hex(rom.colorFlag)}, not ${hex(expected.colorFlag)}.`);
  }
  return { rom, problems };
}
