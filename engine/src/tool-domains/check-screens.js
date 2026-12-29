import { z } from "zod";

export const screenSteps = z.array(z.number().int().min(0).max(7)).max(2);

export function checkScreens(name, steps, screens) {
  if (screens.some((i) => i >= steps.length) || new Set(screens).size !== screens.length)
    throw new Error(`${name}: choose up to two distinct step indices, starting at 0.`);
}

export function picture(images, sample) {
  images.push({ type: "image", mimeType: "image/png", data: sample.pngBase64 });
  return { image: images.length, frame: sample.frame };
}
