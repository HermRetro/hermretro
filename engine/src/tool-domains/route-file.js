import path from "node:path";
import { createHash } from "node:crypto";
import { z } from "zod";
import { readRegularBytes } from "../build/build-paths.js";
import {
  gameCheckLimit,
  MAX_EMULATOR_FRAMES,
  MAX_EMULATOR_STEP_SAMPLES,
  MAX_V3_STEP_FIELDS,
} from "../emulator/emulator-limits.js";
import { emulatorSchemas } from "./emulator-schemas.js";
import { fileGoal, fileVariables, fixedGoal, goalFrames } from "./game-goals.js";
import { checkScreens, screenSteps } from "./check-screens.js";
import { expandInputs } from "./input-sequence.js";
import { identifier } from "./schemas.js";

// Editable project inputs only. Never deserialize an emulator, addresses or a previous verdict.
export const ROUTE_FILE = "play-routes.json";
export const MAX_FILE_FRAMES = 4 * MAX_EMULATOR_FRAMES;
const routeRequest = z
  .object({
    steps: emulatorSchemas.emulatorStep.shape.route.unwrap().max(MAX_EMULATOR_STEP_SAMPLES),
    inspect: z.array(identifier).max(8).optional(),
    screens: screenSteps.optional(),
  })
  .strict();

// V3 shorthand has the same expectations and controller validation as
// a full step. Keep screenshots opt-in for these small repeatable checks.
const pair = z.tuple([z.string().min(1).max(4096), fileVariables]);

// A third shorthand item requests a proof. Only fully fixed steps can be
// compared on repeatable frame boundaries. Use the shared V3 validator.
function comparison(name, request) {
  const options = Array.isArray(request) ? { steps: request } : request;
  if (!Array.isArray(options?.steps) || !options.steps.some((row) => Array.isArray(row) && row.length === 3)) return;
  if (Object.keys(options).some((key) => key !== "steps" && key !== "screens"))
    throw new Error(name + ": use steps and optional screens with comparisons.");
  const steps = options.steps.map((row, index) => {
    if (!Array.isArray(row) || ![2, 3].includes(row.length))
      throw new Error(name + ": use [inputs, expected, optional comparison] in every step.");
    if (row.length === 3 && (!row[2] || typeof row[2] !== "object" || Array.isArray(row[2])))
      throw new Error(
        `${name} at steps.${index}: give inputs, 1–${MAX_V3_STEP_FIELDS} globals and an optional comparison object.`,
      );
    return { inputs: row[0], expect: row[1], ...(row.length === 3 && { proof: row[2] }) };
  });
  return fixedGoal(name, { steps, screen: options.screens ?? false });
}

function routeOptions(name, request, runtimeVersion) {
  const options = Array.isArray(request) ? { steps: request } : request;
  if (runtimeVersion !== 3 || !Array.isArray(options?.steps) || !options.steps.some(Array.isArray)) return options;
  const steps = options.steps.map((step, index) => {
    if (!Array.isArray(step)) return step;
    const parsed = pair.safeParse(step);
    if (!parsed.success)
      throw new Error(
        `${name} at steps.${index}: use [inputs, {global: integer}] with 1–${MAX_V3_STEP_FIELDS} C globals.`,
      );
    const [inputs, variables] = parsed.data;
    return { inputs, expect: { variables } };
  });
  return { screens: [], ...options, steps };
}

export async function loadRoutes(project, runtimeVersion, evidence) {
  const limit = gameCheckLimit(runtimeVersion);
  let bytes;
  try {
    bytes = await readRegularBytes(path.join(project.projectRoot, ROUTE_FILE), 32768, ROUTE_FILE, { singleLink: true });
  } catch (error) {
    if (error.code === "ENOENT") return;
    throw error;
  }
  if (evidence) evidence.routesSha256 = createHash("sha256").update(bytes).digest("hex");
  const routes = JSON.parse(bytes.toString("utf8"));
  if (!routes || Array.isArray(routes) || typeof routes !== "object" || Object.keys(routes).length > limit)
    throw new Error(`Use an object with up to ${limit} named routes.`);
  const entries = new Map();
  let frames = 0;
  for (const [name, request] of Object.entries(routes)) {
    if (!emulatorSchemas.emulatorStep.shape.savedRoute.safeParse(name).success)
      throw new Error("Start each route name with a letter. Use 1–32 letters, digits, _ or -.");
    if (!runtimeVersion && !Array.isArray(request)) throw new Error(`${name}: use an array of route steps.`);
    const paired = runtimeVersion === 3 ? comparison(name, request) : undefined;
    if (paired || (runtimeVersion && request && Object.hasOwn(request, "moves"))) {
      const goal = paired ?? fileGoal(name, request);
      frames += goalFrames(goal);
      if (frames > MAX_FILE_FRAMES)
        throw new Error(
          paired
            ? `${name}: include comparison replays within ${MAX_FILE_FRAMES} frames.`
            : `${name}: reserve 3600 frames plus setup per goal within ${MAX_FILE_FRAMES}.`,
        );
      entries.set(name, { goal });
      continue;
    }
    const parsed = routeRequest.safeParse(routeOptions(name, request, runtimeVersion));
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      throw new Error(`${name} at ${issue.path.join(".") || "route"}: ${issue.message}`);
    }
    const { steps, screens, inspect } = parsed.data;
    if (steps.some(({ until, expect }) => (until && !until.variable) || expect?.scene !== undefined))
      throw new Error(`${name}: use C globals for until and expect.variables.`);
    if (screens) checkScreens(name, steps, screens);
    if (inspect && new Set(inspect).size !== inspect.length) throw new Error(`${name}: name each variable once.`);
    if (runtimeVersion) {
      // A long ending can use the allowance of several short routes. Bound
      // the entire file, even when early stops usually skip most frames.
      for (const [index, step] of steps.entries()) {
        try {
          step.inputs = expandInputs(step).inputs;
        } catch (cause) {
          throw new Error(`${name} at steps.${index}.inputs: ${cause.message}`, { cause });
        }
        for (const input of step.inputs) frames += input.frames;
      }
      if (frames > MAX_FILE_FRAMES)
        throw new Error(`${name}: use up to ${MAX_FILE_FRAMES} frames across ${ROUTE_FILE}.`);
    }
    entries.set(name, parsed.data);
  }
  return entries;
}
