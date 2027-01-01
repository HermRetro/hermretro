import { findSchema } from "./trial-plan.js";
import { screenLayout } from "./screen-layout.js";
import { z } from "zod";
import { MAX_CONTACT_SHEET_MAGNIFICATION } from "../graphics/contact-sheet.js";
import { EmulatorError } from "../emulator/emulator-errors.js";
import {
  pathSchema,
  identifier,
  imageLayoutSchema,
  liveStateSelectors,
  colorCorrectionOption,
  variableRecord,
} from "./schemas.js";
import {
  MAX_EMULATOR_INSPECTION_BYTES,
  MAX_EMULATOR_OAM_OBJECTS,
  MAX_EMULATOR_STEP_INPUTS,
  MAX_EMULATOR_STEP_SAMPLES,
  MAX_EMULATOR_FRAMES,
  MAX_EMULATOR_WATCH_STOPS,
} from "../emulator/emulator-limits.js";

// Use a fresh path schema here so the SDK keeps both paths inline in emulator_run.
export const recordingOptionsSchema = z
  .object({
    outputPath: pathSchema()
      .optional()
      .describe(
        "A new folder directly inside artifacts/playtests or artifacts/playtest-runs (the default is artifacts/playtests/session-<id>). It is removed once the game goes idle unless a check binds it, a kept result or accepted report names it, or it is archived.",
      ),
    sampleEveryFrames: z.number().int().min(1).max(3_600).optional(),
    recentFrameCount: z.number().int().min(1).max(64).optional().describe("Ignored."),
    maxBytes: z
      .number()
      .int()
      .min(65_536)
      .max(512 * 1024 * 1024)
      .optional(),
    maxFrames: z.number().int().min(1).max(216_000).optional(),
    maxWallTimeMs: z
      .number()
      .int()
      .min(1)
      .max(3_600_000)
      .optional()
      .describe(
        "The emulator's own execution time the recording may use, counted only while it runs frames: no deadline for the time between calls.",
      ),
  })
  .strict();

export const emulatorButton = z.enum(["a", "b", "up", "down", "left", "right", "start", "select"]);
/** V3 can read debug state at frame count 0. Other steps point to emulator_observe at that count. */
const frameCount = z.number().int().min(0).max(MAX_EMULATOR_FRAMES);
export const emulatorColorCorrection = colorCorrectionOption.describe(
  "Default none. chromatic approximates the device screen for color sessions only. Hashes always use native frames.",
);
const emulatorButtonSet = z
  .array(emulatorButton)
  .max(8)
  .refine((buttons) => new Set(buttons).size === buttons.length, "Buttons must be unique.");
const variableValue = z.number().int().min(-32768).max(65535);
export const expectedValues = variableRecord(identifier, variableValue);

const PLAYER_PIXELS = 2047;
const STOP_COMPARISONS = {
  scene: [],
  dialogue: [],
  variable: ["equals", "notEquals", "below", "above", "changes"],
  player: ["below", "above"],
};
function validateStepStop(stop, context) {
  const subjects = Object.keys(STOP_COMPARISONS).filter((key) => key in stop);
  const compared = STOP_COMPARISONS.variable.filter((key) => key in stop);
  const allowed = STOP_COMPARISONS[subjects[0]] ?? [];
  if (
    subjects.length !== 1 ||
    compared.length !== Math.min(allowed.length, 1) ||
    !compared.every((key) => allowed.includes(key))
  ) {
    context.addIssue({
      code: "custom",
      message:
        subjects.length === 1 && "variable" in stop
          ? "A variable wait takes one of equals, notEquals, below, above or changes:true."
          : "An until condition is {scene}, {dialogue:'shown'}, {variable, and one of equals, notEquals, below, above, changes:true} or {player:'x'|'y', and below or above}.",
    });
  } else if (stop.variable && stop[compared[0]] > 32767 && !stop.variable.endsWith(":u16")) {
    context.addIssue({
      code: "custom",
      message: "Comparisons above 32767 require a C uint16_t selector such as score:u16.",
    });
  } else if (stop.player !== undefined && !(stop[compared[0]] >= 0 && stop[compared[0]] <= PLAYER_PIXELS)) {
    context.addIssue({ code: "custom", message: `A player position is 0 to ${PLAYER_PIXELS} pixels.` });
  }
}
const stepStop = z
  .object({
    scene: identifier.optional(),
    dialogue: z.literal("shown").optional(),
    variable: identifier.optional(),
    player: z.enum(["x", "y"]).optional(),
    equals: variableValue.optional(),
    notEquals: variableValue.optional(),
    below: variableValue.optional(),
    above: variableValue.optional(),
    changes: z.literal(true).optional(),
  })
  .strict()
  .superRefine(validateStepStop);
