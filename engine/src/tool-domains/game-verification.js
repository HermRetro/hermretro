// Explicit final play. Search and preview never touch the delivery recording.
import { cChecks } from "../debug/c-checks.js";
import { playStep } from "./emulator-route.js";
import { verifiedSteps } from "./saved-routes.js";
import { verifyPresentation } from "./game-proofs.js";

async function record({ emulator, routePlayer, selectedProject }, { romPath, ...rest }, signal, meta, images) {
  const name = meta["hermretro/verify"];
  if (typeof name !== "string" || !romPath || Object.keys(rest).length)
    throw new Error("Use verify with only romPath and the name of a passing game check.");
  const project = await selectedProject();
  if (project.format !== "c") throw new Error("Select the HermRetro game first.");
  emulator.authorizedRoot();
  const service = emulator.service;
  const digest = service.romSha256(romPath);
  const receipts = [];
  const route = await verifiedSteps(routePlayer, project, digest, name, meta["hermretro/runtime"], receipts);
  // Preflight before replacing any current session. Read symbols again through
  // the live session after boot. A changed ROM or missing span cannot pass.
  const checks = await cChecks(project, digest);
  for (const step of route) {
    if (step.expect) checks.validate(step.expect);
    if (step.until?.variables) checks.validate(step.until);
    else if (step.until) checks.variable(step.until.variable);
  }
  const opened = await emulator.run(romPath, { restart: true, recording: {} }, "rom", signal);
  const { recordingPath, sessionId, branchId } = opened.recording;
  const recording = { recordingPath, sessionId, branchId };
  let outcome = "needs-review";
  let result;
  try {
    if (opened.romSha256 !== digest) throw new Error("ROM changed during boot.");
    const audioSteps = new Set(receipts.filter((item) => item.pcm).map((item) => item.index));
    const { observation, watchResult } = await playStep(emulator, { route }, signal, {}, { perStep: true, audioSteps });
    const { steps, status } = watchResult.route;
    const { frame, recordingSpan: span, samples } = observation;
    if (
      !span ||
      span.sessionId !== sessionId ||
      span.branchId !== branchId ||
      span.fromFrame !== opened.frame ||
      span.toFrame !== frame ||
      span.emptyInterval
    )
      throw new Error("Missing continuous recording from boot.");
    const evidence = steps.map(({ frame, toActionIndex, observed, problem }) => ({
      frame,
      toActionIndex,
      ...(observed && { values: Object.fromEntries(observed.variables.map(({ name, value }) => [name, value])) }),
      ...(problem && { problem }),
    }));
    const mismatch = status === "completed" && verifyPresentation(receipts, steps, samples);
    if (status !== "completed" || mismatch)
      images.push({ type: "image", mimeType: "image/png", data: samples.at(-1).pngBase64 });
    result = { frame, verification: { name, steps: evidence, ...(mismatch && { problem: mismatch }) } };
    outcome = status === "completed" && !mismatch ? "passed" : "failed";
  } catch (error) {
    result = { verification: { name, problem: String(error.message ?? error).slice(0, 240) } };
  }
  try {
    const stopped = await service.recordingStop({ outcome });
    recording.status = stopped.status;
    recording.outcome = stopped.outcome;
    if (stopped.status === "stopped" && stopped.outcome === "passed" && outcome === "passed")
      result.finishRun = sessionId;
  } catch (error) {
    recording.finishError = String(error.message ?? error).slice(0, 240);
  }
  return { romPath, romSha256: opened.romSha256, recording, ...result };
}

export async function verifyGame(context, input, extra) {
  const images = [];
  const result = await context.safely(() =>
    context.emulator.perform((signal) => record(context, input, signal, extra._meta, images), extra.signal),
  );
  if (!result.isError) result.content.push(...images);
  return result;
}
