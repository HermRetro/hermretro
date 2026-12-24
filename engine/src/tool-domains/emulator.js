import { spriteFrame, stepProbes, runGame, tryInput } from "./play-feedback.js";
import { checkLayout } from "./screen-layout.js";
import { savedSteps } from "./saved-routes.js";
import { playStep, stepReport } from "./emulator-route.js";
import { z } from "zod";
import { utf16Max } from "../zod-validation.js";
import { displayPng, renderContactSheetPng } from "../graphics/contact-sheet.js";
import { runSceneTest } from "../build/scene-test.js";
import { emptyInput, identifier, pathSchema } from "./schemas.js";
import { registerTrials } from "./trials.js";
import { registerInputTest } from "./input-test.js";
import { emulatorSchemas, emulatorColorCorrection } from "./emulator-schemas.js";
import { changeSession, closeSession, readOnly, replaceSession } from "./annotations.js";
import { EmulatorError } from "../emulator/emulator-errors.js";
import { MAX_EMULATOR_BRANCH_ID_LENGTH, MAX_EMULATOR_OUTCOME_REASON_LENGTH } from "../emulator/emulator-limits.js";
import { utf16Prefix } from "../shared/values.js";
import { replayVerdict } from "./replay-verdict.js";
import { readCSymbol } from "../debug/c-symbols.js";

