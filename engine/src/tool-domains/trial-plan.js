import { z } from "zod";
import { compileStepWatch } from "../debug/step-watch.js";
import { stepInputs } from "../emulator/emulator-validation.js";
import { parseInput } from "./input-sequence.js";
import { identifier, variableRecord } from "./schemas.js";
import { combinations, moveSettings } from "./trial-settings.js";
import { screenLayout } from "./screen-layout.js";

const label = z.string().regex(/^[a-zA-Z][a-zA-Z0-9_]{0,31}$/);
const variable = z
  .string()
  .max(80)
  .regex(/^[a-zA-Z_]\w*(?::[iu](?:8|16))?$/);
const number = z.number().int().min(-32768).max(65535);
const sequence = z.string().min(1).max(1500);
const condition = z
  .object({
    variable: identifier,
    equals: number.optional(),
    notEquals: number.optional(),
    above: number.optional(),
    below: number.optional(),
    changes: z.literal(true).optional(),
  })
  .strict()
  .refine((item) => Object.keys(item).length === 2, "Use one variable comparison.");

export const trialsSchema = z
  .object({
    inputs: z
      .union([sequence, z.array(sequence).min(1).max(32)])
      .optional()
      .describe('One sequence or alternatives. Example "right:$run right+a:$hold right:30".'),
    setup: sequence.optional().describe("Common prefix before temporary values and sampling."),
    vary: z
      .record(label, z.union([z.array(number).min(1).max(32), z.string().max(20)]))
      .optional()
      .describe(
        'Up to two $parameters. Arrays or inclusive ranges, e.g. {"run":"4..12:2"} gives 4,6,8,10,12. Zero skips an action.',
      ),
    saveAs: label.optional().describe("Name these settings for this project session."),
    reuse: label
      .optional()
      .describe(
        "Reuse only setup, inputs, vary and read by name. Supplied fields replace saved ones. Clear vary with {}.",
      ),
    tactics: label.optional().describe("Reuse saved moves, vary, read and search preferences with a new explore goal."),
    route: label.optional().describe("Reuse saved setup and inputs. Supply checks and variations again."),
    boot: z
      .enum(["live", "fresh", "retained", "corrupt"])
      .optional()
      .describe("Live copy by default. Other modes power on with empty, copied or damaged cartridge RAM."),
    bootFrames: z.number().int().min(0).max(3600).optional().describe("Cold boot frames before setup, default 120."),
    corruptByte: z.number().int().min(0).max(131071).optional().describe("Invert this save byte instead of all bytes."),
    start: variableRecord(variable, z.union([number, z.string().regex(/^\$[a-zA-Z]\w{0,31}$/)]))
      .optional()
      .describe("Temporary fixed WRAM globals on copies only."),
    release: variableRecord(variable, number)
      .optional()
      .describe("Verify normal start after fresh boot and setup, before inputs. Excludes start."),
    read: z
      .array(variable)
      .min(1)
      .max(8)
      .optional()
      .describe("WRAM globals in banks 0 or 1, e.g. hp, x:i16, score:u16."),
    explore: z
      .object({
        targets: z
          .array(variableRecord(variable, z.union([number, z.array(number).length(2)])))
          .min(1)
          .max(8)
          .optional()
          .describe(
            'Visit in order, matching all fields together. Exact or inclusive, e.g. [{"x:i16":[44,50],"y":80},{"room":2}].',
          ),
        hit: variable.optional().describe("Goal: drop below the starting value, e.g. boss_hp. Replaces until."),
        protect: variable.optional().describe("Reject even a one-frame drop below the starting value, e.g. hp."),
        track: z
          .array(z.array(variable).length(2))
          .min(1)
          .max(2)
          .optional()
          .describe('Prefer closing moving gaps, e.g. [["x","foe_x"],["y","foe_y"]].'),
        savePath: label.optional().describe("Save found inputs alone for later trials via route."),
        progress: variable.optional().describe("Prefer larger values after target count and distance."),
        ready: variable
          .optional()
          .describe(
            "Extend the last held input up to 48 frames for a nonzero global, e.g. grounded. Goal may stop earlier.",
          ),
        lower: z.boolean().optional().describe("Prefer smaller progress values."),
        avoid: condition.optional().describe("Reject paths hitting this condition, even briefly."),
        depth: z.number().int().min(1).max(32).optional().describe("Maximum moves, default 16."),
      })
      .strict()
      .optional()
      .describe("Chain moves on a copy to targets, until or both. No setup or writes. Returns replayable inputs."),
    guard: variable.optional().describe("Flag first decrease, e.g. hp during idle after spawn."),
    until: condition.optional().describe("Stop on a newly true comparison."),
    expect: variableRecord(variable, number).optional().describe("Final values."),
    compare: variable.optional().describe("Compare neighboring settings for outcome changes and reversals."),
    hud: screenLayout.optional().describe("Native boxes. In text, {score:u16} expands to the widest sampled value."),
    detail: z.enum(["compact", "full"]).optional(),
  })
  .strict();

