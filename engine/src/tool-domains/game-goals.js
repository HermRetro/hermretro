// A project supplies buttons and expectations, never emulator state or a result.
// Keep only input recipes between builds. Every verdict comes from a new boot.
import { isDeepStrictEqual } from "node:util";
import { z } from "zod";
import { viewSchema } from "./game-views.js";
import { checkScreens, screenSteps } from "./check-screens.js";
import { currentCheck } from "../build/c-art.js";
import { MAX_EMULATOR_FRAMES, MAX_V3_CHECK_STEPS, MAX_V3_STEP_FIELDS } from "../emulator/emulator-limits.js";
import { stepInputs } from "../emulator/emulator-validation.js";
import { expandInputs, playedSteps } from "./input-sequence.js";
import { fixedFields, runStudy, selector, studyFrames, studySchema } from "./game-studies.js";
import { planTrials } from "./trial-plan.js";
import { proofFrames, proofSchema, ProofRun } from "./game-proofs.js";
import { variableRecord } from "./schemas.js";

const inputs = z.string().min(1).max(1500);
const expected = (key, maximum) =>
  variableRecord(key, z.number().int().min(-32768).max(maximum)).refine(
    (fields) => Object.keys(fields).length >= 1 && Object.keys(fields).length <= 8,
  );
const expect = expected(z.string().regex(/^[A-Za-z]\w{0,39}$/), 32767);
const step = z.object({ inputs, expect }).strict();
const screen = z.boolean().default(false);
const search = z
  .object({
    moves: z.array(inputs).min(1).max(12),
    setup: inputs.optional(),
    depth: z.number().int().min(1).max(32).default(12),
    expect,
    screen,
  })
  .strict();
// Hand-written C also has unsigned fields and indexed objects. The
// current ROM's symbols must resolve every selector and verify its width.
export const fileVariables = fixedFields;

const fileSearch = search.extend({ expect: expected(selector, 65535) });
const check = z.union([
  z.object({ steps: z.array(step).min(1).max(8), screen }).strict(),
  search.extend({ inputs: inputs.optional() }),
]);

export function checkController(inputs) {
  for (const { buttons } of inputs) {
    if ((buttons.includes("left") && buttons.includes("right")) || (buttons.includes("up") && buttons.includes("down")))
      throw new Error("Game checks cannot hold opposite directions.");
  }
}

function frames(inputs) {
  const step = stepInputs(expandInputs({ inputs }));
  checkController(step.inputs);
  return step.frames;
}

function checkMoves(name, moves) {
  if (moves.reduce((n, move) => n + frames(move), 0) > 12000)
    throw new Error(name + ": use up to 12000 frames across moves.");
}

export function fileGoal(name, entry) {
  const result = fileSearch.safeParse(entry);
  if (!result.success)
    throw new Error(name + ": use 1–12 moves, expect (1–8 globals), optional setup, depth and screen.");
  checkMoves(name, result.data.moves);
  return result.data;
}

export function goalFrames(goal) {
  if (goal.steps) return proofFrames("fixed check", goal.steps, frames);
  return MAX_EMULATOR_FRAMES + (goal.setup ? frames(goal.setup) : 0);
}

export function fixedGoal(name, input) {
  const result = fixedCheck.safeParse(input);
  if (!result.success) {
    const issue = result.error.issues[0];
    throw new Error(name + " at " + issue.path.join(".") + ": " + issue.message);
  }
  if (Array.isArray(result.data.screen)) checkScreens(name, result.data.steps, result.data.screen);
  proofFrames(name, result.data.steps, frames);
  return result.data;
}

const coverage = z
  .array(
    z
      .string()
      .max(40)
      .regex(/^[a-z][a-z0-9_.]*$/),
  )
  .min(1)
  .max(16);
const fixedCheck = z
  .object({
    steps: z
      .array(step.extend({ expect: fileVariables, until: z.literal(true).optional(), proof: proofSchema.optional() }))
      .min(1)
      .max(MAX_V3_CHECK_STEPS),
    screen: z.union([z.boolean(), screenSteps.min(1)]).default(false),
  })
  .strict();
const composedCheck = z.union([studySchema, fixedCheck, fileSearch.extend({ inputs: inputs.optional() })]);

