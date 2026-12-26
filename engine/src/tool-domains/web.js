import { z } from "zod";
import { utf16Max } from "../zod-validation.js";
import { doctor } from "../build/build.js";
import { webBuildFailureResult, buildWeb } from "../build/web-build.js";
import { nativeSelectionSchema } from "../device-capture/native-protocol.js";
import { closeSession, reachOutside, updateExisting } from "./annotations.js";
import { boundedPath, emptyInput } from "./schemas.js";

const webBuildInput = z
  .object({
    outputPath: boundedPath
      .optional()
      .describe("Export directory relative to the selected project; defaults to build/web."),
    timeoutMs: z
      .number()
      .int()
      .min(1_000)
      .max(600_000)
      .optional()
      .describe("Time allowed for the official export, in milliseconds."),
    force: z.boolean().optional().describe("Rebuild instead of reusing an unchanged, verified export."),
    cacheOnly: z
      .boolean()
      .optional()
      .describe("Use only an unchanged, verified export; refuse instead of compiling on a cache miss."),
  })
  .strict();
const webPreviewInput = webBuildInput
  .extend({
    outputPath: webBuildInput.shape.outputPath.describe(
      "Open only: project-relative export directory; defaults to build/web.",
    ),
    timeoutMs: webBuildInput.shape.timeoutMs.describe(
      "Open only: time allowed for the official export, in milliseconds.",
    ),
    force: webBuildInput.shape.force.describe("Open only: rebuild instead of reusing an unchanged, verified export."),
    action: z
      .enum([
        "open",
        "recover",
        "status",
        "capture_state",
        "list_states",
        "restore_state",
        "input",
        "start_recording",
        "recording_status",
        "stop_recording",
        "read_capture",
        "install_status",
        "dismiss_install_failure",
      ])
      .optional()
      .describe(
        "Default open. Recover reopens a verified existing export without rebuilding. State commands control the already-open player.",
      ),
    viewId: z
      .guid()
      .optional()
      .describe(
        "For capture_state or restore_state: use a player ID from status when more than one browser view is open.",
      ),
    installationBinding: z
      .object({
        generation: z.string().regex(/^[a-f0-9]{32}$/),
        requestId: z.guid(),
        operationId: utf16Max(z.string().min(1), 128),
      })
      .strict()
      .optional()
      .describe(
        "dismiss_install_failure only: exact generation/requestId/operationId from install_status. Explicitly acknowledges the known-closed failed attempt without erasing evidence or writing a cartridge; fresh selection and confirmation are still required.",
      ),
    installationRequestId: z
      .guid()
      .optional()
      .describe(
        "install_status only: original preview request ID. When supplied, return only that request with no fallback; when omitted, return the latest manual request. Match the returned request ID and generation before adopting its result.",
      ),
    stateId: z
      .string()
      .regex(/^[a-f0-9]{64}$/)
      .optional()
      .describe("For restore_state only: required saved state ID from list_states."),
    binding: z
      .object({
        listenerId: z.string().regex(/^[a-f0-9]{32}$/),
        viewId: z.guid(),
        romSha256: z.string().regex(/^[a-f0-9]{64}$/),
        runtimeSha256: z.string().regex(/^[a-f0-9]{64}$/),
        sourceRevision: utf16Max(z.string().min(1), 1024),
        inputGeneration: z.number().int().nonnegative(),
      })
      .strict()
      .optional()
      .describe("Input only: copy the exact listener, player, build and input generation from status."),
    buttons: z
      .array(z.enum(["up", "down", "left", "right", "a", "b", "start", "select"]))
      .max(8)
      .optional()
      .describe(
        "Input only: unique ordinary game buttons, with no opposing directions. Empty observes a neutral interval.",
      ),
    durationMs: z
      .number()
      .int()
      .min(50)
      .max(2_000)
      .optional()
      .describe("Input only: wall-clock hold, 250 ms by default; not exact frames."),
    recordingBinding: z
      .object({
        listenerId: z.string().regex(/^[a-f0-9]{32}$/),
        viewId: z.guid(),
        romSha256: z.string().regex(/^[a-f0-9]{64}$/),
        runtimeSha256: z.string().regex(/^[a-f0-9]{64}$/),
        sourceRevision: utf16Max(z.string().min(1), 1024),
        recordingGeneration: z.number().int().nonnegative(),
      })
      .strict()
      .optional()
      .describe("Start recording only: exact listener, view, build and recording generation from status."),
    recordingDurationMs: z
      .number()
      .int()
      .min(1_000)
      .max(600_000)
      .optional()
      .describe("Start recording only: fixed duration, 180000 ms by default; at most 600000 ms."),
    recordingId: z
      .guid()
      .optional()
      .describe(
        "Original job ID for recording_status, stop_recording or read_capture. Never retry an uncertain start.",
      ),
  })
  .strict();

