// Only the fixed-bank routine in this build can supply the end-of-tick
// boundary. No hook address, RAM data or emulator state comes from a recipe.
import { stepInputs } from "../emulator/emulator-validation.js";
import { expandInputs } from "./input-sequence.js";
import { failureContext } from "./check-failure.js";
import { picture } from "./check-screens.js";
import { omitButton, ProofRun } from "./game-proofs.js";

function probe(symbols, name) {
  const { address, length, signed } = symbols.variable(name);
  return { address, length, signed };
}

function captureSteps(steps, requested) {
  const capture = new Set(requested);
  for (const [index, { proof }] of steps.entries()) {
    if (proof?.region) capture.add(index);
    if (proof?.sameAs !== undefined) capture.add(proof.sameAs);
  }
  return [...capture];
}

function observed(step, sample) {
  const names = Object.keys(step.expect);
  if (sample?.values.length !== names.length) throw new Error("Incomplete tick values.");
  return names.map((name, i) => ({ name, value: sample.values[i] }));
}

// A fresh trial starts at boot. Keep the timing of each input, including
// simultaneous buttons. Only the final expectation is intentionally absent.
async function compareTicks(service, request, steps, rows, observations) {
  const run = new ProofRun(steps);
  await run.controlsFrom(async (i) => {
    const { inputs, probes } = request.sync[i];
    const { proof } = steps[i];
    const sync = request.sync.slice(0, i);
    sync.push({ probes, inputs: omitButton(inputs, proof.without) });
    const result = await service.trials({ ...request, sync, screens: proof.region ? [i] : [] });
    const sample = result.rows[i];
    if (!sample || result.rows.length !== i + 1) throw new Error("Control replay diverged before the button press.");
    return { sample, variables: observed(steps[i], sample) };
  });
  return run.compare(observations, rows);
}

export async function runSynchronized(service, symbols, steps, images, screen) {
  const entry = symbols.frameEntry;
  if (!Number.isInteger(entry) || entry < 0x150 || entry >= 0x4000)
    throw new Error(
      "Synchronized checks need the V3 hr_frame routine in fixed ROM. Rebuild or use a video-frame check.",
    );
  const sync = steps.map(({ inputs, expect }) => {
    symbols.validate({ variables: expect });
    return {
      inputs: stepInputs(expandInputs({ inputs })).inputs,
      probes: Object.keys(expect).map((name) => probe(symbols, name)),
      expect: Object.values(expect),
    };
  });
  const screens = images && screen ? (Array.isArray(screen) ? screen : [steps.length - 1]) : [];
  const request = { sync, entry, screens: captureSteps(steps, screens), clock: probe(symbols, "ticks") };
  const { readyAt, rows } = await service.trials(request);
  if (rows.length > steps.length) throw new Error("Unexpected tick samples.");
  const result = { source: "sync", readyAt };
  function pictures(indices) {
    if (!screens.length) return;
    if (indices.some((i) => !rows[i]?.pngBase64)) throw new Error("Incomplete tick screenshots.");
    result.screens = indices.map((step) => ({ step, ticks: rows[step].ticks, ...picture(images, rows[step]) }));
  }
  const observations = [];
  for (const [step, { expect: expected }] of steps.entries()) {
    if (!rows[step]) throw new Error("Incomplete tick samples.");
    const { ticks, frame } = rows[step];
    const variables = observed(steps[step], rows[step]);
    observations.push({ index: step, ticks, frame, observed: { variables } });
    const missed = variables.find(({ name, value }) => value !== expected[name]);
    if (missed) {
      const { name, value } = missed;
      pictures(step ? [step - 1, step] : [step]);
      return {
        ...result,
        ...failureContext(steps, rows, step, name, true),
        references: symbols.references(name),
        status: "failed",
        step,
        frame,
        ticks,
        problem: `After ${ticks} ticks expected ${name}=${expected[name]}, observed ${value}.`,
        expected,
        observed: { variables },
      };
    }
  }
  if (steps.some((step) => step.proof)) {
    const comparison = await compareTicks(service, request, steps, rows, observations);
    result.comparisons = comparison.comparisons;
    if (comparison.problem) {
      const {
        step: { index, frame, ticks, observed },
        problem,
        reference,
      } = comparison;
      if (images && reference.pngBase64)
        result.screens = [
          { control: true, ticks: reference.ticks, ...picture(images, reference) },
          { step: index, ticks, ...picture(images, rows[index]) },
        ];
      return { ...result, status: "failed", step: index, frame, ticks, observed, problem };
    }
  }
  const { ticks, frame } = rows.at(-1);
  pictures(screens);
  return { ...result, status: "passed", ticks, frame };
}
