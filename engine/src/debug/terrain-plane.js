import { inflateSync } from "node:zlib";
import { readFrame } from "./frame-memory.js";

const maxCells = 6000 * 16 * 16;
const change = (i, key) => "hr_progress.changes[" + i + "]." + key;

// Decode only a requested room. The base plane is emitted alongside the checks,
// never into the ROM. The compiler's type records locate each live mutation.
export async function terrainPlane(service, symbols, frame, camera, spec) {
  const { width, height, first, cells, changes } = spec.collision;
  const size = width * height;
  const columns = Math.ceil(width / 16);
  const regions = columns * Math.ceil(height / 16);
  if (first + regions > 6000 || size > maxCells || camera.width !== 8 * width || camera.height !== 8 * height)
    throw new Error("Debug terrain does not match this room. Convert the game again.");
  const data = inflateSync(Buffer.from(cells, "base64"), { maxOutputLength: size });
  if (data.length !== size || data.some((id) => id >= spec.materials.length))
    throw new Error("Invalid debug terrain. Convert the game again.");
  if (changes) {
    const count = (await readFrame(service, symbols, ["hr_progress.changed"], frame))("hr_progress.changed");
    if (count > changes) throw new Error("Live terrain edits exceed the configured change limit.");
    const fields = [];
    for (let i = 0; i < count; ++i) fields.push(change(i, "region"), change(i, "offset"), change(i, "tile"));
    const read = await readFrame(service, symbols, fields, frame);
    for (let i = 0; i < count; ++i) {
      const region = read(change(i, "region")) - first;
      if (region < 0 || region >= regions) continue;
      const at = read(change(i, "offset"));
      const x = (region % columns) * 16 + (at & 15);
      const y = Math.floor(region / columns) * 16 + (at >> 4);
      const id = read(change(i, "tile"));
      if (x >= width || y >= height || id >= spec.materials.length)
        throw new Error("Invalid terrain edit on the current frame.");
      data[y * width + x] = id;
    }
  }
  return (x, y) => {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    return spec.materials[data[y * width + x]][2];
  };
}
