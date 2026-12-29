import path from "node:path";
import { z } from "zod";
import { readRegularBytes } from "../build/build-paths.js";
import { EMULATOR_BUTTONS, MAX_V3_CHECKS } from "../emulator/emulator-limits.js";
import { nativeUnits } from "../build/c-units.js";
import { V3_COLOR_MODES } from "../build/c-game-settings.js";
import { utf16Prefix } from "../shared/values.js";

// Descriptive hints from the last conversion only. No script evaluation and
// no inferred assertions. The build separately checks hashes and plays goals.
const gameName = z.string().regex(/^[a-zA-Z]\w{0,96}$/);
const nameList = z.array(gameName).max(2048);
const artwork = z.object({ scenes: nameList, poses: nameList }).strict();
const outline = z.object({
  rooms: z.array(gameName.nullable()).max(255),
  loop: z.enum(["input", "immediate", "custom"]).optional(),
  restart: z.enum(["button", "manual"]).optional(),
  fields: nameList,
  groups: z.record(gameName, z.number().int().min(1).max(128)),
  rules: z.number().int().min(0).max(65535),
  checks: z.array(gameName).max(MAX_V3_CHECKS),
  poses: nameList,
  native: z.boolean(),
  detached: z.boolean(),
});
const maxIndexBytes = 2 * 1024 * 1024;
const resources = [
  "wram",
  "sram",
  "tiles",
  "sprite_tiles",
  "palettes",
  "sprite_palettes",
  "sprites",
  "scanline",
  "transfers",
  "audio_channels",
  "rom",
];
const usage = z
  .number()
  .int()
  .min(0)
  .max(1 << 24);
// Optional estimates can be absent on older conversions. Keep the summary
// structural, even if the local index contains untrusted notes or examples.
const budget = z.object({
  resource: z.enum(resources),
  used: usage,
  limit: usage,
  owner: z.union([z.literal("game fields"), z.string().regex(/^[a-z][a-z0-9_.]{0,39}$/)]),
  cost: usage,
});
const roomCost = z.object({ linePeak: usage, spritePeak: usage, line: usage.optional() });

function addCosts(answer, profile) {
  const pressure = z.array(budget).max(resources.length).safeParse(profile.pressure);
  if (pressure.success && pressure.data.length) answer.pressure = pressure.data.slice(0, 2);
  const scenes = z.record(gameName, roomCost).safeParse(profile.rooms);
  if (!scenes.success) return;
  const risk = (r) => Math.max(4 * r.linePeak, r.spritePeak);
  const busy = Object.entries(scenes.data)
    .filter(([, cost]) => risk(cost) >= 32)
    .sort(([, a], [, b]) => risk(b) - risk(a));
  if (busy.length) answer.busyRooms = Object.fromEntries(busy.slice(0, 2));
}

const composition = z.object({
  game: z.object({
    title: z.string().max(256).optional(),
    plugins: z.array(z.string().regex(/^[a-z][a-z0-9_.]{0,39}$/)).max(128),
    actors: nameList.optional(),
    tasks: z.array(gameName).max(16).optional(),
  }),
  profile: z.object({
    estimates: z.partialRecord(z.enum(resources), usage),
    target: z.enum(Object.keys(V3_COLOR_MODES)),
    sgb: z.boolean().optional(),
    mapBytes: usage,
    warnings: z.array(z.string()).optional(),
    levels: z.array(z.object({ room: gameName, code: gameName })).optional(),
  }),
});

const helperPaths = z
  .array(
    z
      .string()
      .max(200)
      .regex(/^assets\/art\/(?:[\w-]+\/)*[\w-]+\.[ch]$/),
  )
  .max(1024);
const button = z.enum(EMULATOR_BUTTONS);
const stateName = z.string().regex(/^[a-zA-Z][a-zA-Z0-9_]{0,38}$/);
const labels = z.record(stateName, z.number().int().min(0).max(32767));
const binding = z.object({
  phase: z.enum([
    "input",
    "update",
    "before_movement",
    "after_collision",
    "events",
    "animate",
    "camera",
    "audio",
    "render",
  ]),
  priority: z.array(button).min(1).max(8),
  consume: z.boolean().optional(),
  guarded: z.array(button).max(8).optional(),
  when: z
    .string()
    .regex(/^(?:conditional|[a-zA-Z]\w{0,38}=[a-zA-Z]\w{0,38})$/)
    .optional(),
});

