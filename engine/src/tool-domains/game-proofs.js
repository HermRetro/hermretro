// A comparison belongs to a single fixed route. Both copies start at boot.
// Only the positive route can be recorded for delivery.
import { sha256Hex } from "../shared/bytes.js";
import { PNG } from "pngjs";
import { z } from "zod";
import { EMULATOR_BUTTONS, MAX_V3_CHECK_STEPS } from "../emulator/emulator-limits.js";
import { expandInputs, playedSteps } from "./input-sequence.js";

const pixel = z.number().int().min(0).max(160);
const box = z.tuple([pixel, pixel, pixel.min(1), pixel.min(1)]).refine(([x, y, w, h]) => x + w <= 160 && y + h <= 144);
const count = z
  .number()
  .int()
  .min(0)
  .max(160 * 144);
export const proofSchema = z.union([
  z
    .object({
      without: z.enum(EMULATOR_BUTTONS),
      field: z.string().min(1).max(80).optional(),
      region: box.optional(),
      minimum: count.min(1).optional(),
      audio: z.literal(true).optional(),
    })
    .strict(),
  z
    .object({
      nonblank: z.literal(true),
      region: box,
      mask: z
        .array(
          z
            .string()
            .min(1)
            .max(160)
            .regex(/^[01]+$/),
        )
        .min(1)
        .max(8)
        .optional(),
      minimum: count.min(1).default(1),
      changedFrom: z
        .number()
        .int()
        .min(0)
        .max(MAX_V3_CHECK_STEPS - 2)
        .optional(),
    })
    .strict(),
  z
    .object({
      sameAs: z
        .number()
        .int()
        .min(0)
        .max(MAX_V3_CHECK_STEPS - 2),
      pixelsOnly: z.literal(true).optional(),
      region: box.default([0, 0, 160, 144]),
      ignore: z.array(box).max(8).default([]),
      tolerance: count.default(0),
    })
    .strict(),
]);

function* positions({ region: [x, y, w, h], ignore = [] }) {
  for (let j = y; j < y + h; ++j)
    for (let i = x; i < x + w; ++i)
      if (!ignore.some(([l, t, width, height]) => i >= l && i < l + width && j >= t && j < t + height))
        yield j * 160 + i;
}

export function proofFrames(name, steps, frames) {
  let prefix = 0,
    extra = 0;
  for (const [index, { proof, inputs, expect }] of steps.entries()) {
    prefix += frames(inputs);
    if (!proof) continue;
    const label = name + " step " + index;
    if (proof.without) {
      if (!expandInputs({ inputs }).inputs.some(({ buttons }) => buttons.includes(proof.without)))
        throw new Error(label + " does not press " + proof.without);
      if (proof.field && !Object.hasOwn(expect, proof.field)) throw new Error(label + " needs that expected field.");
      if (proof.region ? proof.minimum > proof.region[2] * proof.region[3] : proof.minimum !== undefined)
        throw new Error(label + " needs a valid changed pixel count and region.");
      extra += prefix;
    } else if (proof.nonblank) {
      if (proof.mask) {
        const [, , width, height] = proof.region;
        if (proof.mask.length !== height || proof.mask.some((line) => line.length !== width))
          throw new Error(label + " needs a mask matching the region width and height.");
        if (new Set(proof.mask.join("")).size !== 2)
          throw new Error(label + " needs both ink and background in the mask.");
      }
      if (proof.minimum >= proof.region[2] * proof.region[3])
        throw new Error(label + " needs room for the background and the minimum visible pixels.");
      if (proof.changedFrom !== undefined && proof.changedFrom >= index)
        throw new Error(label + " needs an earlier step to compare.");
    } else {
      if (proof.sameAs >= index || proof.tolerance >= [...positions(proof)].length)
        throw new Error(label + " needs an earlier step and enough unmasked pixels.");
      const before = steps[proof.sameAs].expect;
      if (!proof.pixelsOnly && !Object.entries(before).every(([k, v]) => Object.hasOwn(expect, k) && expect[k] === v))
        throw new Error(label + " must reassert the earlier fields.");
    }
  }
  return prefix + extra;
}