export function registerWebTools(server, context) {
  const {
    session,
    emulator,
    webPreview,
    deviceCapture,
    chromatic,
    configuredToolchain,
    toolResult,
    errorResult,
    safely,
    selectedProject,
    runActivity,
    runArtifact,
    deviceAssetsRoot,
  } = context;
  server.registerTool(
    "web_build",
    {
      title: "Build the official native game browser export",
      description:
        "Compile or reuse a verified GB Studio web export with make:web. Keeps the official Binjgb/WebAssembly player.",
      inputSchema: webBuildInput,
      annotations: updateExisting,
    },
    async (input, extra) =>
      safely(() =>
        runArtifact(async (project, access) => {
          if (input.force === true) await access.strongRefresh();
          try {
            return await buildWeb({
              ...input,
              projectRoot: project.projectRoot,
              projectPath: project.projectPath,
              ...(configuredToolchain === undefined ? {} : { toolchainRoot: configuredToolchain }),
              signal: extra.signal,
            });
          } catch (error) {
            const result = webBuildFailureResult(error);
            if (result) return result;
            throw error;
          }
        }),
      ),
  );
  server.registerTool(
    "web_preview",
    {
      title: "Preview a game and capture or reopen saved moments",
      description:
        "Manage the GB Studio browser preview, saves and recording. To show the user in Hermes, call chromatic_present_game instead. Never open this preview URL yourself. Only for a missing player, open studio.playerUrl from chromatic_present_game's result with desktop_preview (action \"open\"). If blocked, retain URL and state, report limits and use emulator_run for gameplay only. Never launch an external browser. Respect refusals and protect human play, saves and recordings. Reuse only this task's active URL. On uncertainty inspect status before acting. Connection refused can mean expiry after restart. Recover the same project's verified export with recover (no rebuild or unsaved state). If inactive, reselect and reopen without forcing a rebuild. Never implicitly resume or replay. Only open takes outputPath, timeoutMs and force. Other actions target the open player. Save and restore pause the view and require matching builds. Rebuild after edits. Bind input to exact status for up to 2 seconds, cancelled by human input. Keep the player open until recordings are saved and acknowledged.",
      inputSchema: webPreviewInput,
      annotations: updateExisting,
    },
    async (input, extra) => {
      const result = await safely(() =>
        runArtifact(async (project, access) => {
          const recordingRead = ["recording_status", "stop_recording", "read_capture"].includes(input.action ?? "");
          if (
            input.action !== "start_recording" &&
            (input.recordingBinding !== undefined || input.recordingDurationMs !== undefined)
          )
            throw new Error("Recording binding and duration apply only to start_recording.");
          if (
            input.action === "start_recording" &&
            (!input.recordingBinding ||
              input.recordingId !== undefined ||
              input.viewId !== undefined ||
              input.stateId !== undefined)
          )
            throw new Error("Start recording requires an exact recording binding without state fields.");
          if (recordingRead && (input.viewId !== undefined || input.stateId !== undefined))
            throw new Error("Recording actions cannot include saved-state fields.");
          if (recordingRead !== (input.recordingId !== undefined))
            throw new Error("Recording status, stop and read require the original recordingId.");
          if (
            input.action !== "input" &&
            (input.binding !== undefined || input.buttons !== undefined || input.durationMs !== undefined)
          )
            throw new Error("Input fields only apply to action input.");
          if ((input.action === "dismiss_install_failure") !== (input.installationBinding !== undefined))
            throw new Error("Dismissal requires the exact installation binding; it is not accepted by other actions.");
          if (input.action !== "install_status" && input.installationRequestId !== undefined)
            throw new Error("An installation request ID applies only to install_status.");
          if (
            ["install_status", "dismiss_install_failure"].includes(input.action ?? "") &&
            (input.viewId !== undefined || input.stateId !== undefined)
          )
            throw new Error("Installation control does not accept saved-state fields.");
          if (
            input.action === "input" &&
            (!input.binding || input.buttons === undefined || input.viewId !== undefined || input.stateId !== undefined)
          )
            throw new Error("Input requires binding and buttons, without state fields.");
          if (input.action && input.action !== "open" && input.action !== "recover") {
            if (
              input.outputPath !== undefined ||
              input.force !== undefined ||
              input.cacheOnly !== undefined ||
              input.timeoutMs !== undefined
            )
              throw new Error("Build options only apply to action open.");
            return webPreview.control({
              action: input.action,
              projectRoot: project.projectRoot,
              viewId: input.viewId,
              stateId: input.stateId,
              binding: input.binding,
              buttons: input.buttons,
              durationMs: input.durationMs,
              signal: extra.signal,
              recordingBinding: input.recordingBinding,
              recordingDurationMs: input.recordingDurationMs,
              recordingId: input.recordingId,
              installationBinding: input.installationBinding,
              installationRequestId: input.installationRequestId,
            });
          }
          if (input.viewId !== undefined || input.stateId !== undefined)
            throw new Error("View and state IDs only apply to saved-state commands.");
          if (input.action === "recover" && input.force)
            throw new Error("Preview recovery does not force a rebuild. Use open for an intentional rebuild.");
          if (input.force === true) await access.strongRefresh();
          let built;
          try {
            built = await buildWeb({
              ...input,
              ...(input.action === "recover" ? { cacheOnly: true } : {}),
              projectRoot: project.projectRoot,
              projectPath: project.projectPath,
              ...(configuredToolchain === undefined ? {} : { toolchainRoot: configuredToolchain }),
              signal: extra.signal,
            });
          } catch (error) {
            const readiness = await doctor(project.projectRoot, {
              tasks: ["projectBuild"],
              runtimeRoot: session.runtimeRoot,
              toolchainRoot: configuredToolchain ?? session.runtimeRoot,
              nodeExecutable: process.execPath,
            }).catch(() => null);
            return {
              ...(webBuildFailureResult(error) ?? {
                success: false,
                error: error instanceof Error ? error.message : String(error),
              }),
              currentPreview: webPreview.status(),
              recovery:
                !readiness || readiness.ready
                  ? {
                      action: "inspect_build_error",
                      message: "Preview is not ready. Inspect the build error; do not open a historical URL.",
                    }
                  : {
                      action: "prepare_game_tools",
                      tool: "toolchain_prepare",
                      arguments: { components: ["build"] },
                      message:
                        "Prepare missing game tools, then open this project's preview again. Device drivers are separate.",
                    },
            };
          }
          if (!built.success) return { ...built, currentPreview: webPreview.status() };
          let preview;
          try {
            if (!built.exportIdentity) throw new Error("The browser export has no verified cartridge identity.");
            preview = await webPreview.start(built.outputPath, {
              deviceAssetsRoot,
              romPath: built.exportIdentity.rom.path,
              romSha256: built.exportIdentity.rom.sha256,
              romSizeBytes: built.exportIdentity.rom.sizeBytes,
              sourceRevision: built.sourceRevision,
              projectRoot: project.projectRoot,
            });
          } catch (error) {
            return {
              ...built,
              success: false,
              error: error instanceof Error ? error.message : String(error),
              currentPreview: webPreview.status(),
            };
          }
          return {
            ...built,
            emulator: "binjgb",
            url: preview.url,
            port: preview.port,
            outputPath: built.outputPath,
            indexPath: built.indexPath,
            romPath: built.romPath,
            cached: built.cached,
            sourceRevision: built.sourceRevision,
            reused: preview.reused,
            preview,
          };
        }),
      );
      const opened = result.structuredContent;
      if (extra._meta?.["hermretro/modretro"] === true && !result.isError && opened?.success && opened.url) {
        const binding = webPreview.desktopBinding(opened.url);
        if (binding) result._meta = { ...result._meta, "hermretro/desktop-preview": binding };
      }
      return result;
    },
  );
  server.registerTool(
    "device_capture",
    {
      title: "Capture the physical Chromatic USB video feed",
      description:
        'Show the physical Chromatic USB video feed to the user. In Hermes Desktop, open the returned URL beside the chat with the desktop_preview tool (action "open"); without that tool, give the user the URL. If unavailable, keep the URL and report the blocker without external-browser fallback. Supports macOS on Apple Silicon and Linux (x64/ARM64). Windows device capture is unavailable. The browser displays native frames and never requests camera or microphone access. On macOS, the user explicitly enables capture in Connection settings and grants normal OS access; tools cannot silently enable it. Optional macOS USB audio must match the same player. On Linux, connect with no Enable step or macOS permission prompt; capture is video-only. list_devices returns exact choices and diagnostic counts; Linux listing briefly opens matching nodes for capabilities without streaming, while macOS listing is passive. permission_status reports platform access state; open_settings opens Connection settings. connect requires inventoryId and exact selection from that list, valid for 60 seconds. start_recording returns a capture ID and deadline (3 minutes default, 10 minutes maximum, 128 MiB); poll status with captureId. Browser visibility does not stop recording. live_frame returns the latest native preview; screenshot saves PNG. read_capture returns the last two frame IDs, a saved screenshot or completed recording (latest by default). stop_recording finalizes 8x integer-upscaled video and keeps the live stream connected; disconnect releases the device. Reuse the active URL; close only owned temporary sessions after user play and saves finish. Do not replay uncertain commands. Native labels and samples do not authenticate the cartridge ROM or prove game FPS.',
      inputSchema: z
        .object({
          action: z.enum([
            "open",
            "status",
            "list_devices",
            "permission_status",
            "open_settings",
            "connect",
            "disconnect",
            "screenshot",
            "live_frame",
            "read_capture",
            "start_recording",
            "stop_recording",
            "close",
          ]),
          inventoryId: z.guid().optional(),
          selection: nativeSelectionSchema.optional(),
          durationMs: z.number().int().min(1_000).max(600_000).optional(),
          captureId: z.guid().optional(),
          tab: z.enum(["connection", "recording"]).optional(),
          diagnosticTrace: z
            .boolean()
            .optional()
            .describe(
              "For open only: opt in to bounded service/browser stage evidence before connecting; an existing session must be disconnected and idle to change it.",
            ),
          includeTrace: z
            .boolean()
            .optional()
            .describe("For status only: return the bounded diagnostic trace when explicitly requested."),
        })
        .strict(),
      annotations: reachOutside,
    },
    async (input) => {
      try {
        const value = await runActivity(async () => {
          if (input.tab !== undefined && input.action !== "open_settings")
            throw new Error("tab only applies to open_settings.");
          if (input.diagnosticTrace !== undefined && input.action !== "open")
            throw new Error("diagnosticTrace only applies to open.");
          if (input.includeTrace !== undefined && input.action !== "status")
            throw new Error("includeTrace only applies to status.");
          if (input.durationMs !== undefined && input.action !== "start_recording")
            throw new Error("durationMs only applies to start_recording.");
          if (input.captureId !== undefined && !["status", "read_capture"].includes(input.action))
            throw new Error("captureId only applies to status or read_capture.");
          if (
            input.action === "connect"
              ? !input.inventoryId || !input.selection
              : input.inventoryId !== undefined || input.selection !== undefined
          )
            throw new Error(
              "inventoryId and selection are required together for connect and do not apply to other actions.",
            );
          const project = await selectedProject();
          if (input.action === "open")
            return deviceCapture.open(project.projectRoot, session.selectionGeneration, input.diagnosticTrace);
          if (input.action === "status") return deviceCapture.status(input.captureId, input.includeTrace === true);
          if (input.action === "read_capture") return deviceCapture.readCapture(input.captureId);
          return deviceCapture.control(
            input.action,
            input.durationMs,
            input.inventoryId && input.selection
              ? { inventoryId: input.inventoryId, selection: input.selection }
              : undefined,
            input.tab,
          );
        });
        if ("image" in value && value.image) {
          const { image, ...metadata } = value;
          const result = toolResult(metadata);
          result.content.push({ type: "image", ...image });
          return result;
        }
        return toolResult(value);
      } catch (error) {
        return errorResult(error);
      }
    },
  );
  server.registerTool(
    "web_preview_close",
    {
      title: "Close the active native game browser preview",
      description:
        "Stop the local preview server and invalidate its URL. Keeps cached exports. Close only task-owned previews and preserve user play, paused games and unresolved recordings or saves.",
      inputSchema: emptyInput,
      annotations: closeSession,
    },
    async (_input, extra) =>
      safely(async () => {
        // The broker's idle eviction requires a stricter, positively acknowledged close.
        if (extra._meta?.["hermretro/idle-only"] === true) {
          const switching = extra._meta["hermretro/switch"] === true;
          const native = switching && extra._meta["hermretro/idle-emulator"] === true;
          if (native) {
            if (!emulator.active) return { idleClosed: false };
            // PyBoy remains loaded between calls. Never end a recording or release held input on a timer.
            const state = await emulator.service.status({ keepSession: true });
            if (
              state.paused !== true ||
              !Array.isArray(state.activeButtons) ||
              state.activeButtons.length ||
              (state.recording !== undefined &&
                !["stopped", "cancelled", "failed", "interrupted"].includes(state.recording?.status))
            )
              return { idleClosed: false };
          }
          return {
            idleClosed: await webPreview.stopIfIdle(
              () => emulator.active !== native || deviceCapture.busy || chromatic.busy,
              { requireDeparture: switching },
            ),
          };
        }
        try {
          return await webPreview.stop();
        } catch (error) {
          return {
            closed: false,
            error: error instanceof Error ? error.message : String(error),
            currentPreview: webPreview.status(),
          };
        }
      }),
  );
}
