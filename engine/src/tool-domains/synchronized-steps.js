// Only the fixed-bank routine in this build can supply the end-of-tick
// boundary. No hook address, RAM data or emulator state comes from a recipe.
import { stepInputs } from "../emulator/emulator-validation.js";
import { expandInputs } from "./input-sequence.js";
import { failureContext } from "./check-failure.js";
import { picture } from "./check-screens.js";

function probe(symbols, name) {
  const { address, length, signed } = symbols.variable(name);
  return { address, length, signed };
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
  const { readyAt, rows } = await service.trials({ sync, entry, screens, clock: probe(symbols, "ticks") });
  if (rows.length > steps.length) throw new Error("Unexpected tick samples.");
  const result = { source: "sync", readyAt };
  function pictures(indices) {
    if (!screens.length) return;
    if (indices.some((i) => !rows[i]?.pngBase64)) throw new Error("Incomplete tick screenshots.");
    result.screens = indices.map((step) => ({ step, ticks: rows[step].ticks, ...picture(images, rows[step]) }));
  }
  for (const [step, { expect: expected }] of steps.entries()) {
    if (!rows[step]) throw new Error("Incomplete tick samples.");
    const { values, ticks, frame } = rows[step];
    const names = Object.keys(expected);
    if (values.length !== names.length) throw new Error("Incomplete tick values.");
    const variables = names.map((name, i) => ({ name, value: values[i] }));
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
  const { ticks, frame } = rows.at(-1);
  pictures(screens);
  return { ...result, status: "passed", ticks, frame };
}
