import { randomBytes } from "node:crypto";
import { cChecks } from "../debug/c-checks.js";
import { changeSession } from "./annotations.js";
import { trialsSchema, planTrials } from "./trial-plan.js";
import { rememberTrial, trialSettings } from "./trial-settings.js";
import { trialReport } from "./trial-report.js";

export function registerTrials(server, { emulator, selectedProject, safely }) {
  // The engine belongs to a single lane. Recipes store settings only, never state or resolved addresses.
  const routes = new Map();
  let root;
  let confirmed;
  async function search(input) {
    const project = await selectedProject();
    const { romSha256, frame } = await emulator.service.status({ keepSession: true });
    const checks = await cChecks(project, romSha256);
    if (root !== project.projectRoot) {
      routes.clear();
      confirmed = undefined;
      root = project.projectRoot;
    }
    const settings = trialSettings(input, routes);
    const plan = planTrials(settings, checks);
    const { rows, exploration } = await emulator.service.trials(plan.request);
    const report = settings.explore
      ? { exploration: { variables: plan.names, ...exploration } }
      : trialReport(settings, plan, rows);
    rememberTrial(routes, settings);
    if (exploration?.status === "found" && exploration.inputs) {
      const { inputs } = exploration;
      const position = emulator.service.playPosition;
      if (position !== confirmed?.position || inputs !== confirmed?.inputs)
        confirmed = { position, inputs, id: randomBytes(6).toString("hex") };
      report.exploration.trialPath = confirmed.id;
      const saveAs = settings.explore.savePath;
      if (saveAs) {
        rememberTrial(routes, { saveAs, inputs });
        report.exploration.savedPath = saveAs;
      }
    }
    return { romSha256, frame, ...report };
  }
  server.registerTool(
    "emulator_trials",
    {
      title: "Try gameplay on isolated copies",
      description:
        'HermRetro. Try up to 32 moves on copies. Chain moves via until or ordered goals: {"inputs":["right:12","right+a:16"],"explore":{"targets":[{"x:i16":[44,50]},{"room":2}],"savePath":"gate"}}. Reuse route on copies or step trialPath live.',
      inputSchema: trialsSchema,
      annotations: changeSession,
    },
    async (input, extra) =>
      safely(() =>
        emulator.perform(async () => {
          if (extra._meta?.["hermretro/playtests"] !== true) throw new Error("Trials require a HermRetro chat.");
          return search(input);
        }, extra.signal),
      ),
  );

  // A trial recipe can contain many alternatives. Only replay a single confirmed controller sequence.
  return async function trialSteps({ trialPath, find, debug, ...rest }, allowed) {
    if (!allowed) throw new Error("Trial paths require a HermRetro chat.");
    if (find !== undefined) {
      if (trialPath !== undefined || debug !== undefined || Object.keys(rest).length)
        throw new Error("Use find alone with image options or detail. Put final checks in find.expect.");
      const { expect, ...settings } = find;
      const report = await search(settings);
      const { exploration } = report;
      if (exploration.status !== "found" || !exploration.inputs)
        return { miss: { ...report, advancedFrames: 0, unmet: "No confirmed path. Live game unchanged." } };
      // Within the same emulator.perform turn. Submit the exact same route as hand-written input.
      if (!confirmed?.position || confirmed.position !== emulator.service.playPosition)
        throw new Error("Search position expired. Nothing advanced.");
      const step = { inputs: exploration.inputs, ...(expect && { expect: { variables: expect } }) };
      const { trialPath: _expired, ...evidence } = exploration;
      return { steps: { route: [step] }, search: evidence };
    }
    if (Object.keys(rest).length) throw new Error("Use trialPath alone with debug, detail or image options.");
    if (
      !confirmed ||
      confirmed.id !== trialPath ||
      !confirmed.position ||
      confirmed.position !== emulator.service.playPosition ||
      root !== (await selectedProject()).projectRoot
    )
      throw new Error("Trial path expired. Search from the current frame or use explicit inputs.");
    return { steps: { inputs: confirmed.inputs, debug } };
  };
}
