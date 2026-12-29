// Work on a private, decoded copy of a verified emulator frame. Coordinates
// stay at the machine's native 160×144 resolution.
import { PNG } from "pngjs";

const COLORS = {
  player: 0x4bfff7ff,
  enemy: 0xff3e78ff,
  object: 0xffdc3cff,
  body: 0x9999ffff,
  solid: 0x709ef7ff,
  danger: 0xff633aff,
  trigger: 0x70f487ff,
};

function outline(image, x, y, w, h, color) {
  function dot(a, b) {
    if (a >= 0 && a < 160 && b >= 0 && b < 144) image.data.writeUInt32BE(color, 4 * (160 * b + a));
  }
  for (let i = x; i < x + w; i++) {
    dot(i, y);
    dot(i, y + h - 1);
  }
  for (let j = y; j < y + h; j++) {
    dot(x, j);
    dot(x + w - 1, j);
  }
}

function lookup(records) {
  const entries = new Map();
  for (const [tile, attributes, mask] of records) {
    const id = tile * 256 + attributes;
    if (!entries.has(id)) entries.set(id, mask);
    else if (entries.get(id) !== mask) entries.set(id, null);
  }
  return entries;
}

function mapView(image, map, camera, spec) {
  const types = lookup(spec.materials);
  function cell(x, y) {
    const i = (((camera.y + y) >> 3) & 31) * 32 + (((camera.x + x) >> 3) & 31);
    const tile = map.tiles[i],
      flags = map.attributes[i];
    const material = spec.collision
      ? map.terrain?.((camera.x + x) >> 3, (camera.y + y) >> 3)
      : types.get(tile * 256 + flags);
    return { tile, palette: flags & 7, flags, material };
  }
  let ambiguous = 0;
  if (types.size) {
    for (let y = -(camera.y & 7); y < 144; y += 8) {
      for (let x = -(camera.x & 7); x < 160; x += 8) {
        if (
          camera.width !== undefined &&
          (camera.x + x < 0 || camera.y + y < 0 || camera.x + x >= camera.width || camera.y + y >= camera.height)
        )
          continue;
        const { material } = cell(x, y);
        if (material === null) ambiguous++;
        if (!material) continue;
        if (material & 4) outline(image, x, y, 8, 8, COLORS.danger);
        else if (material & 32768) outline(image, x, y, 8, 8, COLORS.trigger);
        else if (material & 3) outline(image, x, y, 8, material & 1 ? 8 : 1, COLORS.solid);
      }
    }
  }
  return {
    ...(ambiguous && { ambiguous }),
    ...(spec.tiles.length && { tiles: spec.tiles.map(([x, y]) => ({ x, y, ...cell(x, y) })) }),
  };
}

export function overlay(sample, view, spec, map) {
  const image = PNG.sync.read(Buffer.from(sample.pngBase64, "base64"));
  if (image.width !== 160 || image.height !== 144) throw new Error("Expected a native emulator frame");
  if (map) Object.assign(view, mapView(image, map, view.camera, spec));
  for (const actor of view.actors ?? []) {
    if (!actor.enabled) continue;
    const x = actor.x - view.camera.x,
      y = actor.y - view.camera.y;
    const color = actor.role === "player" ? COLORS.player : actor.role === "enemy" ? COLORS.enemy : COLORS.object;
    outline(image, x, y, actor.w, actor.h, actor.boxes ? COLORS.body : color);
    for (const [dx, dy, w, h] of actor.boxes ?? []) outline(image, x + dx, y + dy, w, h, color);
  }
  return { type: "image", mimeType: "image/png", data: PNG.sync.write(image).toString("base64") };
}
