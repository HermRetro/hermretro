import { z } from "zod";
import { cChecks } from "../debug/c-checks.js";
import { frameHooks } from "../debug/c-symbols.js";
import { EmulatorError } from "../emulator/emulator-errors.js";
import { emulatorButton } from "./emulator-schemas.js";
import { identifier } from "./schemas.js";

export const tryInput = z
  .object({
    button: emulatorButton,
    variable: identifier,
    hold: z.number().int().min(1).max(8).optional(),
    within: z.number().int().min(1).max(60).optional(),
    expected: z.number().int().min(-32768).max(65535).optional(),
  })
  .strict()
  .optional()
  .describe(
    "C only. Test a button against neutral on a booted copy. Fixed WRAM global, e.g. x:i16. Default hold 2, within 30.",
  );

export async function runGame(emulator, selectedProject, { romPath, debugMode, tryInput: trial, ...options }, signal) {
  if (!trial) return emulator.run(romPath, options, debugMode, signal);
  const { button, variable, hold = 2, within = 30, expected } = trial;
  if (within < hold) throw new EmulatorError("within must cover the entire hold.");
  // Validate before replacing any live recording. Check the digest again after boot.
  const project = await selectedProject();
  emulator.authorizedRoot();
  const digest = emulator.service.romSha256(romPath);
  const checks = await cChecks(project, digest);
  const { address, length, signed } = checks.variable(variable, expected);
  const running = await emulator.run(romPath, options, debugMode, signal);
  const inputCheck = { button, variable, hold, within };
  try {
    if (running.romSha256 !== digest) throw new EmulatorError("ROM changed during boot.");
    const result = await emulator.service.inputTest({
      button,
      probe: { address, length, signed },
      expected: expected ?? null,
      offsets: 1,
      hold,
      within,
    });
    Object.assign(inputCheck, result);
  } catch (error) {
    // Boot already succeeded. A refused trial (e.g. held buttons on reuse) must not invite a second boot.
    inputCheck.error = error.message;
  }
  return { ...running, inputCheck };
}

export async function joypadAddress(emulator, selectedProject) {
  const digest = emulator.service.romDigest;
  if (!digest) return;
  try {
    const project = await selectedProject();
    if (project.format === "c") return (await frameHooks(project, digest)).joypad;
  } catch {
    // Playing a ROM never requires symbols.
  }
}

export function strongerGap(a, b) {
  if (!a || !b) return a ?? b;
  if (a.longestGap !== b.longestGap) return a.longestGap > b.longestGap ? a : b;
  return a.skipped * b.frames >= b.skipped * a.frames ? a : b;
}
