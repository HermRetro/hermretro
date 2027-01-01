// Generated V3 experiments contain controller recipes and names. Resolve every
// selector against this ROM and never expose temporary state edits in a build check.
import { z } from "zod";
import { EMULATOR_BUTTONS, MAX_V3_CHECK_STEPS, MAX_V3_STEP_FIELDS } from "../emulator/emulator-limits.js";
import { runSynchronized } from "./synchronized-steps.js";
import { proofFrames, proofSchema } from "./game-proofs.js";
import { variableRecord } from "./schemas.js";
import { screenSteps } from "./check-screens.js";
import { milestoneFrames, runMilestones } from "./game-milestones.js";
import { inputProbe } from "./play-feedback.js";
import { planTrials, sequencePlan } from "./trial-plan.js";

export const selector = z
  .string()
  .max(80)
  .regex(/^[a-zA-Z_]\w*(?:\[\d+\]|\.[a-zA-Z_]\w*)*(?::[iu](?:8|16))?$/);
const field = z.number().int().min(-32768).max(65535);
export const fixedFields = variableRecord(selector, field).refine((value) => {
  const count = Object.keys(value).length;
  return count > 0 && count <= MAX_V3_STEP_FIELDS;
});
const recipe = z.string().min(1).max(1500);
const setup = recipe.nullable();
const frameCount = z.number().int().min(1).max(3600);
const maximum = z.number().int().min(0).max(65535).optional();
const fields = variableRecord(selector, field).refine((value) => Object.keys(value).length <= 8);
const expect = fields.refine((value) => Object.keys(value).length > 0);
const role = z.enum([
  "x",
  "y",
  "cx",
  "cy",
  "ground",
  "health",
  "checkpoint",
  "alert",
  "attack",
  "event",
  "late",
  "overflow",
]);
const parameter = z.string().regex(/^[a-zA-Z]\w{0,31}$/);
const delays = z
  .array(z.number().int().min(0).max(3600))
  .min(1)
  .max(32)
  .refine((values) => values.every((n, i) => !i || n > values[i - 1]));

export const studySchema = z.discriminatedUnion("probe", [
  z
    .object({
      probe: z.literal("milestones"),
      inputs: recipe,
      setup,
      events: z.array(z.object({ first: frameCount, last: frameCount, expect }).strict()).max(8),
      presses: z.partialRecord(z.enum(EMULATOR_BUTTONS), z.number().int().min(0).max(3600)),
      screen: z.boolean(),
    })
    .strict(),
  z
    .object({
      probe: z.literal("sync"),
      screen: z.union([z.boolean(), screenSteps.min(1)]).optional(),
      steps: z
        .array(z.object({ inputs: recipe, expect: fixedFields, proof: proofSchema.optional() }).strict())
        .min(1)
        .max(MAX_V3_CHECK_STEPS),
    })
    .strict(),
  z
    .object({
      probe: z.literal("idle"),
      variable: selector,
      value: field,
      frames: frameCount,
      policy: z.enum(["forbid", "require", "allow"]),
      setup,
    })
    .strict(),
  z
    .object({
      probe: z.literal("timing"),
      inputs: recipe,
      vary: z.record(parameter, delays).refine((o) => Object.keys(o).length === 1),
      expect,
      minimum: z.number().int().min(1).max(32),
      setup,
    })
    .strict(),
  z
    .object({
      probe: z.literal("response"),
      button: z.enum(EMULATOR_BUTTONS),
      variable: selector,
      value: field.nullable(),
      offsets: z.number().int().min(1).max(64),
      within: z.number().int().min(1).max(60),
      hold: z.number().int().min(1).max(8),
    })
    .strict(),
  z
    .object({
      probe: z.literal("reboot"),
      inputs: recipe,
      after: recipe,
      expect,
      boot: frameCount,
      corrupt: z.number().int().min(0).max(131071).nullable(),
      unchanged: z.boolean().default(false),
    })
    .strict(),
  z
    .object({
      probe: z.literal("measure"),
      inputs: recipe,
      setup,
      signals: z.partialRecord(role, selector),
      expect: fields,
      landing: z.tuple([field, field]).optional(),
      maxLate: maximum,
      maxDamage: maximum,
      maxGap: maximum,
    })
    .strict(),
]);