export function gameGoals(checks, routes, limit, maxFrames, runtimeVersion) {
  const goals = new Map();
  if (checks === undefined) return goals;
  if (
    !checks ||
    typeof checks !== "object" ||
    Array.isArray(checks) ||
    Object.keys(checks).length + routes.size > limit
  )
    throw new Error("Use at most " + (limit === 4 ? "four" : limit) + " checks across the game and play-routes.json.");
  let total = 0,
    views = 0;
  for (const { steps, goal } of routes.values()) {
    if (goal) total += goalFrames(goal);
    else for (const { inputs } of steps) total += stepInputs(expandInputs({ inputs })).frames;
  }
  for (const [name, entry] of Object.entries(checks)) {
    if (!/^[A-Za-z]\w{0,31}$/.test(name) || routes.has(name))
      throw new Error("Give each game check a distinct name, up to 32 letters, digits or underscores.");
    let covers;
    let input = entry;
    if (runtimeVersion === 3 && entry && Object.hasOwn(entry, "covers")) {
      ({ covers, ...input } = entry);
      if (!coverage.safeParse(covers).success) throw new Error(name + ": invalid systems for coverage.");
    }
    let debug;
    if (runtimeVersion === 3 && input && Object.hasOwn(input, "debug")) {
      const { debug: raw, ...fields } = input;
      const parsed = viewSchema.safeParse(raw);
      if (!parsed.success || ++views > 4 || fields.probe)
        throw new Error(name + ": use up to four valid views on routes or goals.");
      debug = parsed.data;
      input = fields;
    }
    const result = (runtimeVersion === 3 ? composedCheck : check).safeParse(input);
    if (!result.success) {
      if (runtimeVersion === 3 && entry?.probe) {
        const study = studySchema.safeParse(input);
        const issue = study.error?.issues[0];
        if (issue) throw new Error(name + " at " + (issue.path.join(".") || "probe") + ": " + issue.message);
      }
      const limit = runtimeVersion === 3 && input?.steps ? MAX_V3_STEP_FIELDS : 8;
      throw new Error(`${name}: use check, route or goal with 1–${limit} expected globals.`);
    }
    const spec = result.data;
    if (covers) spec.covers = covers;
    if (debug) spec.debug = debug;
    if (Array.isArray(spec.screen)) checkScreens(name, spec.steps, spec.screen);
    if (spec.probe) total += studyFrames(spec, frames, checkController);
    else if (spec.steps) {
      for (const [index, step] of spec.steps.entries()) {
        if (step.until && Object.keys(step.expect).length > 4)
          throw new Error(name + " step " + index + ": use up to four fields with until.");
      }
      total += proofFrames(name, spec.steps, frames);
    } else {
      if (spec.inputs) frames(spec.inputs);
      checkMoves(name, spec.moves);
      total += goalFrames(spec);
    }
    if (total > maxFrames)
      throw new Error("Use at most " + maxFrames + " frames including file routes. Reserve 3600 plus setup per goal.");
    goals.set(name, spec);
  }
  return goals;
}

// One set of recipes per worker. Do not keep ROMs, samples, addresses or states.
const sessions = new WeakMap();

// An attempted rebuild retires the previous proof, even on a compile
// failure. Inputs can still be tried again when the next build succeeds.
export function retireGoals(player) {
  const recent = sessions.get(player);
  if (recent) recent.digest = undefined;
}
export function startGoals(player, project, digest, routes, checks) {
  const last = player && sessions.get(player);
  const recipes = new Map();
  const root = project.projectRoot;
  if (player) sessions.set(player, { root, digest, recipes });
  return {
    previous(name, signature) {
      const old = last?.root === root ? last.recipes.get(name) : undefined;
      return old?.signature === signature ? old.steps.at(-1).inputs : undefined;
    },
    remember(name, steps, signature, receipts) {
      const route = routes?.get(name);
      recipes.set(name, { signature, steps, receipts, file: route?.goal ?? route?.steps, generated: checks?.[name] });
    },
  };
}

export async function goalSteps(player, project, digest, name, file, receipts) {
  const recent = player && sessions.get(player);
  if (recent?.root !== project.projectRoot) return;
  const recipe = recent?.recipes.get(name);
  if (!recipe || Boolean(recipe.file) !== Boolean(file)) return;
  if (!digest || digest !== recent.digest) throw new Error("Boot the exact ROM from the last checked build.");
  const current = file ?? (await currentCheck(project.projectRoot, name));
  if (!current || !isDeepStrictEqual(current, recipe.file ?? recipe.generated))
    throw new Error("Route changed. Build again before verifying.");
  if (recipe.receipts) receipts?.push(...recipe.receipts);
  return recipe.steps;
}

export async function runGoal(name, spec, history, play, boot, runtime) {
  if (spec.probe) return runStudy(spec, boot, checkController, runtime.images);
  const { moves, depth, expect, screen, setup } = spec;
  const signature = JSON.stringify({ moves, depth, expect, setup });
  const images = runtime.images;
  const first = images?.length;
  let failed;
  async function replay(steps, source) {
    if (images) images.length = first;
    const proof = spec.steps?.some((step) => step.proof) ? new ProofRun(spec.steps) : undefined;
    const result = await play({
      steps,
      proof,
      ...(spec.debug && { debug: spec.debug }),
      screens: Array.isArray(screen) ? screen : screen ? [steps.length - 1] : [],
    });
    if (result.status === "passed") {
      const played = playedSteps(steps, result.reached);
      const receipts = proof?.receipts ?? [];
      for (const { step, frame } of result.reached ?? []) {
        if (!receipts.some(({ index }) => index === step)) receipts.push({ index: step, frame });
      }
      history.remember(name, played, signature, receipts);
      if (runtime.detail === "full") result.steps = played;
      if (failed) result.repaired = failed.problem;
    } else {
      result.expected = steps[result.step]?.expect?.variables;
      failed ??= result;
    }
    return { ...result, source };
  }
  if (spec.steps)
    return replay(
      spec.steps.map(({ inputs, expect, until }) => ({
        inputs,
        expect: { variables: expect },
        ...(until && { until: { variables: expect } }),
      })),
      "fixed",
    );
  const attempt = (inputs, source) => {
    const target = { inputs, expect: { variables: expect } };
    return replay(setup ? [{ inputs: setup }, target] : [target], source);
  };
  const prior = history.previous(name, signature);
  for (const [input, source] of [
    [prior, "replay"],
    [spec.inputs, "preview"],
  ]) {
    if (!input || (source === "preview" && input === prior)) continue;
    const result = await attempt(input, source);
    if (result.status !== "failed") return result;
  }

  // Search on copies only. Even a found route must pass actual playback.
  const { service, symbols } = await boot(setup);
  const plan = planTrials({ inputs: moves, explore: { targets: [expect], depth } }, symbols);
  const { exploration } = await service.trials(plan.request);
  const candidate = exploration.inputs || moves[0];
  const result = await attempt(candidate, "search");
  if (result.status === "failed") result.search = exploration.status;
  return result;
}
