import { z } from "zod";
import { readFrame, readMap } from "../debug/frame-memory.js";
import { overlay } from "../debug/overlay.js";
import { terrainPlane } from "../debug/terrain-plane.js";
import { selector } from "./game-studies.js";

const byte = z.number().int().min(0).max(255);
const boxes = z.array(z.tuple([byte, byte, byte, byte])).max(8);
const actor = z
  .object({
    slot: byte.max(95),
    name: z
      .string()
      .regex(/^[a-zA-Z]\w{0,38}$/)
      .optional(),
    kind: byte.optional(),
    role: z
      .enum(["actor", "player", "enemy", "pickup", "door", "checkpoint", "platform", "crate", "trigger", "npc"])
      .optional(),
    boxes: boxes.optional(),
    frames: z
      .array(z.object({ clip: byte, frame: byte, boxes }).strict())
      .max(256)
      .optional(),
  })
  .strict();
export const viewSchema = z
  .object({
    stage: byte.nullable(),
    actors: z.array(actor).max(8),
    combat: z.boolean(),
    materials: z.array(z.tuple([byte, byte, z.number().int().min(0).max(65535)])).max(255),
    collision: z
      .object({
        width: z.number().int().min(1).max(4095),
        height: z.number().int().min(1).max(4095),
        first: z.number().int().min(0).max(5999),
        changes: byte.max(128),
        cells: z.string().min(1).max(2_100_000),
      })
      .strict()
      .optional(),
    tiles: z.array(z.tuple([byte.max(159), byte.max(143)])).max(12),
    read: z.array(selector).max(8),
    audio: z.enum(["none", "effects", "score"]),
  })
  .strict();

const counters = [
  "ticks",
  "updates",
  "late",
  "overflow",
  "peak",
  "dropped",
  "uploads",
  "upload_peak",
  "upload_rejected",
  "upload_wait",
];
const effect = ["sound_mask", "sound_drops", "sound_cuts", "last_sound"];
const music = ["music_mask", "music_pending", "music_id", "music_frame", "beats", "beat_overruns"];
const state = [
  "enabled",
  "kind",
  "role",
  "ai",
  "x",
  "y",
  "w",
  "h",
  "health",
  "hidden",
  "awake",
  "state",
  "target_x",
  "target_y",
  "alert",
  "clip",
  "frame",
  "hits",
];
const combat = ["active", "windup", "cooldown", "condition"];
const nameOf = (slot, field) => "actors[" + slot + "]." + field;

function inspectActor(data, fields, read, sameRoom) {
  const slot = data.slot;
  if (slot >= read("actor_count")) return { slot, unplaced: true };
  const values = Object.fromEntries(fields.map((name) => [name, read(nameOf(slot, name))]));
  if (!values.enabled) return { slot, enabled: 0, ...(sameRoom && data.name && { name: data.name }) };
  const known = sameRoom && data.kind === values.kind;
  const frame = known && data.frames?.find((f) => f.clip === values.clip && f.frame === values.frame);
  const custom = frame ? frame.boxes : known && data.boxes?.length ? data.boxes : undefined;
  const { kind, enabled, x, y, w, h, health, state, ai, target_x, target_y, role, ...flags } = values;
  return {
    slot,
    ...(known ? { name: data.name, role: data.role } : { kind, role }),
    enabled,
    x,
    y,
    w,
    h,
    health,
    state,
    ...(ai && { ai, target: [target_x, target_y] }),
    ...(custom && { boxes: custom }),
    ...Object.fromEntries(Object.entries(flags).filter(([, n]) => n !== 0)),
  };
}

export async function debugView(service, symbols, images, sample, spec) {
  const fields = spec.combat ? [...state, ...combat] : state;
  const audio = spec.audio === "none" ? [] : spec.audio === "score" ? [...effect, ...music] : effect;
  const names = [...counters, "hr_display_x", "hr_display_y", ...audio, ...spec.read];
  if (spec.stage !== null) names.push("world_width", "world_height", "stage");
  if (spec.actors.length) names.push("actor_count");
  for (const { slot } of spec.actors) for (const key of fields) names.push(nameOf(slot, key));
  const read = await readFrame(service, symbols, names, sample.frame);
  const extract = (keys) => Object.fromEntries(keys.map((key) => [key, read(key)]));
  const sameRoom = spec.stage === null || spec.stage === read("stage");
  const oam = await service.inspect(
    { view: "oam", visibleOnly: true, limit: 1, includeScanlineSummary: true },
    { keepSession: true },
  );
  if (oam.frame !== sample.frame) throw new Error("Frame changed during OAM view");
  const report = {
    frame: sample.frame,
    camera: {
      x: read("hr_display_x"),
      y: read("hr_display_y"),
      ...(spec.stage !== null && { stage: read("stage"), width: read("world_width"), height: read("world_height") }),
    },
    performance: { ...extract(counters), visible: oam.visibleObjects, linePeak: oam.scanlineSummary.peakObjects },
    ...(!sameRoom && { expectedStage: spec.stage }),
    ...(spec.actors.length && { actors: spec.actors.map((a) => inspectActor(a, fields, read, sameRoom)) }),
    ...(audio.length && { audio: extract(audio) }),
    ...(spec.read.length && { variables: extract(spec.read) }),
  };
  const map = spec.materials.length || spec.tiles.length ? await readMap(service, sample.frame) : undefined;
  if (map && spec.collision && sameRoom) {
    map.terrain = await terrainPlane(service, symbols, sample.frame, report.camera, spec);
  }
  if (images) {
    images.push(overlay(sample, report, spec, map));
    report.image = images.length;
  }
  return report;
}
