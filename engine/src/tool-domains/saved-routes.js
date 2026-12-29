import { debugView } from "./game-views.js";
import { failureContext, lastPassed } from "./check-failure.js";
import { picture } from "./check-screens.js";
import { compareChecks } from "./regression.js";
import { readRegularBytes } from "../build/build-paths.js";
import { cChecks } from "../debug/c-checks.js";
import { RoutePlayer } from "../emulator/route-player.js";
import { gameCheckLimit } from "../emulator/emulator-limits.js";
import { expandInputs } from "./input-sequence.js";
import { checkController, gameGoals, goalSteps, runGoal, startGoals } from "./game-goals.js";
import { inputProbe } from "./play-feedback.js";
import { playStep } from "./emulator-route.js";
import { ROUTE_FILE, loadRoutes, MAX_FILE_FRAMES } from "./route-file.js";

function checkDirections(steps) {
  for (const step of steps) checkController(expandInputs(step).inputs);
}

// Live savedRoute always reads the latest file. A delivery recording may
// only use the same steps and assertions that passed on this build.
export async function verifiedSteps(player, project, digest, name, runtimeVersion, receipts) {
  const generated = await goalSteps(player, project, digest, name, undefined, receipts);
  if (generated) return generated;
  const current = (await loadRoutes(project, runtimeVersion))?.get(name);
  const steps = current && (await goalSteps(player, project, digest, name, current.goal ?? current.steps, receipts));
  if (!steps) throw new Error("Rebuild and pass that check with a final variable expectation first. Nothing advanced.");
  checkDirections(steps);
  return steps;
}