// Keep the handoff small. A game can have hundreds of labels, and conditions
// and actions can contain arbitrary native code. Never put that code in hints.
function addLogic(answer, game) {
  const pause = button.safeParse(game.pause);
  if (pause.success) answer.pause = pause.data;
  const states = z.record(stateName, labels).safeParse(game.states);
  if (states.success) {
    const visible = [];
    let count = 0;
    for (const [field, values] of Object.entries(states.data)) {
      const entries = Object.entries(values);
      if (count < 16) visible.push([field, Object.fromEntries(entries.slice(0, 16 - count))]);
      count += entries.length;
    }
    if (visible.length) answer.states = Object.fromEntries(visible);
    if (count > 16) answer.statesOmitted = count - 16;
  }
  const controls = z.array(binding).max(2048).safeParse(game.controls);
  if (controls.success && controls.data.length) {
    answer.controls = controls.data.slice(0, 8);
    if (controls.data.length > 8) answer.controlsOmitted = controls.data.length - 8;
  }
}

function addComposition(answer, data) {
  const parsed = composition.safeParse(data);
  if (!parsed.success) return;
  const { game, profile } = parsed.data;
  const editable = nativeUnits(data);
  if (editable?.length) {
    answer.editableUnits = editable.slice(0, 16);
    if (editable.length > 16) answer.editableUnitsOmitted = editable.length - 16;
  }
  if (game.title) answer.title = utf16Prefix(game.title, 80);
  answer.target = profile.target;
  if (profile.sgb) answer.sgb = true;
  if (profile.mapBytes) answer.mapBytes = profile.mapBytes;
  answer.estimates = profile.estimates;
  answer.estimateScope = "declared";
  addCosts(answer, data.profile);
  addLogic(answer, data.game);
  const helpers = helperPaths.safeParse(data.game.helpers);
  if (helpers.success && helpers.data.length) {
    answer.helpers = helpers.data.slice(0, 8);
    if (helpers.data.length > 8) answer.helpersOmitted = helpers.data.length - 8;
  }
  if (profile.warnings?.length) answer.warningCount = profile.warnings.length;
  if (profile.levels?.length) answer.levels = profile.levels.slice(0, 4);
  for (const key of ["plugins", "actors", "tasks"]) {
    if (!game[key]?.length) continue;
    answer[key] = game[key].slice(0, 16);
    if (game[key].length > 16) answer[key + "Omitted"] = game[key].length - 16;
  }
}

export async function lastConversion(root, sources, runtimeVersion) {
  const index = sources.find(({ name }) => name === "src/baked/index.json");
  if (!index || index.size > maxIndexBytes) return;
  try {
    const bytes = await readRegularBytes(path.join(root, index.relative), maxIndexBytes, index.name, {
      singleLink: true,
    });
    const data = JSON.parse(bytes.toString("utf8"));
    const game = outline.or(artwork).parse(data.game);
    const answer = { source: "assets/art/make.py" };
    if (game.rooms) {
      Object.assign(answer, {
        rules: game.rules,
        checks: game.checks,
        rooms: game.rooms.length,
      });
      if (game.loop) answer.loop = game.loop;
      if (game.restart) answer.restart = game.restart;
      for (const key of ["native", "detached"]) if (game[key]) answer[key] = true;
    }
    for (const [key, names] of [
      ["fields", game.fields ?? []],
      ["groups", Object.keys(game.groups ?? {})],
      ["poses", game.poses],
      ["scenes", game.scenes ?? [...new Set(game.rooms.filter(Boolean))]],
    ]) {
      if (!names.length) continue;
      answer[key] = names.slice(0, 16);
      if (names.length > 16) answer[key + "Omitted"] = names.length - 16;
    }
    if (runtimeVersion === 3 && data.version === 3) addComposition(answer, data);
    return answer;
  } catch {
    return;
  }
}
