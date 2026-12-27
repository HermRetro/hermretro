import path from "node:path";
import { createHash } from "node:crypto";
import { debugView } from "./game-views.js";
import { compareChecks } from "./regression.js";
import { z } from "zod";
import { readRegularBytes } from "../build/build-paths.js";
import { cChecks } from "../debug/c-checks.js";
import { MAX_V3_CHECKS } from "../shared/runtime.js";
import { RoutePlayer } from "../emulator/route-player.js";
import { MAX_EMULATOR_FRAMES } from "../emulator/emulator-limits.js";
import { expandInputs } from "./input-sequence.js";
import { emulatorSchemas } from "./emulator-schemas.js";
import { checkController, fileGoal, gameGoals, goalFrames, goalSteps, runGoal, startGoals } from "./game-goals.js";
import { inputProbe } from "./play-feedback.js";
import { playStep } from "./emulator-route.js";
import { identifier } from "./schemas.js";

// Editable project inputs only. Never deserialize an emulator, addresses or a previous verdict.
const FILE = "play-routes.json";
const MAX_ROUTES = 4;
const MAX_FILE_FRAMES = MAX_ROUTES * MAX_EMULATOR_FRAMES;
const routeRequest = z
  .object({
    steps: emulatorSchemas.emulatorStep.shape.route.unwrap(),
    inspect: z.array(identifier).max(8).optional(),
    screens: z.array(z.number().int().min(0).max(7)).max(2).optional(),
  })
  .strict();

async function load(project, v2, evidence) {
  let bytes;
  try {
    bytes = await readRegularBytes(path.join(project.projectRoot, FILE), 32768, FILE, { singleLink: true });
  } catch (error) {
    if (error.code === "ENOENT") return;
    throw error;
  }
  if (evidence) evidence.routesSha256 = createHash("sha256").update(bytes).digest("hex");
  const routes = JSON.parse(bytes.toString("utf8"));
  if (!routes || Array.isArray(routes) || typeof routes !== "object" || Object.keys(routes).length > MAX_ROUTES)
    throw new Error(`Use an object with up to ${MAX_ROUTES} named routes.`);
  const entries = new Map();
  let frames = 0;
  for (const [name, request] of Object.entries(routes)) {
    if (!emulatorSchemas.emulatorStep.shape.savedRoute.safeParse(name).success)
      throw new Error("Start each route name with a letter. Use 1–32 letters, digits, _ or -.");
    if (!v2 && !Array.isArray(request)) throw new Error(`${name}: use an array of route steps.`);
    if (v2 && request && Object.hasOwn(request, "moves")) {
      const goal = fileGoal(name, request);
      frames += goalFrames(goal);
      if (frames > MAX_FILE_FRAMES)
        throw new Error(`${name}: reserve 3600 frames plus setup per goal within ${MAX_FILE_FRAMES}.`);
      entries.set(name, { goal });
      continue;
    }
    const parsed = routeRequest.safeParse(Array.isArray(request) ? { steps: request } : request);
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      throw new Error(`${name} at ${issue.path.join(".") || "route"}: ${issue.message}`);
    }
    const { steps, screens, inspect } = parsed.data;
    if (steps.some(({ until, expect }) => (until && !until.variable) || expect?.scene !== undefined))
      throw new Error(`${name}: use C globals for until and expect.variables.`);
    if (screens?.some((i) => i >= steps.length) || new Set(screens).size !== (screens?.length ?? 0))
      throw new Error(`${name}: choose up to two distinct step indices, starting at 0.`);
    if (inspect && new Set(inspect).size !== inspect.length) throw new Error(`${name}: name each variable once.`);
    if (v2) {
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
      if (frames > MAX_FILE_FRAMES) throw new Error(`${name}: use up to ${MAX_FILE_FRAMES} frames across ${FILE}.`);
    }
    entries.set(name, parsed.data);
  }
  return entries;
}

function checkDirections(steps) {
  for (const step of steps) checkController(expandInputs(step).inputs);
}

// Live savedRoute always reads the latest file. A delivery recording may
// only use the same steps and assertions that passed on this build.
export async function verifiedSteps(player, project, digest, name) {
  const generated = await goalSteps(player, project, digest, name);
  if (generated) return generated;
  const current = (await load(project, true))?.get(name);
  const steps = current && (await goalSteps(player, project, digest, name, current.goal ?? current.steps));
  if (!steps) throw new Error("Rebuild and pass that check with a final variable expectation first. Nothing advanced.");
  checkDirections(steps);
  return steps;
}

