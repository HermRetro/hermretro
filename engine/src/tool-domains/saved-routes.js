import { mkdtemp, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { readRegularBytes } from "../build/build-paths.js";
import { cChecks } from "../debug/c-checks.js";
import { EmulatorService } from "../emulator/emulator.js";
import { emulatorSchemas } from "./emulator-schemas.js";
import { inputProbe } from "./play-feedback.js";
import { playStep } from "./emulator-route.js";

// Editable project inputs only. Never deserialize an emulator, addresses or a previous verdict.
const FILE = "play-routes.json";
const MAX_ROUTES = 4;

async function load(project) {
  let bytes;
  try {
    bytes = await readRegularBytes(path.join(project.projectRoot, FILE), 32768, FILE, { singleLink: true });
  } catch (error) {
    if (error.code === "ENOENT") return;
    throw error;
  }
  const routes = JSON.parse(bytes.toString("utf8"));
  if (!routes || Array.isArray(routes) || typeof routes !== "object" || Object.keys(routes).length > MAX_ROUTES)
    throw new Error(`Use an object with up to ${MAX_ROUTES} named routes.`);
  const entries = new Map();
  for (const [name, steps] of Object.entries(routes)) {
    if (!emulatorSchemas.emulatorStep.shape.savedRoute.safeParse(name).success)
      throw new Error("Start each route name with a letter. Use 1–32 letters, digits, _ or -.");
    if (!Array.isArray(steps)) throw new Error(`${name}: use an array of route steps.`);
    const parsed = emulatorSchemas.emulatorStep.shape.route.safeParse(steps);
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      throw new Error(`${name} at ${issue.path.join(".") || "route"}: ${issue.message}`);
    }
    if (parsed.data.some(({ until, expect }) => (until && !until.variable) || expect?.scene !== undefined))
      throw new Error(`${name}: use C globals for until and expect.variables.`);
    entries.set(name, parsed.data);
  }
  return entries;
}

export async function savedSteps(options, selectedProject, allowed) {
  if (!allowed) throw new Error("Saved routes require a HermRetro chat.");
  if (Object.keys(options).length !== 1) throw new Error("Use savedRoute alone with image options or detail.");
  const project = await selectedProject();
  if (project.format !== "c") throw new Error("Select a HermRetro game.");
  const routes = await load(project);
  const route = routes?.get(options.savedRoute);
  if (!route)
    throw new Error(`Unknown route in ${FILE}. Available: ${[...(routes?.keys() ?? [])].join(", ") || "none"}`);
  return { route };
}

function pressure(samples) {
  const worst = samples?.filter(Boolean).sort((a, b) => b.peak - a.peak)[0];
  if (!worst || worst.peak <= 10) return {};
  const { peak, frame, line, overLineSlots, atRisk, hiddenBlockers } = worst;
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

async function check(service, project, digest, { route, quick }, signal) {
  const boot = await service.run("game.gbc", { restart: true, recording: false }, signal);
  if (!digest || boot.romSha256 !== digest) throw new Error("Build changed before route check.");
  const symbols = await cChecks(project, boot.romSha256);
  if (quick) {
    const probe = inputProbe(symbols, quick);
    const { sprites, ...response } = await service.inputTest({ ...probe, monitorSprites: true });
    const status = response.passed ? "passed" : response.inconclusiveOffsets ? "inconclusive" : "failed";
    return { status, button: quick.button, variable: quick.variable, ...response, ...pressure([sprites]) };
  }
  const copy = {
    service,
    stepSymbols: () => symbols,
    stepLiveState: ({ variableNames }) => symbols.read(service, variableNames),
  };
  const { watchResult, observation } = await playStep(copy, { route }, signal, { monitor: {} });
  const warning = pressure(observation.monitor?.map((sample) => sample.sprites));
  const last = watchResult.route.steps.at(-1);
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
export async function checkRoutes(project, build, toolchainRoot, signal, quick) {
  const report = {};
  let routes;
  try {
    routes = await load(project);
  } catch (error) {
    Object.assign(report, { file: FILE, ...problem(error) });
  }
  if (!quick && !routes?.size) return report.file ? report : undefined;
  try {
    // A worker takes an exclusive recording lease on its workspace, even with recording off.
    const bytes = await readRegularBytes(build.outputPath, 8 * 1024 * 1024, "ROM", { singleLink: true });
    const folder = await mkdtemp(path.join(await realpath(tmpdir()), "hermretro-routes-"));
    try {
      await writeFile(path.join(folder, "game.gbc"), bytes, { flag: "wx" });
      const service = new EmulatorService({ projectRoot: folder, toolchainRoot });
      await runChecks(service, project, build.rom?.sha256, signal, routes, quick, report);
    } finally {
      await rm(folder, { recursive: true, force: true });
    }
  } catch (error) {
    return { ...report, ...problem(error) };
  }
  return report;
}

async function runChecks(service, project, digest, signal, routes, quick, report) {
  const run = async (options) => {
    if (signal?.aborted) throw new Error("Route checks cancelled.");
    try {
      return await check(service, project, digest, options, signal);
    } catch (error) {
      return problem(error);
    }
  };
  try {
    if (quick) report.quickCheck = await run({ quick });
    if (routes?.size) {
      report.results = [];
      for (const [name, route] of routes) report.results.push({ name, ...(await run({ route })) });
    }
  } finally {
    await service.close();
  }
}