// A live step may only search from the current frame with controller input.
export const findSchema = trialsSchema
  .pick({
    inputs: true,
    vary: true,
    read: true,
    until: true,
    saveAs: true,
    reuse: true,
    tactics: true,
    expect: true,
  })
  .extend({
    explore: trialsSchema.shape.explore.unwrap(),
  });

export function sequencePlan(text, param, field) {
  const parts = text
    .trim()
    .split(/\s+/u)
    .map((part, index) => {
      const match = /^(-|[a-z]+(?:\+[a-z]+)*):\$(\w+)$/u.exec(part);
      if (!match) return parseInput(part, field + " token " + (index + 1));
      const frames = param(match[2]);
      if (frames < 0 || frames > 3600) throw new Error("Use 0..3600 frames for $" + match[2]);
      return frames === 0 ? null : parseInput(match[1] + ":" + frames);
    })
    .filter(Boolean);
  return parts.length ? stepInputs({ inputs: parts }).inputs : [];
}

function targetPlan(targets, ordered, checks) {
  return targets.map((target) => {
    const entries = Object.entries(target);
    if (!entries.length) throw new Error("Name at least one global in each explore target.");
    return entries.map(([name, value]) => {
      const [low, high] = Array.isArray(value) ? value : [value, value];
      if (low > high) throw new Error("Use [min,max] for target " + name + ".");
      checks.variable(name, low);
      checks.variable(name, high);
      return [ordered.indexOf(name), low, high];
    });
  });
}