function options(spec) {
  switch (spec.probe) {
    case "idle":
      return { setup: spec.setup, inputs: "-:" + spec.frames, until: { variable: spec.variable, equals: spec.value } };
    case "reboot":
      return {
        inputs: spec.after,
        boot: spec.corrupt === null ? "retained" : "corrupt",
        bootFrames: spec.boot,
        corruptByte: spec.corrupt,
        expect: spec.expect,
      };
    case "measure":
      return {
        inputs: spec.inputs,
        setup: spec.setup,
        read: Object.values(spec.signals),
        expect: Object.keys(spec.expect).length ? spec.expect : undefined,
      };
    case "timing":
      return { inputs: spec.inputs, setup: spec.setup, vary: spec.vary, expect: spec.expect };
  }
}

// Charge the exact expanded schedule, including neutral controls and tap offsets.
// No emulator work begins until the entire game's frame budget is known.
export function studyFrames(spec, frames, checkController) {
  if (spec.probe === "milestones") return milestoneFrames(spec, frames);
  if (spec.probe === "sync") {
    if (spec.steps.some((step) => step.proof?.audio))
      throw new Error("Compare audio on a video-frame route without sync=True.");
    return proofFrames("synchronized check", spec.steps, frames);
  }
  if (spec.probe === "response") {
    if (spec.hold > spec.within) throw new Error("within must cover hold");
    const n = spec.offsets;
    return (n + 1) * (spec.within + 1) + (n * (n - 1)) / 2 + n;
  }
  const { inputs, setup, vary, bootFrames = 0 } = options(spec);
  let total = spec.probe === "reboot" ? frames(spec.inputs) : 0;
  if (!vary) return total + frames(inputs) + (setup ? frames(setup) : 0) + bootFrames;
  const [[key, values]] = Object.entries(vary);
  if (spec.minimum > values.length) throw new Error("Minimum passes exceed the timing cases");
  let used = false;
  for (const value of values) {
    const param = (name) => {
      if (name !== key) throw new Error("Unknown timing parameter $" + name);
      used = true;
      return value;
    };
    for (const [field, text] of [
      ["setup", setup],
      ["inputs", inputs],
    ]) {
      if (!text) continue;
      const actions = sequencePlan(text, param, field);
      if (field === "inputs" && !actions.length) throw new Error("Keep at least one frame in each variation");
      checkController(actions);
      for (const input of actions) total += input.frames;
    }
  }
  if (!used) throw new Error("Use $" + key + " as a duration");
  if (total > 12000) throw new Error("Use up to 12000 frames for one timing sweep.");
  return total;
}

function mismatches(names, row, wanted) {
  return Object.entries(wanted).flatMap(([name, value]) => {
    const actual = row.after[names.indexOf(name)];
    return value === actual ? [] : [{ name, expected: value, actual }];
  });
}

function idle(spec, row) {
  const frame = row.before[0] === spec.value ? row.startFrame : row.stopped?.frame;
  const reached = frame !== undefined;
  const pass = spec.policy === "allow" || reached === (spec.policy === "require");
  return {
    status: pass ? "passed" : "failed",
    policy: spec.policy,
    frames: spec.frames,
    ...(reached && { reachedAt: frame }),
    ...(!pass && {
      problem: reached
        ? `${spec.variable} reached ${spec.value} without input. Check automatic triggers and spawn overlap.`
        : `${spec.variable} never reached ${spec.value} while idle.`,
    }),
  };
}

