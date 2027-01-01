import { z } from "zod";
import { runSceneTest } from "../build/scene-test.js";
import { modretro, offered } from "../shared/offered.js";
import { cChecks } from "../debug/c-checks.js";
import { frameHooks } from "../debug/c-symbols.js";
import { EmulatorError } from "../emulator/emulator-errors.js";
import { displayPng } from "../graphics/contact-sheet.js";
import { emulatorButton } from "./emulator-schemas.js";
import { identifier } from "./schemas.js";

export const tryInput = z
  .object({
    button: emulatorButton,
    variable: identifier,
    hold: z.number().int().min(1).max(8).optional(),
    within: z.number().int().min(1).max(240).optional(),
    expected: z.number().int().min(-32768).max(65535).optional(),
  })
  .strict()
  .optional()
  .describe(
    "C only. Test a button against neutral on a booted copy. WRAM global in bank 0 or 1, e.g. x:i16. Default hold 2, within 30.",
  );

export function inputProbe(checks, { button, variable, hold = 2, within = 30, expected }) {
  if (within < hold) throw new EmulatorError("within must cover the entire hold.");
  const { address, length, signed } = checks.variable(variable, expected);
  return { button, probe: { address, length, signed }, expected: expected ?? null, offsets: 1, hold, within };
}

export function checkProbeWindow(probe, runtime) {
  if (runtime !== 3 && probe?.within > 60) throw new EmulatorError("Use within up to 60 frames outside V3.");
}

export async function runGame(emulator, selectedProject, { romPath, debugMode, tryInput: trial, ...options }, signal) {
  if (!trial) return emulator.run(romPath, options, debugMode, signal);
  // Validate before replacing any live recording. Check the digest again after boot.
  const project = await selectedProject();
  emulator.authorizedRoot();
  const digest = emulator.service.romSha256(romPath);
  const checks = await cChecks(project, digest);
  const probe = inputProbe(checks, trial);
  const running = await emulator.run(romPath, options, debugMode, signal);
  const inputCheck = { button: trial.button, variable: trial.variable, hold: probe.hold, within: probe.within };
  try {
    if (running.romSha256 !== digest) throw new EmulatorError("ROM changed during boot.");
    const result = await emulator.service.inputTest(probe);
    Object.assign(inputCheck, result);
  } catch (error) {
    // Boot already succeeded. A refused trial (e.g. held buttons on reuse) must not invite a second boot.
    inputCheck.error = error.message;
  }
  return { ...running, inputCheck };
}

export function framePng({ pngBase64 }, colorCorrection, magnification) {
  return displayPng(Buffer.from(pngBase64, "base64"), { colorCorrection, magnification });
}

/** Read the optional boot image under the same session lock. An image failure
 * after a successful boot must never invite a second restart. */
export async function bootGame(context, { includeImages, scale, ...input }, extra) {
  const { emulator, selectedProject } = context;
  const images = [];
  const result = await context.safely(() => {
    checkProbeWindow(input.tryInput, extra._meta?.["hermretro/runtime"]);
    if (
      (includeImages !== undefined || scale !== undefined) &&
      (extra._meta?.["hermretro/runtime"] !== 3 || input.testStart)
    )
      throw new Error("Boot screenshots require a V3 ROM.");
    if (scale !== undefined && !includeImages)
      throw new Error(
        offered("emulator_run.includeImages")
          ? "Use scale with includeImages:true on a V3 ROM boot."
          : "Omit scale for this boot.",
      );
    if (input.testStart)
      return emulator.perform(
        (signal) => context.runProjectArtifact((project) => runSceneTest(project, emulator, input, signal)),
        extra.signal,
      );
    if (!input.romPath) throw new Error("Provide the exact romPath returned by the build.");
    const audio = input.recording && extra._meta?.["hermretro/audio"] === true;
    const options = modretro() && !audio ? { ...input, soundEmulated: false } : input;
    return emulator.perform(async (signal) => {
      const boot = await runGame(emulator, selectedProject, options, signal);
      if (!includeImages) return boot;
      try {
        const { samples } = await emulator.service.observe();
        const sample = samples.at(-1);
        const data = scale > 1 ? framePng(sample, "none", scale).toString("base64") : sample.pngBase64;
        images.push({ type: "image", data, mimeType: "image/png" });
        return {
          ...boot,
          imageDelivery: { status: "available", frame: sample.frame, ...(scale !== undefined && { scale }) },
        };
      } catch {
        return { ...boot, imageDelivery: { status: "unavailable", recovery: "Use emulator_observe." } };
      }
    }, extra.signal);
  });
  if (!result.isError) result.content.push(...images);
  return result;
}

export async function stepProbes(emulator, selectedProject, monitor) {
  const digest = emulator.service.romDigest;
  if (!digest) return;
  try {
    const project = await selectedProject();
    if (project.format === "c") {
      const { joypad, vsync } = await frameHooks(project, digest);
      return monitor ? { monitor: { joypad, vsync } } : joypad && { joypad };
    }
  } catch {
    // Playing a ROM never requires symbols.
    if (monitor) return { monitor: {} };
  }
}

export function strongerGap(a, b) {
  if (!a || !b) return a ?? b;
  if (a.longestGap !== b.longestGap) return a.longestGap > b.longestGap ? a : b;
  return a.skipped * b.frames >= b.skipped * a.frames ? a : b;
}

// A route can cross several crowded frames. Keep at most one native picture out of the text report.
export function spriteFrame(monitor, includeImages) {
  if (!monitor) return;
  let first;
  for (const sample of [monitor].flat()) {
    if (!first && sample.sprites?.firstRisk) first = sample;
    if (sample !== first) delete sample.riskPng;
  }
  if (!first) return;
  const data = first.riskPng;
  delete first.riskPng;
  if (includeImages && data) return { frame: first.sprites.firstRisk.frame, data };
}
