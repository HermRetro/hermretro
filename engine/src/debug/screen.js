import { PNG } from "pngjs";

// The first symbol is a dot for the most frequent color in the selected rectangle.
const MARKS = ".123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0+";
const hex = (color) => color.toString(16).padStart(6, "0");

/** A text-only ROM observation. Never reads a file or advances a controller input. */
export async function inspectScreen(emulator, input, runtime) {
  if (runtime !== 3 || input.view !== "screen" || Object.keys(input).some((k) => k !== "view" && k !== "rect")) {
    throw new Error("Use the V3 screen view alone or with rect [x,y,width,height].");
  }
  const [x, y, width, height] = input.rect ?? [0, 0, 160, 144];
  if (input.rect && (width < 1 || height < 1 || width > 32 || height > 32 || x + width > 160 || y + height > 144)) {
    throw new Error("Choose a 1–32 pixel width and height entirely inside 160×144.");
  }
  const { samples } = await emulator.observe();
  const sample = samples.at(-1);
  const image = PNG.sync.read(Buffer.from(sample.pngBase64, "base64"));
  const pixel = (u, v) => image.data.readUIntBE(4 * ((y + v) * image.width + x + u), 3);
  const counts = new Map();
  for (let v = 0; v < height; v++) {
    for (let u = 0; u < width; u++) {
      const rgb = pixel(u, v);
      counts.set(rgb, (counts.get(rgb) ?? 0) + 1);
    }
  }
  const colors = [...counts.keys()].sort((a, b) => counts.get(b) - counts.get(a));
  const base = { view: "screen", frame: sample.frame, colors: counts.size };
  if (input.rect) {
    // Mid-screen palette swaps can exceed the number of colors in one hardware palette set.
    const indexed = colors.length <= MARKS.length;
    const codes = new Map(colors.map((rgb, i) => [rgb, indexed ? MARKS[i] : hex(rgb)]));
    const rows = Array.from({ length: height }, (_, v) =>
      Array.from({ length: width }, (_, u) => codes.get(pixel(u, v))).join(""),
    );
    const key = indexed ? Object.fromEntries(colors.map((rgb, i) => [MARKS[i], hex(rgb)])) : "RRGGBB per pixel";
    return { ...base, rect: input.rect, key, rows };
  }
  const topRGB = Object.fromEntries(colors.slice(0, 8).map((rgb) => [hex(rgb), counts.get(rgb)]));
  const density = Array.from({ length: 18 }, (_, row) => {
    let cells = "";
    for (let col = 0; col < 20; col++) {
      let ink = 0;
      for (let v = 0; v < 8; v++)
        for (let u = 0; u < 8; u++) {
          if (pixel(8 * col + u, 8 * row + v) !== colors[0]) ink++;
        }
      cells += ink ? Math.ceil((9 * ink) / 64) : ".";
    }
    return cells;
  });
  return {
    ...base,
    topRGB,
    density,
    key:
      "Per 8×8 cell, . = all " +
      hex(colors[0]) +
      ", 1–9 = increasing coverage by other colors. Use rect for exact pixels.",
  };
}