const stepWatch = z
  .object({
    scene: z.literal(true).optional(),
    variableNames: z.array(identifier).min(1).max(16).optional(),
  })
  .strict()
  .refine((watch) => watch.scene || watch.variableNames, "Watch the scene, variables or both.");
// A single V3 frame at 6× costs less than eight frames at 4×.
// Validate before any live input. Searches and saved routes choose their own samples.
export function checkScale(scale, imageLayout, runtime, { sampleCount, inputs, route, savedRoute, find, trialPath }) {
  if (scale === undefined || scale <= 4) return;
  if (
    runtime !== 3 ||
    imageLayout === "contact-sheet" ||
    savedRoute ||
    find ||
    trialPath ||
    (sampleCount ?? route?.length ?? 1) > 1 ||
    (Array.isArray(inputs) && inputs.slice(0, -1).some((input) => input.sample))
  )
    throw new EmulatorError("Use scale 1–4, or 5–6 for one individual V3 frame. Nothing advanced.");
}

// The controller accepts different options for sprite objects and raw bytes.
// Check mixed V3 views before projecting onto the controller's request shape.
export function inspectionOptions(input, runtime) {
  const { view, region, offset, length, bank, limit, visibleOnly, includeScanlineSummary } = input;
  if (view === "oam") {
    if (runtime === 3 && ((region !== undefined && region !== "oam") || length !== undefined || bank !== undefined))
      throw new EmulatorError(
        "For raw OAM bytes use view:memory, region:oam, offset and length. For sprites use view:oam.",
      );
    return {
      view,
      ...(runtime === 3 && offset !== undefined && { offset }),
      ...(visibleOnly !== undefined && { visibleOnly }),
      ...(limit !== undefined && { limit }),
      ...(includeScanlineSummary !== undefined && { includeScanlineSummary }),
    };
  }
  if (runtime === 3) {
    if (visibleOnly !== undefined || includeScanlineSummary !== undefined)
      throw new EmulatorError("Use visibleOnly and includeScanlineSummary with view:oam, or omit them for raw bytes.");
    if (limit !== undefined && limit !== length)
      throw new EmulatorError("For a byte range use length alone. Remove the conflicting limit.");
    if ((offset >= 0xff00 && offset < 0xff80) || offset === 0xffff)
      throw new EmulatorError(
        "Hardware registers are outside HRAM (0xff80–0xfffe). Inspect a game variable that stores the register value.",
      );
  }
  if (region === undefined || offset === undefined || length === undefined)
    throw new EmulatorError("Memory inspection requires a named region, offset, and bounded byte length.");
  return { view, region, offset, length, ...(bank !== undefined && { bank }) };
}

export const frameScale = z.number().int().min(1).max(MAX_CONTACT_SHEET_MAGNIFICATION).optional();