export async function savedSteps(options, selectedProject, allowed, v2, context) {
  if (!allowed) throw new Error("Saved routes require a HermRetro chat.");
  if (Object.keys(options).length !== 1) throw new Error("Use savedRoute alone with image options or detail.");
  const project = await selectedProject();
  if (project.format !== "c") throw new Error("Select a HermRetro game.");
  if (v2) {
    const steps = await goalSteps(
      context?.routePlayer,
      project,
      context?.emulator.service.romDigest,
      options.savedRoute,
    );
    if (steps) return { route: steps };
  }
  const routes = await load(project, v2);
  const route = routes?.get(options.savedRoute);
  if (!route)
    throw new Error(`Unknown route in ${FILE}. Available: ${[...(routes?.keys() ?? [])].join(", ") || "none"}`);
  if (route.goal) {
    const steps = await goalSteps(
      context?.routePlayer,
      project,
      context?.emulator.service.romDigest,
      options.savedRoute,
      route.goal,
    );
    if (!steps) throw new Error("Build and pass this goal first.");
    return { route: steps };
  }
  if (v2) checkDirections(route.steps);
  return { route: route.steps };
}

// Count each piece on each frame separately. Names are hints for a matching
// bitmap, never a guess from the tile number (sets can swap under that number).
function rowLoss(samples, labels) {
  const sum = (field) => samples.reduce((n, sample) => n + (sample?.[field] ?? 0), 0);
  const totals = { overFrames: sum("over"), observedFrames: sum("frames") };
  const seen = new Map();
  let lost = 0;
  for (const sample of samples) {
    const rows = sample?.spriteRows;
    if (!sample || sample.partial || rows?.partial || (sample.over && !rows)) totals.partial = true;
    if (!rows) continue;
    lost += rows.lost;
    const examples = Object.entries(rows.byImage);
    if (examples.reduce((n, [, item]) => n + item.count, 0) < rows.lost) totals.partial = true;
    for (const [image, example] of examples) {
      const name = labels?.[image];
      const pose = typeof name === "string" && /^[a-zA-Z_]\w{0,96}$/u.test(name) ? name : undefined;
      const key = pose ? `pose:${pose}` : image;
      const prior = seen.get(key);
      if (prior) prior.count += example.count;
      else seen.set(key, { ...example, pose });
    }
  }
  if (lost || !totals.partial) totals.lostPieces = lost;
  if (lost) {
    totals.examples = [...seen.values()]
      .sort((a, b) => Number(Boolean(b.pose)) - Number(Boolean(a.pose)) || b.count - a.count)
      .slice(0, 5);
  }
  return totals;
}

function pressure(samples, v2) {
  const worst = samples?.filter(Boolean).sort((a, b) => b.peak - a.peak)[0];
  if (!worst || worst.peak <= 10) return v2 && samples?.some((s) => s?.partial) ? { sprites: { partial: true } } : {};
  const { peak, frame, line, overLineSlots, atRisk, hiddenBlockers } = worst;
  if (v2) {
    const counts = rowLoss(samples, v2.spritePoses);
    return {
      sprites: {
        peak,
        frame,
        line,
        hiddenBlockers,
        ...counts,
        ...(!counts.lostPieces && { atRisk }),
        tip: "10 per line. Draw the player and hazards first. Try sprite_flat or fewer effects.",
      },
    };
  }
  return {
    sprites: {
      peak,
      frame,
      line,
      firstRisk: samples.find((sample) => sample?.firstRisk)?.firstRisk,
      overLineSlots,
      atRisk,
      hiddenBlockers,
      tip: "10 per line. Prioritize important sprites in OAM, spread effects and hide unused slots vertically.",
    },
  };
}

function picture(images, sample) {
  images.push({ type: "image", mimeType: "image/png", data: sample.pngBase64 });
  return { image: images.length, frame: sample.frame };
}

async function fresh(service, project, digest, signal) {
  if (signal?.aborted) throw new Error("Route checks cancelled.");
  const boot = await service.run("game.gbc", { restart: true, recording: false }, signal);
  if (!digest || boot.romSha256 !== digest) throw new Error("Build changed before route check.");
  return { service, symbols: await cChecks(project, boot.romSha256) };
}