export function planTrials(input, checks) {
  const {
    boot = "live",
    bootFrames = boot === "live" ? 0 : 120,
    corruptByte = null,
    vary = {},
    start = {},
    release,
    expect,
    until,
    explore,
    guard,
    compare,
  } = input;
  if (explore) {
    if (!until && !explore.targets && !explore.hit) throw new Error("Give explore targets, hit or an until goal.");
    if (explore.hit && until) throw new Error("Choose hit or until.");
    if (explore.hit && explore.hit === explore.protect) throw new Error("Use distinct hit and protect globals.");
    if (explore.track?.some(([a, b]) => a === b)) throw new Error("Track pairs of distinct globals.");
    if (explore.savePath && explore.savePath === input.saveAs)
      throw new Error("Choose different names for the moves (saveAs) and the result (explore.savePath).");
    if (explore.lower && !explore.progress) throw new Error("Name a progress global for lower.");
    if (boot !== "live" || input.setup || input.start || release || guard || compare || expect || input.hud)
      throw new Error("Explore from the paused game with inputs, vary, read and until. Use explore.avoid for hazards.");
  }
  if (boot === "live" && input.bootFrames !== undefined) throw new Error("Choose a cold boot for bootFrames.");
  if (corruptByte !== null && boot !== "corrupt") throw new Error("corruptByte needs boot:corrupt.");
  if (release && (boot !== "fresh" || input.start))
    throw new Error("Verify release with boot:fresh and no temporary start.");
  for (const fields of [input.start, release, expect]) {
    if (!fields) continue;
    if (!Object.keys(fields).length) throw new Error("Name at least one variable per check or override.");
    for (const [key, value] of Object.entries(fields))
      checks.variable(key, typeof value === "number" ? value : undefined);
  }
  const hudNames = (input.hud ?? []).flatMap((box) =>
    Array.from((box.text ?? "").matchAll(/\{([^{}]+)\}/g), (m) => m[1]),
  );
  const names = [
    ...new Set(
      [
        ...(input.read ?? []),
        guard,
        compare,
        until?.variable,
        explore?.hit,
        explore?.protect,
        ...(explore?.track ?? []).flat(),
        explore?.progress,
        explore?.ready,
        explore?.avoid?.variable,
        ...(explore?.targets ?? []).flatMap(Object.keys),
        ...Object.keys(expect ?? {}),
        ...Object.keys(release ?? {}),
        ...Object.keys(start),
        ...hudNames,
      ].filter(Boolean),
    ),
  ];
  if (names.length > 12) throw new Error("Use up to 12 globals in all.");
  const probes = names.map((name) => checks.variable(name));
  if (new Set(probes.map((p) => p.address)).size !== names.length)
    throw new Error("Use one name and type per address.");
  const watch = names.length
    ? compileStepWatch({ watch: { variableNames: names }, until: [until, explore?.avoid].filter(Boolean) }, checks).plan
    : null;
  // compileStepWatch places the stop probe first. Normalize every index to that order.
  const ordered = watch ? watch.probes.map((p) => names[probes.findIndex((v) => v.address === p.address)]) : [];
  const axes = Object.keys(vary);
  const variants = [input.inputs].flat();
  const settings = explore ? null : combinations(vary, variants.length);
  if (explore && axes.length > 2) throw new Error("Vary up to two parameters.");
  const rows = [];
  const cases = [];
  const used = new Set();
  let frames = 0;
  for (const [variant, sequence] of variants.entries()) {
    const parameters = settings ?? moveSettings(sequence, vary);
    if (cases.length + parameters.length > 32) throw new Error("Explore with at most 32 moves after varying timings.");
    for (const values of parameters) {
      const param = (key) => {
        if (!Object.hasOwn(values, key))
          throw new Error("Missing $" + key + '. Add to vary, e.g. "' + key + '":[2,4], or use a fixed value.');
        used.add(key);
        return values[key];
      };
      const setup = input.setup ? sequencePlan(input.setup, param, "setup") : [];
      const inputs = sequencePlan(sequence, param, "inputs[" + variant + "]");
      if (!inputs.length) throw new Error("Each case needs at least one input frame.");
      const writes = ordered.map((name) => {
        if (!Object.hasOwn(start, name)) return null;
        const value = typeof start[name] === "string" ? param(start[name].slice(1)) : start[name];
        checks.variable(name, value);
        return value;
      });
      frames += bootFrames + [...setup, ...inputs].reduce((sum, item) => sum + item.frames, 0);
      cases.push({ setup, inputs, start: writes });
      rows.push([...(variants.length > 1 ? [variant] : []), ...axes.map((key) => values[key])]);
    }
  }
  if (frames > 12000)
    throw new Error(
      frames + " frames across " + cases.length + " cases including boot and setup. Split or shorten to 12000.",
    );
  const unused = axes.filter((key) => !used.has(key));
  if (unused.length)
    throw new Error("Remove unused vary keys or use them in inputs, setup or start: " + unused.join(", "));
  return {
    names: ordered,
    axes: [...(variants.length > 1 ? ["input"] : []), ...axes],
    rows,
    request: {
      boot,
      bootFrames,
      corruptByte,
      cases,
      watch,
      guard: guard ? ordered.indexOf(guard) : null,
      ...(explore && {
        explore: {
          progress: explore.progress ? ordered.indexOf(explore.progress) : null,
          ready: explore.ready ? ordered.indexOf(explore.ready) : null,
          lower: explore.lower ?? false,
          depth: explore.depth ?? 16,
          ...(explore.targets && { targets: targetPlan(explore.targets, ordered, checks) }),
          ...((explore.targets || explore.hit) && { hasUntil: !!until }),
          ...(explore.hit && { hit: ordered.indexOf(explore.hit) }),
          ...(explore.protect && { protect: ordered.indexOf(explore.protect) }),
          ...(explore.track && { track: explore.track.map((pair) => pair.map((name) => ordered.indexOf(name))) }),
        },
      }),
    },
  };
}
