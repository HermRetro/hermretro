import { z } from "zod";
import { MAX_V3_CHECK_STEPS } from "../emulator/emulator-limits.js";

export const screenSteps = z
  .array(
    z
      .number()
      .int()
      .min(0)
      .max(MAX_V3_CHECK_STEPS - 1),
  )
  .max(2);

export function checkScreens(name, steps, screens) {
  if (screens.some((i) => i >= steps.length) || new Set(screens).size !== screens.length)
    throw new Error(`${name}: choose up to two distinct step indices, starting at 0.`);
}

export function picture(images, sample) {
  images.push({ type: "image", mimeType: "image/png", data: sample.pngBase64 });
  return { image: images.length, frame: sample.frame };
}

// A single-frame assertion has no control image. Some tick checks
// compare fields only and don't request any images from the emulator.
export function failedComparison(images, index, actual, reference) {
  const screens = [];
  function add(sample, label) {
    if (!sample?.pngBase64) return;
    if (sample.ticks !== undefined) label.ticks = sample.ticks;
    screens.push({ ...label, ...picture(images, sample) });
  }
  add(reference, { control: true });
  add(actual, { step: index });
  return screens.length ? screens : undefined;
}