const emulatorImageOptions = {
  includeImages: z.boolean().optional(),
  imageLayout: imageLayoutSchema.optional(),
  scale: frameScale.describe("Scale images 1–4×. V3 supports up to 6× for one individual frame."),
  colorCorrection: emulatorColorCorrection.optional(),
  detail: z
    .enum(["compact", "full"])
    .optional()
    .describe(
      "Default compact includes frame, buttons, sample frames and successful recordingSpan indices. Full adds ROM, clock, runtime, recording paths, hashes, pins and sheet layout.",
    ),
};
export const emulatorSchemas = {
  emulatorStep: z
    .object({
      buttons: emulatorButtonSet
        .optional()
        .describe("With frames, for one held set: the complete set of held buttons; [] is neutral."),
      frames: frameCount
        .optional()
        .describe(
          "With buttons: native frames to advance, at least 1. To look without advancing, use emulator_observe.",
        ),
      sampleCount: z
        .number()
        .int()
        .min(0)
        .max(MAX_EMULATOR_STEP_SAMPLES)
        .optional()
        .describe(
          "With buttons and frames: evenly spaced samples ending on the last frame, at least 1; defaults to 1. For no images, set includeImages:false.",
        ),
      inputs: z
        .array(
          z
            .object({
              buttons: emulatorButtonSet.describe("The complete set of held buttons for this input; [] is neutral."),
              frames: frameCount.describe("Native frames to hold this set, at least 1."),
              sample: z
                .boolean()
                .optional()
                .describe("Also sample this input's last frame; the last input is always sampled."),
            })
            .strict(),
        )
        .max(MAX_EMULATOR_STEP_INPUTS)
        .or(
          z
            .string()
            .min(1)
            .max(4096)
            .describe('Also accepts "a:2 -:8 right+b:20". Each set replaces held buttons. - releases all.'),
        )
        .optional()
        .describe("Ordered sequence instead of top-level buttons and frames. Use a neutral input between presses."),
      feedback: z
        .literal(true)
        .optional()
        .describe("V3 live inputs. Report screen changes and audio activity for the step or each route leg."),
      find: findSchema
        .optional()
        .describe(
          "HermRetro: search a copy, play only found inputs live. Optional expect checks final globals. No other inputs.",
        ),
      trialPath: z
        .string()
        .regex(/^[a-f0-9]{12}$/)
        .optional()
        .describe("HermRetro: play the latest found exploration.trialPath from the unchanged live position."),
      savedRoute: z
        .string()
        .regex(/^[A-Za-z][A-Za-z0-9_-]{0,31}$/)
        .optional()
        .describe("HermRetro: play a play-routes.json route from the current frame instead of other inputs."),
      route: z
        .array(
          z
            .object({
              inputs: z
                .array(z.object({ buttons: emulatorButtonSet, frames: frameCount }).strict())
                .min(1)
                .max(MAX_EMULATOR_STEP_INPUTS)
                .or(z.string().min(1).max(4096).describe('Same syntax as inputs, e.g. "a:2 -:8".')),
              until: stepStop.optional(),
              expect: z
                .object({
                  scene: identifier.optional(),
                  variables: expectedValues.optional(),
                })
                .strict()
                .optional(),
            })
            .strict(),
        )
        .min(1)
        .max(16)
        .optional()
        .describe(
          "Instead of other inputs, debug, until or watch. Sample each step. GB Studio source mode: stop each step early on its until condition, then verify its ending scene and up to 8 variables. A miss stops the route. 64 inputs and 3600 frames total.",
        ),
      debug: z
        .object({
          ...liveStateSelectors,
          variableNames: liveStateSelectors.variableNames.describe(
            "Authored variable names or symbols, matched as emulator_debug matches them. Only the variables named here or in variableIds are reported.",
          ),
        })
        .strict()
        .optional()
        .describe(
          "GB Studio final frame. {} returns live player, UI, scripts and scene. Optionally select actors and variables or omit scene. A debug refusal does not undo the step. Check session.status for loss.",
        ),
      until: z
        .array(stepStop)
        .min(1)
        .max(MAX_EMULATOR_WATCH_STOPS)
        .optional()
        .describe(
          "GB Studio only. Stop and sample on the first newly true condition, skipping remaining inputs. stopped gives index and frame. Choose scene (changes, name or symbol), dialogue:'shown', variable (name or symbol with equals, notEquals, below, above or changes:true), or player (x or y with below or above, 0–2047 pixels).",
        ),
      watch: stepWatch
        .optional()
        .describe(
          "GB Studio only. Report scene starts and/or named variable changes with frame numbers. First 32 events, then eventsTruncated:true.",
        ),
      ...emulatorImageOptions,
    })
    .strict(),
  emulatorObserve: z.object({ ...emulatorImageOptions, layout: screenLayout.optional() }).strict(),
  emulatorInspect: z
    .object({
      view: z
        .enum(["oam", "memory", "vram", "symbols", "screen"])
        .describe("oam reads hardware sprite objects; memory and vram read a bounded byte range."),
      rect: z
        .array(z.number().int().min(0).max(160))
        .length(4)
        .optional()
        .describe(
          "V3 screen pixels [x,y,width,height] inside 160×144. Repeat with rect:next for remaining rows. Omit for density and top colors.",
        ),
      visibleOnly: z.boolean().optional().describe("oam only: filter out objects not visible on screen."),
      limit: z
        .number()
        .int()
        .min(1)
        .max(MAX_EMULATOR_OAM_OBJECTS)
        .optional()
        .describe("Limit OAM entries, symbol results or top screen colors."),
      includeScanlineSummary: z
        .boolean()
        .optional()
        .describe(
          "oam only: include peak sprite count, peak scanlines, and the count of scanlines over the hardware limit.",
        ),
      region: z
        .enum(["vram", "wram", "oam", "hram"])
        .optional()
        .describe("Required for memory and vram; the vram view requires region vram."),
      offset: z
        .number()
        .int()
        .min(0)
        .max(65_535)
        .optional()
        .describe(
          "Required for memory and vram: zero-based byte offset within the region, not an absolute CPU address.",
        ),
      length: z
        .number()
        .int()
        .min(1)
        .max(MAX_EMULATOR_INSPECTION_BYTES)
        .optional()
        .describe("Required for memory and vram: byte count; the full range must fit within the region."),
      bank: z
        .number()
        .int()
        .min(0)
        .max(7)
        .optional()
        .describe(
          "memory/vram only: optional for VRAM (0–1) or WRAM (0–7). A banked WRAM range must fit within 4 KiB.",
        ),
      symbol: z
        .string()
        .regex(/^[A-Za-z_][A-Za-z0-9_]{0,99}$/)
        .optional()
        .describe(
          "memory only, a game written in C: the C variable of this name, in place of region, offset and bank, while the emulator runs the selected game's last build. length is 1 to 256 bytes, and 1 or 2 also gives value (unsigned, little-endian). Work RAM, high RAM or cartridge RAM only, not a banked symbol.",
        ),
    })
    .strict(),
};
