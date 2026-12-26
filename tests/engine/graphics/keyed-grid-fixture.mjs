import { pngOf } from "../c-game-fixture.mjs";

export const chartOptions = {
  cells: 16,
  crop: "4,6,336,336",
  grid: "8,8,20,20",
  palette: "ink=#22303a,empty=#ff00ff,green=#86c06c,cream=#e0f8cf",
  transparent: "empty",
  spritePalette: ["#071821", "#86c06c", "#e0f8cf"],
};

/** Two pixels right and one up from the nominal grid. A split and an edge blemish can be
 * added without changing the majority color the center sampler sees. */
export function chart({ missing = false, split = false, blemish = false } = {}) {
  const ink = [34, 48, 58, 255];
  const key = [255, 0, 255, 255];
  const green = [134, 192, 108, 255];
  const cream = [224, 248, 207, 255];
  return pngOf(344, 348, (x, y) => {
    const u = x - 14,
      v = y - 13;
    if (u < -1 || u > 321 || v < -1 || v > 321) return [255, 255, 255, 255];
    const line = (p) => Math.abs(p - 20 * Math.round(p / 20)) <= 1;
    if ((line(u) && !(missing && Math.abs(u - 60) <= 1)) || line(v)) return [0, 0, 0, 255];
    const col = Math.floor(u / 20),
      row = Math.floor(v / 20);
    if (col === 6 && row === 5 && split && u % 20 <= 7) return green;
    if (col === 9 && row === 8 && blemish && u % 20 <= 5 && v % 20 <= 5) return cream;
    if (col < 5 || col > 10 || row < 5 || row > 10) return key;
    return [ink, green, cream][col % 3];
  });
}