// Two instances: the SDK writes a schema used twice in a tool as a $ref, and the pinned contract has each in full.
const boundedPath = pathSchema();
const recordingPath = pathSchema();
const recordingOptionsSchema = z
  .object({
    outputPath: recordingPath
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
const MAX_REPLAY_EXPECTED_VARIABLES = 8;
const replayExpectSchema = z
  .object({
    frames: z
      .enum(["match", "ignore"])
      .optional()
      .describe(
        "match (default): a frame that differs from the recording fails; ignore: only state and audio decide (replay with onDivergence:'continue').",
      ),
    audio: z
      .object({
        frames: z.number().int().min(1).max(120),
        minFrames: z.number().int().min(1).max(120).optional(),
        channel: z.enum(["pulse1", "pulse2", "wave", "noise"]).optional(),
      })
      .strict()
      .optional()
      .describe(
        "Require changing mixed PCM in minFrames (default 1) of the last frames, optionally while channel is active. Does not judge quality.",
      ),
    scene: utf16Max(z.string().trim().min(1), 256)
      .optional()
      .describe("The scene's name or symbol where the replay ends, read in source debug mode."),
    variables: z
      .record(utf16Max(z.string().trim().min(1), 256), z.number().int().min(-32_768).max(65_535))
      .optional()
      .describe(
        `Up to ${MAX_REPLAY_EXPECTED_VARIABLES} variable names or symbols and their values where the replay ends, read in source debug mode.`,
      ),
  })
  .strict();
const initialFrameCount = z.number().int().min(0).max(3600);
/** Said in a step's result when the emulator stopped during its debug read, so the step never reads as a plain success. */
function lostSession(observation) {
  const recorded = observation.recordingSpan !== undefined;
  return {
    status: "lost",
    recording: recorded ? "interrupted" : "none",
    recovery: recorded
      ? "The recording kept this step's inputs (recordingSpan) and ends interrupted: emulator_recording status reads it. emulator_run starts a new session."
      : "emulator_run starts a new session.",
  };
}

export function registerEmulatorTools(server, context) {
  const { emulator, toolResult, errorResult, safely, selectedProject } = context;
  async function readSymbol({ view, symbol, region, offset, bank, length }) {
    if (
      view !== "memory" ||
      region !== undefined ||
      offset !== undefined ||
      bank !== undefined ||
      length === undefined
    ) {
      throw new Error("A read by symbol is the memory view with symbol and length, and no region, offset or bank.");
    }
    return readCSymbol(emulator.service, await selectedProject(), symbol, length);
  }
  server.registerTool(
    "emulator_run",
    {
      title: "Run an actual GB/GBC ROM",
      description:
        "Start or reuse a ROM in the headless PyBoy test emulator. No browser or device required. For missing PyBoy see setup. Unchanged ROMs keep frame and buttons unless restarted. recording starts a clean boot. Use emulator_step to play and emulator_observe to look. Source debug needs this session's matching rom_build artifacts.",
      inputSchema: z
        .object({
          romPath: boundedPath
            .optional()
            .describe("Use the exact cartridge path returned by rom_build or rom_inspect."),
          testStart: z
            .object({
              sceneId: identifier,
              x: z.number().int().min(0).max(255),
              y: z.number().int().min(0).max(255),
            })
            .strict()
            .optional()
            .describe(
              "Instead of romPath, build and boot a temporary scene at tile x,y. No recording or source debug. Leaves the real start and release ROM intact.",
            ),
          cgb: z
            .boolean()
            .optional()
            .describe(
              "On a fresh boot, omit to follow the cartridge default; false forces monochrome DMG, true requests color hardware.",
            ),
          tryInput,
          initialFrames: initialFrameCount
            .optional()
            .describe(
              "Frames to advance on a fresh boot only; defaults to 120. Reusing a running ROM does not advance it.",
            ),
          restart: z
            .boolean()
            .optional()
            .describe(
              "Set true for an intentional fresh boot; otherwise an unchanged ROM reuses its current frame and inputs.",
            ),
          recording: z
            .union([z.literal(false), recordingOptionsSchema])
            .optional()
            .describe(
              "Use an options object (including {}) for a fresh recorded boot; omit or use false to leave recording off for a new boot.",
            ),
          debugMode: z
            .enum(["rom", "source"])
            .optional()
            .describe(
              "Omit for source when rom_build captured debug artifacts for this exact cartridge in this session, else rom; source requires them; rom turns source debugging off.",
            ),
        })
        .strict(),
      annotations: replaceSession,
    },
    async (input, extra) =>
      safely(() => {
        if (input.testStart) {
          return emulator.perform(
            (signal) => context.runProjectArtifact((project) => runSceneTest(project, emulator, input, signal)),
            extra.signal,
          );
        }
        if (!input.romPath) throw new Error("Provide the exact romPath returned by the build.");
        return emulator.perform((signal) => runGame(emulator, selectedProject, input, signal), extra.signal);
      }),
  );
  server.registerTool(
    "emulator_replay",
    {
      title: "Replay a recorded attempt on a ROM",
      description:
        "Replay recorded inputs on a ROM and compare frames after a rebuild. Older recordings may cover retained frames only. Stops at first difference unless onDivergence is continue. Limit with toActionIndex. Starting finalizes any active recording and replaces the session (see replay.endedSession). Refusal leaves it intact. Continue with emulator_step at the final frame with last buttons held. Records a new attempt unless recording:false. RTC is best effort. Returns expected (if retained), actual divergence and end images. Use expect for a verdict (needs-review if unreadable) and finishRecording to save that outcome atomically.",
      inputSchema: z
        .object({
          romPath: boundedPath.describe(
            "The ROM to replay on: the exact cartridge path returned by rom_build or rom_inspect.",
          ),
          recordingPath: boundedPath
            .optional()
            .describe(
              "The recorded attempt to replay; defaults to the source of a replay that stopped before the end of its route, else the current or most recent recording.",
            ),
          sessionId: z
            .string()
            .regex(/^[0-9a-f]{32}$/u)
            .optional()
            .describe(
              "The attempt's sessionId: the replay is refused, leaving the current session running, when recordingPath holds another attempt.",
            ),
          branchId: utf16Max(z.string(), MAX_EMULATOR_BRANCH_ID_LENGTH)
            .regex(/^branch-[0-9]{4,}$/u)
            .optional()
            .describe("The attempt's branch to replay; defaults to its current branch."),
          toActionIndex: z
            .number()
            .int()
            .min(0)
            .max(Number.MAX_SAFE_INTEGER)
            .optional()
            .describe(
              "Replay the attempt's actions up to and including this index, such as a recordingSpan's toActionIndex; defaults to all of them.",
            ),
          onDivergence: z
            .enum(["stop", "continue"])
            .optional()
            .describe(
              "stop (default) ends the replay at the first frame that differs; continue plays every input anyway.",
            ),
          recording: z
            .union([z.literal(false), recordingOptionsSchema])
            .optional()
            .describe(
              "The replay is recorded with the source attempt's limits; an options object overrides them; false records nothing.",
            ),
          expect: replayExpectSchema
            .optional()
            .describe("What the replay must end in; the result's verdict judges it."),
          finishRecording: z
            .boolean()
            .optional()
            .describe(
              "true stops the replay's recording where it ended, with the verdict as its outcome; needs a recorded replay.",
            ),
          debugMode: z
            .enum(["rom", "source"])
            .optional()
            .describe(
              "Omit for source when rom_build captured debug artifacts for this exact cartridge in this session, else rom; source requires them; rom turns source debugging off.",
            ),
          includeImages: z.boolean().optional().describe("Set false to receive the report without images."),
          scale: z
            .number()
            .int()
            .min(1)
            .max(4)
            .optional()
            .describe("Enlarge returned images 1–4× with square pixels; image hashes stay those of the native frames."),
          colorCorrection: emulatorColorCorrection.optional(),
        })
        .strict(),
      annotations: replaceSession,
    },
    async (
      { romPath, debugMode, includeImages = true, scale, colorCorrection, expect, finishRecording = false, ...options },
      extra,
    ) => {
      try {
        if (finishRecording && options.recording === false)
          throw new EmulatorError("finishRecording stops the replay's recording; leave recording on");
        if (
          expect?.frames === "ignore" &&
          expect.scene === undefined &&
          expect.variables === undefined &&
          expect.audio === undefined
        )
          throw new EmulatorError("expect checks nothing: give variables or audio, or leave frames as match");
        if (
          expect?.variables !== undefined &&
          !(
            Object.keys(expect.variables).length >= 1 &&
            Object.keys(expect.variables).length <= MAX_REPLAY_EXPECTED_VARIABLES
          )
        )
          throw new EmulatorError(`expect.variables names 1 to ${MAX_REPLAY_EXPECTED_VARIABLES} variables`);
        return await emulator.perform(async (signal) => {
          if (expect?.audio) {
            if (expect.audio.minFrames > expect.audio.frames)
              throw new EmulatorError("audio.minFrames exceeds audio.frames");
            options.audioFrames = expect.audio.frames;
          }
          if (extra._meta?.["hermretro/playtests"] === true) options.monitor = true;
          const replayed = await emulator.replay(romPath, options, debugMode, signal);
          const colors = frameColors(replayed, colorCorrection);
          const verdict =
            expect === undefined && !finishRecording ? undefined : await replayVerdict(context, replayed, expect ?? {});
          let recording =
            replayed.recording === undefined
              ? undefined
              : {
                  recordingPath: replayed.recording.recordingPath,
                  sessionId: replayed.recording.sessionId,
                  branchId: replayed.recording.branchId,
                };
          if (finishRecording && recording !== undefined) {
            const reason = utf16Prefix(
              [...verdict.problems, ...(verdict.unreadable === undefined ? [] : [verdict.unreadable])].join(" "),
              MAX_EMULATOR_OUTCOME_REASON_LENGTH,
            );
            try {
              const stopped = await emulator.service.recordingStop({
                outcome: verdict.outcome,
                ...(reason ? { reason } : {}),
              });
              recording = { ...recording, status: stopped.status, outcome: stopped.outcome };
            } catch (error) {
              recording = { ...recording, finishError: error instanceof Error ? error.message : String(error) };
            }
          }
          const risk = spriteFrame(replayed.monitor, includeImages);
          const result = toolResult({
            romSha256: replayed.romSha256,
            frame: replayed.frame,
            activeButtons: replayed.activeButtons,
            debugMode: replayed.debugMode,
            ...(replayed.sourceDebug === undefined ? {} : { sourceDebug: replayed.sourceDebug }),
            replay: replayed.replay,
            ...(replayed.monitor && { monitor: { steps: [replayed.monitor], romSha256: replayed.romSha256 } }),
            ...(verdict === undefined ? {} : { verdict }),
            ...(recording === undefined ? {} : { recording }),
            images: replayed.samples.map(({ role, frame, sha256 }) => ({ role, frame, sha256 })),
            imageDelivery: {
              status: includeImages ? "available" : "omitted",
              ...(includeImages && scale !== undefined ? { scale } : {}),
              ...(includeImages && colorCorrection !== undefined ? { colorCorrection: colors } : {}),
            },
          });
          if (risk) result._meta = { ...result._meta, spriteFrame: risk };
          if (includeImages) {
            for (const sample of replayed.samples)
              result.content.push({
                type: "image",
                data: framePng(sample, colors, scale).toString("base64"),
                mimeType: "image/png",
              });
          }
          return result;
        }, extra.signal);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
  function compactObservation(observation) {
    return {
      frame: observation.frame,
      startFrame: observation.startFrame,
      advancedFrames: observation.advancedFrames,
      activeButtons: observation.activeButtons,
      sampledButtons: observation.sampledButtons,
      samples: observation.samples.map(({ frame, inputIndex }) => ({
        frame,
        ...(inputIndex === undefined ? {} : { inputIndex }),
      })),
      ...(observation.recordingSpan === undefined ? {} : { recordingSpan: compactSpan(observation.recordingSpan) }),
    };
  }
  function compactSpan({ sessionId, branchId, fromActionIndex, toActionIndex, emptyInterval }) {
    return { sessionId, branchId, fromActionIndex, toActionIndex, ...(emptyInterval ? { emptyInterval } : {}) };
  }
  function frameColors(observation, colorCorrection) {
    return colorCorrection === "chromatic" && observation.cgb === true ? "chromatic" : "none";
  }
  function framePng(sample, colors, scale) {
    return displayPng(Buffer.from(sample.pngBase64, "base64"), { colorCorrection: colors, magnification: scale ?? 1 });
  }
  function observationImages(observation, imageLayout, scale, colors, signal) {
    try {
      if (imageLayout !== "contact-sheet") {
        return { pngs: observation.samples.map((sample) => framePng(sample, colors, scale)) };
      }
      const { png, ...sheet } = renderContactSheetPng({
        signal,
        ...(scale === undefined ? {} : { magnification: scale }),
        colorCorrection: colors,
        title: "RUNTIME SAMPLES / GAPS NOT SHOWN",
        subtitle: `FRAMES ${observation.startFrame}-${observation.frame} / ${observation.samples.length} SAMPLES / NO EXTRA STEPS`,
        images: observation.samples.map((sample) => ({
          png: Buffer.from(sample.pngBase64, "base64"),
          sha256: sample.sha256,
          label: `FRAME ${sample.frame}`,
          caption: `INPUT ${sample.sampledButtons.length ? sample.sampledButtons.join(" + ") : "NONE"}`,
        })),
      });
      return { pngs: [png], sheet };
    } catch (cause) {
      const error = new EmulatorError(
        `Image delivery failed: ${cause instanceof Error ? cause.message : "unknown composition failure"}. Recover with observe or recorded review, not another step.`,
        { cause },
      );
      error.execution = observation.execution ?? {
        status: "completed",
        startFrame: observation.startFrame,
        frame: observation.frame,
        advancedFrames: observation.advancedFrames,
        appliedButtons: observation.appliedButtons,
        sampledButtons: observation.sampledButtons,
      };
      error.imageDelivery = {
        status: "failed",
        recovery:
          "Use emulator_observe or emulator_review with individual native images. Do not repeat delivered input.",
      };
      throw error;
    }
  }
  // The sheet's labels already name each tile's frame and input, so the compact result says only that it came.
  function contactSheetResult(observation, sheet, detail) {
    if (sheet === undefined) return { status: "omitted", reason: "includeImages:false" };
    if (detail !== "full") return { status: "available" };
    return {
      status: "available",
      provenance: "emulator-sample-contact-sheet",
      ...sheet,
      sampleIndices: observation.samples.map((_, index) => index),
      extraFramesAdvanced: 0,
    };
  }
  function observationResult(
    observation,
    {
      includeImages = true,
      imageLayout = "individual",
      scale,
      colorCorrection,
      detail = "compact",
      liveState,
      session,
      watchResult,
      search,
      layout,
    },
    signal,
  ) {
    const colors = frameColors(observation, colorCorrection);
    const images = includeImages ? observationImages(observation, imageLayout, scale, colors, signal) : { pngs: [] };
    const risk = spriteFrame(observation.monitor, includeImages);
    const result = toolResult({
      ...(detail === "full"
        ? {
            ...observation,
            samples: observation.samples.map(({ pngBase64: _bytes, ...sample }) => sample),
            genuineEmulatorFrames: true,
          }
        : compactObservation(observation)),
      ...(observation.inputGaps && { inputGaps: { ...observation.inputGaps, romSha256: observation.romSha256 } }),
      ...(observation.monitor && {
        monitor: { steps: [observation.monitor].flat(), romSha256: observation.romSha256 },
      }),
      ...stepReport(watchResult, detail),
      ...(search && { search }),
      ...(layout && { layout: checkLayout(layout), romSha256: observation.romSha256 }),
      ...(liveState === undefined ? {} : { debug: liveState }),
      ...(session === undefined ? {} : { session }),
      imageDelivery: {
        status: includeImages ? "available" : "omitted",
        sampleCount: observation.samples.length,
        ...(includeImages && imageLayout === "individual" && scale !== undefined ? { scale } : {}),
        ...(includeImages && colorCorrection !== undefined ? { colorCorrection: colors } : {}),
      },
      ...(imageLayout === "contact-sheet"
        ? { contactSheet: contactSheetResult(observation, images.sheet, detail) }
        : {}),
    });
    if (risk) result._meta = { ...result._meta, spriteFrame: risk };
    for (const png of images.pngs)
      result.content.push({ type: "image", data: png.toString("base64"), mimeType: "image/png" });
    return result;
  }
  server.registerTool(
    "emulator_step",
    {
      title: "Play exact frames and observe the result",
      description:
        "Step the emulator through button inputs and sample frames. Use buttons with frames or batch up to 64 inputs, 3,600 frames and 8 samples. Buttons persist between calls while time pauses. Use [] to release before pressing again. Samples the last frame by default. Use sample:true at key inputs or sampleCount for intervals. Skip images only for nonvisual checks. In GB Studio source mode, debug reads final state, until stops the step early and watch tracks changes. Never repeat confirmed input to recover an image. Use emulator_observe for the current frame or emulator_review for earlier recorded samples. After recording stop, boot again or continue with emulator_replay using recordingPath and branchId.",
      inputSchema: emulatorSchemas.emulatorStep,
      annotations: changeSession,
    },
    async ({ includeImages, imageLayout, scale, colorCorrection, detail, ...options }, extra) => {
      try {
        return await emulator.perform(async (signal) => {
          const allowed = extra._meta?.["hermretro/playtests"] === true;
          let steps = options;
          let search;
          if (options.trialPath !== undefined || options.find !== undefined) {
            const result = await trialSteps(options, allowed);
            if (result.miss) return toolResult(result.miss);
            ({ steps, search } = result);
          } else if (options.savedRoute !== undefined) steps = await savedSteps(options, selectedProject, allowed);
          const { observation, liveState, watchResult } = await playStep(
            emulator,
            steps,
            signal,
            await stepProbes(emulator, selectedProject, allowed),
          );
          const session = liveState?.error !== undefined && !emulator.active ? lostSession(observation) : undefined;
          return observationResult(
            observation,
            { includeImages, imageLayout, scale, colorCorrection, detail, liveState, session, watchResult, search },
            signal,
          );
        }, extra.signal);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
  server.registerTool(
    "emulator_observe",
    {
      title: "Observe the current genuine framebuffer",
      description:
        "See the current 160×144 frame and inputs without advancing. Reports applied and last-sampled input separately.",
      inputSchema: emulatorSchemas.emulatorObserve,
      annotations: readOnly,
    },
    async (options, extra) => {
      try {
        return await emulator.perform(
          async (signal) => observationResult(await emulator.service.observe(), options, signal),
          extra.signal,
        );
      } catch (error) {
        return errorResult(error);
      }
    },
  );
  registerInputTest(server, context);
  const trialSteps = registerTrials(server, context);
  server.registerTool(
    "emulator_inspect",
    {
      title: "Inspect bounded emulator state",
      description:
        "Inspect sprite OAM, memory, VRAM or C symbols without advancing. Reads up to 2,048 bytes. The memory and vram views require region, offset and length; vram accepts only region:'vram'. visibleOnly, limit and includeScanlineSummary apply only to the oam view. In a game written in C, the memory view reads a variable by its C name with symbol and length. For a GB Studio game's variables, scene names, actor positions or dialogue state, use emulator_debug.",
      inputSchema: emulatorSchemas.emulatorInspect,
      annotations: readOnly,
    },
    async (input) =>
      safely(() =>
        emulator.perform(async () => {
          if (input.symbol !== undefined) return readSymbol(input);
          let inspection;
          switch (input.view) {
            case "oam":
              inspection = {
                view: "oam",
                ...(input.visibleOnly === undefined ? {} : { visibleOnly: input.visibleOnly }),
                ...(input.limit === undefined ? {} : { limit: input.limit }),
                ...(input.includeScanlineSummary === undefined
                  ? {}
                  : { includeScanlineSummary: input.includeScanlineSummary }),
              };
              break;
            case "memory":
            case "vram":
              if (input.region === undefined || input.offset === undefined || input.length === undefined) {
                throw new Error("Memory inspection requires a named region, offset, and bounded byte length.");
              }
              inspection = {
                view: input.view,
                region: input.region,
                offset: input.offset,
                length: input.length,
                ...(input.bank === undefined ? {} : { bank: input.bank }),
              };
              break;
          }
          return emulator.service.inspect(inspection);
        }),
      ),
  );
  server.registerTool(
    "emulator_audio",
    {
      title: "Check which sound channels the game drives",
      description:
        "Read sound registers and channel activity without advancing. active is true when the sound hardware is on and a channel (pulse1, pulse2, wave, noise) is enabled, its DAC on and sent to a speaker; each channel reports active, enabled, dac, panned, and startVolume (pulse and noise envelope start, 0–15) or outputLevel (wave). Registers show what the game drives, not what comes out: a pulse or noise note whose envelope has faded stays active until the next note or cut. This is one frame: check a short sound effect on the frames just after it starts. A song keeps its channels active between notes.",
      inputSchema: emptyInput,
      annotations: readOnly,
    },
    async () => safely(() => emulator.perform(() => emulator.service.audio())),
  );
  server.registerTool(
    "emulator_status",
    {
      title: "Inspect active emulator state",
      description:
        "Check the open ROM, frame, held buttons and recording limits. Includes paused clock, execution time and screen size. To check whether an emulator is active without starting a worker, use session_status and read emulatorActive.",
      inputSchema: emptyInput,
      annotations: readOnly,
    },
    async () =>
      safely(async () => ({
        ...(await emulator.service.status()),
        debugMode: emulator.debugMode,
      })),
  );
  server.registerTool(
    "emulator_close",
    {
      title: "Close active emulator session",
      description:
        "Cancel play or build work and close the isolated emulator worker. Waits for cleanup and retains recording evidence. Safe to repeat.",
      inputSchema: emptyInput,
      annotations: closeSession,
    },
    async () =>
      safely(async () => {
        await emulator.close();
        return { closed: true };
      }),
  );
}