function pixels(sample, area) {
  const { width, height, data } = PNG.sync.read(Buffer.from(sample.pngBase64, "base64"));
  if (width !== 160 || height !== 144) throw new Error("A comparison needs native 160 by 144 frames.");
  const bytes = Buffer.alloc(area.region[2] * area.region[3] * 4);
  let offset = 0;
  for (const i of positions(area)) {
    bytes.writeUInt32LE(data.readUInt32LE(4 * i), offset);
    offset += 4;
  }
  return bytes.subarray(0, offset);
}

function differentPixels(actual, before) {
  let different = 0;
  for (let i = 0; i < actual.length; i += 4) if (actual.readUInt32LE(i) !== before.readUInt32LE(i)) ++different;
  return different;
}

// Compare the finished frame, including occlusion. Neither palette index nor
// RGB brightness is stable between color and monochrome games.
function checkMask(actual, { mask, region: [x, y, width] }, summary) {
  const colors = [];
  let pixel = 0;
  for (const line of mask) {
    for (const bit of line) {
      const color = actual.readUInt32LE(pixel * 4);
      colors[bit] ??= color;
      if (color !== colors[bit] || colors[0] === colors[1]) {
        const left = x + (pixel % width);
        const top = y + Math.floor(pixel / width);
        return `Display mismatch at (${left},${top}). Check the text, font, tile order and overlapping sprites.`;
      }
      ++pixel;
    }
  }
  summary.matchedPixels = pixel;
}

// A solid flash can change every pixel without drawing a score or an ending.
// Count pixels outside the most frequent color without assuming a palette.
function checkPanel(proof, sample, reference, receipt, summary) {
  const actual = pixels(sample, proof);
  const colors = new Map();
  let dominant = 0;
  for (let i = 0; i < actual.length; i += 4) {
    const color = actual.readUInt32LE(i);
    const n = (colors.get(color) ?? 0) + 1;
    colors.set(color, n);
    dominant = Math.max(dominant, n);
  }
  summary.nonblank = actual.length / 4 - dominant;
  if (summary.nonblank < proof.minimum)
    return `Only ${summary.nonblank} pixels differ from the dominant color. Need ${proof.minimum}. Check the panel area and draw timing.`;
  if (proof.mask) {
    const problem = checkMask(actual, proof, summary);
    if (problem) return problem;
  }
  if (proof.changedFrom !== undefined) {
    const before = pixels(reference, proof);
    summary.changedFrom = proof.changedFrom;
    summary.pixels = differentPixels(actual, before);
    if (summary.pixels < proof.minimum)
      return `Only ${summary.pixels} pixels changed since step ${proof.changedFrom}. Need ${proof.minimum}. Check the display update.`;
    receipt.baseline = {
      index: proof.changedFrom,
      frame: reference.frame,
      region: proof.region,
      image: sha256Hex(before),
    };
  }
  receipt.region = proof.region;
  receipt.image = sha256Hex(actual);
}

function compareAudio(step, other, summary) {
  const a = step.audioProof,
    b = other.audioProof;
  const frames = step.frame - step.startFrame;
  if (!a || !b || a.frames !== frames || b.frames !== frames)
    throw new Error("Incomplete PCM evidence. Check sound emulation and replay this step.");
  summary.signalFrames = a.signalFrames;
  summary.controlSignalFrames = b.signalFrames;
  if (a.firstSignal !== null) summary.firstSignal = a.firstSignal;
  if (!a.signalFrames) return "No changing audio samples. Check mixer power, channel routing and timing.";
  if (a.pcmSha256 === b.pcmSha256)
    return "The same audio played without the button. Check the effect trigger and mixer.";
}

export function omitButton(inputs, omit) {
  return inputs.map((item) => ({ ...item, buttons: item.buttons.filter((key) => key !== omit) }));
}

async function alternate(steps, index, boot, signal) {
  const { service, symbols } = await boot();
  const omit = steps[index].proof.without;
  let result;
  for (let n = 0; n <= index; ++n) {
    const { inputs, proof } = steps[n];
    const run = expandInputs({ inputs });
    if (n === index) {
      if (!run.inputs.some(({ buttons }) => buttons.includes(omit)))
        throw new Error(`Step ${index} stopped before pressing ${omit}. Move the press before the transition.`);
      run.inputs = omitButton(run.inputs, omit);
    }
    result = await service.playStep(run, signal, undefined, proof?.audio ? { audioProof: true } : undefined);
  }
  const { variables } = await symbols.read(service, Object.keys(steps[index].expect));
  return { sample: result.samples.at(-1), audioProof: result.audioProof, variables };
}