async function check({ service, symbols }, { steps: route, quick, screens, inspect, debug }, signal, v2) {
  const images = v2?.images;
  if (quick) {
    const probe = inputProbe(symbols, quick);
    const { sprites, ...response } = await service.inputTest({ ...probe, monitorSprites: v2 ? "spriteRows" : true });
    const status = response.passed ? "passed" : response.inconclusiveOffsets ? "inconclusive" : "failed";
    const result = { status, button: quick.button, variable: quick.variable, ...response, ...pressure([sprites], v2) };
    if (images) {
      // inputTest compares two temporary copies. Play the same tap on the
      // untouched route instance, allowing a frame to present its result.
      const frames = Math.min(probe.within, Math.max(probe.hold, response.responseFrames?.min ?? probe.within) + 1);
      const inputs = [{ buttons: [quick.button], frames: probe.hold }];
      if (frames > probe.hold) inputs.push({ buttons: [], frames: frames - probe.hold });
      const played = await service.playStep({ inputs }, signal);
      result.screen = picture(images, played.samples.at(-1));
      if (status !== "passed") result.references = symbols.references(quick.variable);
    }
    return result;
  }
  for (const name of inspect ?? []) symbols.variable(name);
  const copy = {
    service,
    stepSymbols: () => symbols,
    stepLiveState: ({ variableNames }) => symbols.read(service, variableNames),
  };
  const { watchResult, observation } = await playStep(
    copy,
    { route },
    signal,
    { monitor: v2 ? "spriteRows" : {} },
    { perStep: Boolean(v2) },
  );
  const warning = pressure(
    observation.monitor?.map((sample) => sample.sprites),
    v2,
  );
  const last = watchResult.route.steps.at(-1);
  if (debug) {
    try {
      warning.debug = await debugView(service, symbols, images, observation.samples[last.index], debug);
    } catch (error) {
      // An unavailable optional view must not hide the original failure.
      if (signal?.aborted || watchResult.route.status === "completed") throw error;
      warning.debug = problem(error);
    }
  }
  if (images) {
    if (inspect?.length) warning.variables = (await symbols.read(service, inspect)).variables;
    const failed = watchResult.route.status !== "completed";
    const selected = (screens ?? [last.index]).filter((i) => i <= last.index);
    if (failed) {
      const variable =
        last.unmet?.variable ??
        last.observed?.variables?.find(({ name, value }) => route[last.index].expect?.variables?.[name] !== value)
          ?.name;
      if (variable) warning.references = symbols.references(variable);
      if (!selected.includes(last.index)) selected.push(last.index);
    }
    if (selected.length)
      warning.screens = selected.slice(-2).map((step) => ({ step, ...picture(images, observation.samples[step]) }));
  }
  if (watchResult.route.status !== "completed")
    return {
      ...warning,
      status: "failed",
      step: last.index,
      frame: last.frame,
      problem: last.problem,
      observed: last.observed,
    };
  // Input alone proves only that playback completed.
  return {
    ...warning,
    status: route.some((step) => step.until || step.expect) ? "passed" : "played",
    frame: observation.frame,
  };
}

function problem(error) {
  return { status: "error", problem: String(error.message ?? error).slice(0, 240) };
}

// Each route starts on clean RAM. The live service, recording and delivery checks stay untouched.
export async function checkRoutes(project, build, toolchainRoot, signal, quick, v2) {
  const composed = v2?.runtimeVersion === 3;
  const report = composed ? { romSha256: build.rom?.sha256 } : {};
  let routes, goals;
  try {
    routes = await load(project, Boolean(v2), composed ? report : undefined);
  } catch (error) {
    Object.assign(report, { file: FILE, ...problem(error) });
  }
  const history = v2 && startGoals(v2.routePlayer, project, build.rom?.sha256, routes, v2.checks);
  if (!report.file && v2) {
    try {
      goals = gameGoals(
        v2.checks,
        routes ?? new Map(),
        composed ? MAX_V3_CHECKS : MAX_ROUTES,
        MAX_FILE_FRAMES,
        v2.runtimeVersion,
      );
    } catch (error) {
      Object.assign(report, { file: "src/baked/index.json", ...problem(error) });
    }
  }
  if (composed && !report.file) {
    const regression = compareChecks(v2.routePlayer, project.projectRoot, v2.systems, routes, goals);
    if (regression) report.regression = regression;
  }
  if (!quick && !routes?.size && !goals?.size) return report.file || report.regression ? report : undefined;
  try {
    // A worker takes an exclusive recording lease on its workspace, even with recording off.
    const bytes = await readRegularBytes(build.outputPath, 8 * 1024 * 1024, "ROM", { singleLink: true });
    const player = v2?.routePlayer ?? new RoutePlayer(toolchainRoot);
    try {
      await player.play(bytes, (service) =>
        runChecks(service, project, build.rom?.sha256, signal, routes, quick, report, v2, goals, history),
      );
    } finally {
      if (!v2?.routePlayer) await player.close();
    }
  } catch (error) {
    return { ...report, ...problem(error) };
  }
  return report;
}

async function runChecks(service, project, digest, signal, routes, quick, report, v2, goals, history) {
  const boot = async (setup) => {
    const copy = await fresh(service, project, digest, signal);
    if (setup) await service.playStep(expandInputs({ inputs: setup }), signal);
    return copy;
  };
  const play = async (options) => check(await boot(), options, signal, v2);
  const run = async (action) => {
    if (signal?.aborted) throw new Error("Route checks cancelled.");
    try {
      return await action();
    } catch (error) {
      return problem(error);
    }
  };
  if (quick) report.quickCheck = await run(() => play({ quick }));
  if (routes?.size || goals?.size) {
    report.results = [];
    for (const [name, route] of routes ?? []) {
      const { goal, steps } = route;
      const row = await run(() => {
        if (goal) return runGoal(name, goal, history, play, boot, v2);
        if (v2) checkDirections(steps);
        return play(route);
      });
      if (v2 && steps) {
        if (row.status === "passed" && steps.at(-1).expect?.variables) history.remember(name, steps);
        if (row.status === "failed" && steps[row.step]?.expect) row.expected = steps[row.step].expect.variables;
      }
      report.results.push({ name, ...row });
    }
    for (const [name, spec] of goals ?? []) {
      const row = await run(() => runGoal(name, spec, history, play, boot, v2));
      report.results.push({ name, ...row });
    }
  }
}