function timing(spec, plan, rows) {
  const key = plan.axes[0],
    passed = [];
  let longest = 0,
    run = 0,
    firstMiss;
  for (const [i, row] of rows.entries()) {
    const at = plan.rows[i][0];
    const failures = mismatches(plan.names, row, spec.expect);
    if (!failures.length) {
      passed.push(at);
      longest = Math.max(longest, ++run);
    } else {
      firstMiss ??= { at, ...failures[0] };
      run = 0;
    }
  }
  const pass = passed.length >= spec.minimum;
  return {
    status: pass ? "passed" : "failed",
    parameter: key,
    tested: rows.length,
    passed,
    longestRun: longest,
    firstMiss,
    ...(!pass && { problem: `Only ${passed.length} of ${rows.length} timings succeeded. Need ${spec.minimum}.` }),
  };
}

function measured(spec, plan, row) {
  const metrics = row.measure;
  const failures = mismatches(plan.names, row, spec.expect);
  const problems = [];
  if (failures.length) problems.push("Final state differs");
  if (metrics.firstOverflow !== undefined)
    problems.push("Runtime capacity exhausted at frame " + metrics.firstOverflow);
  if (spec.maxLate !== undefined && metrics.late > spec.maxLate) problems.push("Late frame budget exceeded");
  if (spec.maxDamage !== undefined && (metrics.damage?.count ?? 0) > spec.maxDamage) problems.push("Too many hits");
  if (spec.maxGap !== undefined && metrics.event.longestGap > spec.maxGap) problems.push("Event gap too long");
  if (spec.landing && (!metrics.tightestLanding || metrics.tightestLanding.margin < 0))
    problems.push(metrics.tightestLanding ? "Landed outside the target" : "No landing observed");
  return {
    status: problems.length ? "failed" : "passed",
    frame: row.frame,
    metrics,
    ...(problems.length && { problem: problems.join(". ") }),
    ...(failures.length && { failures }),
  };
}

export async function runStudy(spec, boot, checkController, images) {
  const { service, symbols } = await boot(spec.probe === "reboot" ? spec.inputs : undefined);
  if (spec.probe === "milestones") return runMilestones(spec, service, symbols, checkController, images);
  if (spec.probe === "sync") return runSynchronized(service, symbols, spec.steps, images, spec.screen);
  if (spec.probe === "response") {
    const { button, variable, hold, within, offsets, value } = spec;
    const options = inputProbe(symbols, { button, variable, hold, within, expected: value ?? undefined });
    const result = await service.inputTest({ ...options, offsets });
    return {
      source: spec.probe,
      status: result.passed ? "passed" : result.inconclusiveOffsets ? "inconclusive" : "failed",
      button,
      variable,
      ...result,
    };
  }
  const plan = planTrials(options(spec), symbols);
  if (spec.probe === "reboot" && spec.unchanged) plan.request.compareRam = true;
  for (const item of plan.request.cases) {
    checkController(item.setup);
    checkController(item.inputs);
  }
  if (spec.probe === "measure") {
    const signals = Object.fromEntries(
      Object.entries(spec.signals).map(([key, name]) => [key, plan.names.indexOf(name)]),
    );
    if (signals.overflow === undefined || signals.late === undefined) throw new Error("Measure late and overflow.");
    if (
      (spec.maxGap !== undefined && signals.event === undefined) ||
      (spec.maxDamage !== undefined && signals.health === undefined)
    )
      throw new Error("Specify event and health signals for the selected limits.");
    plan.request.measure = { signals, landing: spec.landing ?? null };
  }
  const { rows } = await service.trials(plan.request);
  const [row] = rows;
  const source = spec.probe;
  if (source === "idle") return { source, ...idle(spec, row) };
  if (source === "timing") return { source, ...timing(spec, plan, rows) };
  if (source === "measure") return { source, ...measured(spec, plan, row) };
  const failures = mismatches(plan.names, row, spec.expect);
  const problems = [];
  if (failures.length) problems.push("State after reboot differs");
  if (spec.unchanged && row.cartridge.changed)
    problems.push("Cartridge RAM changed after reboot at byte " + row.cartridge.first + ". Check autosave and reset.");
  return {
    source,
    status: problems.length ? "failed" : "passed",
    boot: plan.request.boot,
    ...(spec.unchanged && { cartridge: row.cartridge }),
    ...(problems.length && { problem: problems.join(". ") }),
    ...(failures.length && { failures }),
  };
}