export async function savedSteps(options, selectedProject, allowed, runtimeVersion, context) {
  if (!allowed) throw new Error("Saved routes require a HermRetro chat.");
  if (Object.keys(options).length !== 1) throw new Error("Use savedRoute alone with image options or detail.");
  const project = await selectedProject();
  if (project.format !== "c") throw new Error("Select a HermRetro game.");
  if (runtimeVersion) {
    const steps = await goalSteps(
      context?.routePlayer,
      project,
      context?.emulator.service.romDigest,
      options.savedRoute,
    );
    if (steps) return { route: steps };
  }
  const routes = await loadRoutes(project, runtimeVersion);
  const route = routes?.get(options.savedRoute);
  if (!route)
    throw new Error(`Unknown route in ${ROUTE_FILE}. Available: ${[...(routes?.keys() ?? [])].join(", ") || "none"}`);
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
  if (runtimeVersion) checkDirections(route.steps);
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

function pressure(samples, runtime) {
  const worst = samples?.filter(Boolean).sort((a, b) => b.peak - a.peak)[0];
  if (!worst || worst.peak <= 10)
    return runtime && samples?.some((s) => s?.partial) ? { sprites: { partial: true } } : {};
  const { peak, frame, line, overLineSlots, atRisk, hiddenBlockers } = worst;
  if (runtime) {
    const counts = rowLoss(samples, runtime.spritePoses);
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

async function fresh(service, project, digest, signal) {
  if (signal?.aborted) throw new Error("Route checks cancelled.");
  const boot = await service.run("game.gbc", { restart: true, recording: false }, signal);
  if (!digest || boot.romSha256 !== digest) throw new Error("Build changed before route check.");
  return { service, symbols: await cChecks(project, boot.romSha256) };
}

async function check(
  { service, symbols },
  { steps: route, quick, screens, inspect, debug, proof },
  signal,
  runtime,
  boot,
) {
  const images = runtime?.images;
  if (quick) {
    const probe = inputProbe(symbols, quick);
    const { sprites, ...response } = await service.inputTest({
      ...probe,
      monitorSprites: runtime ? "spriteRows" : true,
    });
    const status = response.passed ? "passed" : response.inconclusiveOffsets ? "inconclusive" : "failed";
    const result = {
      status,
      button: quick.button,
      variable: quick.variable,
      ...response,
      ...pressure([sprites], runtime),
    };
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
    { monitor: runtime ? "spriteRows" : {} },
    { perStep: Boolean(runtime), audioSteps: proof?.audioSteps },
  );
  const warning = pressure(
    observation.monitor?.map((sample) => sample.sprites),
    runtime,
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
  const reached = watchResult.route.steps
    .filter(({ index, stopped }) => route[index].until?.variables && stopped)
    .map(({ index: step, frame, startFrame }) => ({ step, frame, frames: frame - startFrame }));
  if (reached.length) warning.reached = reached;
  if (proof) {
    // Booting a control replaces this emulator session. Capture any live
    // diagnostics first, then replay only the inputs that actually ran.
    await proof.prepare(boot, signal, reached, last.problem ? last.index : last.index + 1);
    const comparison = proof.compare(watchResult.route.steps, observation.samples);
    warning.comparisons = comparison.comparisons;
    if (comparison.problem) {
      const { step, problem, reference } = comparison;
      if (images)
        warning.screens = [
          { control: true, ...picture(images, reference) },
          { step: step.index, ...picture(images, observation.samples[step.index]) },
        ];
      return { ...warning, status: "failed", step: step.index, frame: step.frame, observed: step.observed, problem };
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
      if (runtime) Object.assign(warning, failureContext(route, watchResult.route.steps, last.index, variable));
      if (variable) warning.references = symbols.references(variable);
      const previous = lastPassed(route, last.index);
      if (runtime && screens?.length && previous >= 0 && selected.every((i) => i === last.index))
        selected.unshift(previous);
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
export async function checkRoutes(project, build, toolchainRoot, signal, quick, runtime) {
  const version = runtime && (runtime.runtimeVersion ?? 2);
  const isV3 = version === 3;
  const report = isV3 ? { romSha256: build.rom?.sha256 } : {};
  let routes, goals;
  try {
    routes = await loadRoutes(project, version, isV3 ? report : undefined);
  } catch (error) {
    Object.assign(report, { file: ROUTE_FILE, ...problem(error) });
  }
  const history = runtime && startGoals(runtime.routePlayer, project, build.rom?.sha256, routes, runtime.checks);
  if (!report.file && runtime) {
    try {
      goals = gameGoals(runtime.checks, routes ?? new Map(), gameCheckLimit(version), MAX_FILE_FRAMES, version);
    } catch (error) {
      Object.assign(report, { file: "src/baked/index.json", ...problem(error) });
    }
  }
  if (isV3 && !report.file) {
    const regression = compareChecks(runtime.routePlayer, project.projectRoot, runtime.systems, routes, goals);
    if (regression) report.regression = regression;
  }
  if (!quick && !routes?.size && !goals?.size) return report.file || report.regression ? report : undefined;
  try {
    // A worker takes an exclusive recording lease on its workspace, even with recording off.
    const bytes = await readRegularBytes(build.outputPath, 8 * 1024 * 1024, "ROM", { singleLink: true });
    const player = runtime?.routePlayer ?? new RoutePlayer(toolchainRoot);
    try {
      await player.play(bytes, (service) =>
        runChecks(service, project, build.rom?.sha256, signal, routes, quick, report, runtime, goals, history),
      );
    } finally {
      if (!runtime?.routePlayer) await player.close();
    }
  } catch (error) {
    return { ...report, ...problem(error) };
  }
  return report;
}

async function runChecks(service, project, digest, signal, routes, quick, report, runtime, goals, history) {
  const boot = async (setup) => {
    const copy = await fresh(service, project, digest, signal);
    if (setup) await service.playStep(expandInputs({ inputs: setup }), signal);
    return copy;
  };
  const play = async (options) => {
    return check(await boot(), options, signal, runtime, boot);
  };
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
        if (goal) return runGoal(name, goal, history, play, boot, runtime);
        if (runtime) checkDirections(steps);
        return play(route);
      });
      if (runtime && steps) {
        if (row.status === "passed" && steps.at(-1).expect?.variables) history.remember(name, steps);
        if (row.status === "failed" && steps[row.step]?.expect) row.expected = steps[row.step].expect.variables;
      }
      report.results.push({ name, ...row });
    }
    for (const [name, spec] of goals ?? []) {
      const row = await run(() => runGoal(name, spec, history, play, boot, runtime));
      report.results.push({ name, ...row });
    }
  }
}
