import { z } from "zod";

// Check declared native pixel boxes, independent of magnification, fonts and rendering technique.
const position = z.number().int().min(-2048).max(2048);
const size = z.number().int().min(1).max(2048);
const box = z
  .object({
    x: position,
    y: position,
    text: z
      .string()
      .min(1)
      .max(128)
      .regex(/^[^\r\n]+$/)
      .optional(),
    width: size.optional(),
    height: size.optional(),
  })
  .strict()
  .refine(({ width, text }) => !!width !== !!text, "Supply width in pixels or one line of text, exclusively.");

export const screenLayout = z
  .array(box)
  .min(1)
  .max(12)
  .describe(
    "Check declared 160x144 pixel boxes for clipping and overlap. Use text for 8px glyphs or width in pixels. Height defaults to 8. No OCR.",
  );

export function checkLayout(layout) {
  const boxes = layout.map(({ x, y, width, height = 8, text }) => ({
    x,
    y,
    right: x + (width ?? Array.from(text).length * 8),
    bottom: y + height,
  }));
  const clipped = [];
  const overlaps = [];
  for (const [index, box] of boxes.entries()) {
    const { x, y, right, bottom } = box;
    if (x < 0 || y < 0 || right > 160 || bottom > 144) {
      clipped.push({
        index,
        ...(x < 0 && { left: -x }),
        ...(y < 0 && { top: -y }),
        ...(right > 160 && { right: right - 160 }),
        ...(bottom > 144 && { bottom: bottom - 144 }),
      });
    }
    for (let i = 0; i < index; i++) {
      const other = boxes[i];
      if (
        Math.max(x, other.x, 0) < Math.min(right, other.right, 160) &&
        Math.max(y, other.y, 0) < Math.min(bottom, other.bottom, 144)
      ) {
        overlaps.push([i, index]);
      }
    }
  }
  return { boxes: boxes.length, clipped, overlaps };
}