function compareStep(proof, step, sample, other, receipt, summary) {
  if (proof.nonblank) return checkPanel(proof, sample, other.sample, receipt, summary);
  const omit = proof.without;
  if (omit) {
    const clock = step.ticks === undefined ? "frame" : "ticks";
    if (other.sample[clock] !== step[clock])
      throw new Error("Control replay ended at a different " + (clock === "ticks" ? "game tick." : "frame."));
    const expected = step.observed.variables;
    const changed = expected.find(
      ({ name, value }) =>
        (!proof.field || name === proof.field) && other.variables.some((v) => v.name === name && v.value !== value),
    );
    const variable = proof.field ?? changed?.name;
    if (!changed) return "The same expectation passed without " + omit + ". Check a field changed by this input.";
    summary.field = variable;
    summary.without = omit;
  } else {
    summary.sameAs = proof.sameAs;
    if (proof.pixelsOnly) summary.pixelsOnly = true;
  }
  if (proof.region) {
    const actual = pixels(sample, proof),
      before = pixels(other.sample, proof);
    const different = differentPixels(actual, before);
    summary.pixels = different;
    if (omit && different < (proof.minimum ?? 1))
      return "Only " + different + " pixels changed without " + omit + ". Check the region and wait for the draw.";
    if (!omit && different > proof.tolerance)
      return different + " pixels differ from step " + proof.sameAs + ". Check reset logic or mask moving decoration.";
    receipt.region = proof.region;
    receipt.ignore = proof.ignore;
    receipt.image = sha256Hex(actual);
  }
  if (proof.audio) {
    const problem = compareAudio(step, other, summary);
    if (problem) return problem;
    receipt.pcm = step.audioProof.pcmSha256;
  }
}

// The temporary controls and decoded pictures are discarded after this route.
// Retain only the expected fingerprints for the exact-ROM delivery pass.
export class ProofRun {
  constructor(steps) {
    this.steps = steps;
    this.controls = new Map();
    this.audioSteps = new Set(steps.flatMap(({ proof }, i) => (proof?.audio ? [i] : [])));
    this.receipts = [];
  }

  async prepare(boot, signal, reached, completed) {
    const steps = playedSteps(this.steps, reached);
    return this.controlsFrom((i) => alternate(steps, i, boot, signal), completed);
  }

  async controlsFrom(run, completed = this.steps.length) {
    for (const [i, { proof }] of this.steps.entries()) {
      if (i >= completed) break;
      if (proof?.without) this.controls.set(i, await run(i));
    }
  }

  compare(rows, samples) {
    const comparisons = [];
    for (const step of rows) {
      const i = step.index,
        proof = this.steps[i].proof;
      if (!proof || step.problem) continue;
      const other = this.controls.get(i) ?? { sample: samples[proof.sameAs ?? proof.changedFrom] };
      const summary = { step: i, frame: step.frame },
        receipt = { index: i, frame: step.frame };
      if (step.ticks !== undefined) summary.ticks = step.ticks;
      const problem = compareStep(proof, step, samples[i], other, receipt, summary);
      comparisons.push(summary);
      if (problem) return { comparisons, problem, step, reference: other.sample };
      const { baseline, ...current } = receipt;
      if (baseline) this.receipts.push(baseline);
      this.receipts.push(current);
    }
    return { comparisons };
  }
}

export function verifyPresentation(receipts, steps, samples) {
  for (const receipt of receipts) {
    const i = receipt.index;
    const message = "Delivery step " + i + " differs from the passing build. Check ";
    if (receipt.frame !== steps[i]?.frame) return message + "input timing.";
    if (receipt.image && receipt.image !== sha256Hex(pixels(samples[i], receipt)))
      return message + "the displayed pixels.";
    if (receipt.pcm && receipt.pcm !== steps[i].audioProof?.pcmSha256) return message + "the mixer output.";
  }
}
