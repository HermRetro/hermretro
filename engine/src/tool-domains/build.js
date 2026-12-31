import { editableRuntime } from "../shared/runtime.js";
import { checkProbeWindow, tryInput } from "./play-feedback.js";
import { retireGoals } from "./game-goals.js";
import { checkRoutes } from "./saved-routes.js";
import { projectWarnings } from "../project/project-summary.js";
import path from "node:path";
import { z } from "zod";
import { prepareToolchain } from "../build/toolchain-prepare.js";
import { inventoryProject } from "../project/project.js";
import { resolveProjectBuildInput, doctor, buildRom } from "../build/build.js";
import { buildCGame, checkCGame } from "../build/c-build.js";
import { nativeRomRevision, rememberNativeRom } from "../build/web-build.js";
import { GameStudioProjectError } from "../project/project-error.js";
import { createOnly, reachOutside, readOnly, updateExisting } from "./annotations.js";
import { boundedPath } from "./schemas.js";
import { inspectRom } from "../build/rom-header.js";
import { directPlayerReceipt, prepareDirectPlayer } from "../build/direct-player.js";

function compactBuildDebug({ debugArtifacts, sourceDebug, ...result }) {
  return {
    ...result,
    ...(debugArtifacts ? { debugArtifacts: { directory: debugArtifacts.directory } } : {}),
    ...(sourceDebug ? { sourceDebug: sourceDebug.available ? { available: true } : sourceDebug } : {}),
  };
}

// Keep the broker's receipt, the exact ROM identity, budget and warnings.
// A C game's link arguments repeat every object path on every edit.
function compactRuntimeBuild(result) {
  if (!result.success) return result;
  const { path, sha256, sizeBytes } = result.rom;
  return {
    success: true,
    builder: result.builder,
    outputPath: result.outputPath,
    rom: { path, sha256, sizeBytes },
    durationMs: result.durationMs,
    incremental: result.incremental,
    budget: result.budget,
    ...(result.pocket && { pocket: result.pocket }),
    ...(result.logPath && { logPath: result.logPath }),
    ...(result.logError && { logError: result.logError }),
    ...(result.stdoutOmittedLines && { stdoutOmittedLines: result.stdoutOmittedLines }),
    ...(result.diagnostics?.length && { diagnostics: result.diagnostics }),
    ...(result.diagnosticsTruncated && { diagnosticsTruncated: true }),
    ...(result.stderr && { stderr: result.stderr }),
    ...(result.stdout && { stdout: result.stdout }),
  };
}

// A build receipt is also consumed by the player. Keep compilation success
// separate from the verdict on the game, and put the latter first in chat.
function verification(report) {
  const rows = [report?.quickCheck, ...(report?.results ?? [])].filter(Boolean);
  if (report?.status === "error" || rows.some(({ status }) => status === "error")) return "error";
  if (rows.some(({ status }) => status === "failed")) return "failed";
  if (!rows.length) return "untested";
  return rows.every(({ status }) => status === "passed") ? "passed" : "inconclusive";
}

export function registerBuildTools(server, context) {
  const {
    session,
    emulator,
    routePlayer,
    configuredToolchain,
    safely,
    selectedProject,
    runActivity,
    runArtifact,
    runProjectArtifact,
  } = context;
  function buildSelectedCGame(input, { meta, images }, routes, quickCheck, detail) {
    return runProjectArtifact(async (project) => {
      if (project.format !== "c") {
        throw new GameStudioProjectError("PROJECT_BUSY", "The selected project changed while the build started.");
      }
      if (editableRuntime(input.runtimeVersion)) retireGoals(routePlayer);
      const {
        result: build,
        sourcesDigest,
        runtimeVersion,
        spritePoses,
        checks,
        systems,
      } = await buildCGame(project, { ...input, measureObjects: detail === "full" });
      const result = editableRuntime(runtimeVersion) && detail !== "full" ? compactRuntimeBuild(build) : build;
      if (result.success) {
        meta["hermretro/build-sources"] = sourcesDigest;
        if (routes) {
          const routeChecks = await checkRoutes(
            project,
            result,
            configuredToolchain,
            input.signal,
            quickCheck,
            editableRuntime(runtimeVersion)
              ? { images, routePlayer, spritePoses, checks, detail, runtimeVersion, systems }
              : undefined,
          );
          if (runtimeVersion === 3)
            return { verification: verification(routeChecks), ...result, ...(routeChecks && { routeChecks }) };
          if (routeChecks) return { ...result, routeChecks };
        }
      }
      return result;
    });
  }
  async function buildSelectedRom({ detail = "compact", quickCheck, ...input }, output, routes) {
    checkProbeWindow(quickCheck, input.runtimeVersion);
    if (
      input.pocket !== undefined &&
      (input.runtimeVersion !== 3 ||
        input.sourcePath ||
        input.projectPath ||
        input.outputPath ||
        input.colorMode ||
        (await selectedProject()).format !== "c")
    )
      throw new GameStudioProjectError(
        "INVALID_INPUT",
        "Use pocket on the selected V3 game without path or color overrides.",
      );
    if (quickCheck && (!routes || input.sourcePath || input.projectPath))
      throw new Error("Use quickCheck on the selected HermRetro project only.");
    if (input.sourcePath) {
      if (input.projectPath) throw new Error("Provide either projectPath or sourcePath, not both.");
      return runActivity(() => buildRom({ ...input, projectRoot: emulator.authorizedRoot(), projectPath: undefined }));
    }
    if ((await selectedProject()).format === "c") return buildSelectedCGame(input, output, routes, quickCheck, detail);
    if (quickCheck) throw new Error("Select a HermRetro game for quickCheck.");
    return runArtifact(async (project, access) => {
      const projectPath = input.projectPath ?? project.projectPath;
      const selected = path.resolve(project.projectRoot, projectPath) === path.resolve(project.projectPath);
      const before = selected
        ? await nativeRomRevision(project.projectRoot, project.projectPath).catch(() => null)
        : null;
      if (selected) await access.strongRefresh();
      const inventory = selected
        ? await access.legacyInventory()
        : await inventoryProject(await resolveProjectBuildInput(project.projectRoot, projectPath));
      const duplicates = inventory.diagnostics.filter((diagnostic) => diagnostic.code === "DUPLICATE_SYMBOL");
      if (duplicates.length > 0)
        throw new GameStudioProjectError(
          "DUPLICATE_SYMBOL",
          duplicates.map((diagnostic) => diagnostic.message).join(". "),
          duplicates[0].resourcePath,
        );
      const authoringWarnings = await projectWarnings(inventory);
      const direct = before
        ? await prepareDirectPlayer(before, project.projectPath, input.outputPath, configuredToolchain).catch(
            () => null,
          )
        : null;
      const result = await buildRom({
        ...input,
        captureDebugArtifacts: input.captureDebugArtifacts ?? true,
        debugArtifactsOptional: input.captureDebugArtifacts === undefined,
        projectRoot: project.projectRoot,
        projectPath,
        authoringWarnings,
      });
      if (before && result.success && result.rom) {
        const sameSources = await rememberNativeRom(
          before,
          project.projectPath,
          { path: result.outputPath, sha256: result.rom.sha256 },
          configuredToolchain,
        ).catch(() => false);
        if (sameSources && direct) {
          const receipt = await directPlayerReceipt(direct, result, configuredToolchain).catch(() => null);
          if (receipt) output.meta["hermretro/direct-player"] = receipt;
        }
      }
      const relative = path.relative(project.projectRoot, result.outputPath).split(path.sep).join("/");
      if (relative.startsWith("project/") || relative.startsWith("assets/"))
        await access.noteCommittedPaths([result.outputPath]);
      if (result.success && result.debugArtifacts) emulator.rememberBuildSymbols(result.debugArtifacts);
      const remembered = await emulator.rememberSourceBuild(result, project.projectPath, access);
      const { startSceneId, startX, startY } = inventory.settings;
      const start = inventory.scenes.find((scene) => scene.id === startSceneId);
      const report = detail === "full" ? remembered : compactBuildDebug(remembered);
      if (!result.success || !start) return report;
      return {
        ...report,
        opening: { scene: start.name?.slice(0, 60), sceneId: startSceneId, x: startX, y: startY },
      };
    });
  }
  server.registerTool(
    "c_check",
    {
      title: "Check C sources",
      description:
        "Check the selected C game without replacing the ROM. Omit files to link and measure each ROM bank in bytes (negative remaining means overflow). Pass files to compile only, even before main exists.",
      inputSchema: z
        .object({
          files: z.array(boundedPath).min(1).max(64).optional().describe("Exact src/ paths, e.g. ['src/player.c']."),
        })
        .strict(),
      // Temporary compiler artifacts require the same writer lease as a normal build.
      annotations: createOnly,
    },
    async (input, extra) =>
      safely(() =>
        emulator.perform(
          (signal) =>
            runProjectArtifact((project) =>
              checkCGame(project, { ...input, signal, runtimeVersion: extra._meta?.["hermretro/runtime"] }),
            ),
          extra.signal,
        ),
      ),
  );
  server.registerTool(
    "rom_build",
    {
      title: "Build an actual Game Boy ROM",
      description:
        "Compile a GB Studio or GBDK project into a ROM. For a selected project including gbdk.json omit sourcePath. Use sourcePath only for a single C file. GBDK builds all .c and .s under src/ with assets/ includes and writes symbols beside the ROM. Bank, RAM or stack overlap fails without replacing outputs. Check diagnostics and warnings. GB Studio builds capture source debug artifacts. Pass outputPath to rom_inspect or emulator_run.",
      inputSchema: z
        .object({
          projectPath: boundedPath
            .optional()
            .describe(
              "Omit to build the selected project. A GB Studio override must stay within that project; a C game builds only its own gbdk.json. Do not combine with sourcePath.",
            ),
          sourcePath: boundedPath
            .optional()
            .describe(
              "Standalone .c source for a single-file experiment inside the authorized workspace. Incompatible with projectPath and debug artifact capture.",
            ),
          outputPath: boundedPath
            .optional()
            .describe(
              "Optional .gb or .gbc output, relative to the selected project for project builds (build/game.gb for monochrome and build/game.gbc for color by default) or to the authorized workspace for a single C file.",
            ),
          colorMode: z
            .enum(["dmg", "gbc", "gbc-only"])
            .optional()
            .describe("Not for a game written in C: its gbdk.json sets its color mode."),
          timeoutMs: z.number().int().min(1_000).max(600_000).optional(),
          captureDebugArtifacts: z
            .boolean()
            .optional()
            .describe(
              "GB Studio builds default to true: matching symbols (about 30 KB in build/<rom>.debug) for emulator_run's source debugging; false skips them. Not for C: a C game's build always keeps its symbols.",
            ),
          quickCheck: tryInput.describe(
            'HermRetro. After building, compare a tap against neutral on a fresh copy, e.g. {"button":"right","variable":"x:i16"}.',
          ),
          pocket: z
            .boolean()
            .optional()
            .describe(
              "V3 only. Also build game.pocket for Analogue Pocket. Check pocket.success. Routes test the main ROM.",
            ),
          detail: z
            .enum(["compact", "full"])
            .optional()
            .describe(
              "compact (default) reports the debug artifacts' folder and whether source debugging is available; full adds their files, hashes and the build identity.",
            ),
        })
        .strict(),
      annotations: updateExisting,
    },
    async (input, extra) => {
      const meta = {};
      const images = [];
      const result = await safely(() =>
        emulator.perform(
          (signal) =>
            buildSelectedRom(
              { ...input, signal, runtimeVersion: extra._meta?.["hermretro/runtime"] },
              { meta, images },
              extra._meta?.["hermretro/playtests"] === true,
            ),
          extra.signal,
        ),
      );
      if (Object.keys(meta).length > 0 && !result.isError) result._meta = { ...result._meta, ...meta };
      if (!result.isError) result.content.push(...images);
      return result;
    },
  );
  server.registerTool(
    "rom_inspect",
    {
      title: "Inspect a real cartridge ROM",
      description:
        "Inspect a ROM's header, size and SHA-256 before testing or hardware use. Use the authorized game folder for .gb or .gbc files. Read its exact size and SHA-256, cartridge header, title, color support, mapper, ROM/RAM capacities, Nintendo logo, checksums, and validation status. Use the returned path, sizeBytes, and sha256 to bind Chromatic play or flash to this exact ROM.",
      inputSchema: z
        .object({
          romPath: boundedPath.describe(
            "Relative to the authorized workspace, or an absolute path inside it. Without a workspace, select the containing native game project first. Never select a standalone ROM as a project.",
          ),
        })
        .strict(),
      annotations: readOnly,
    },
    async ({ romPath }) => safely(() => inspectRom(romPath, emulator.authorizedRoot())),
  );
  server.registerTool(
    "toolchain_prepare",
    {
      title: "Prepare missing game tools",
      description:
        "Prepare missing compiler or emulator dependencies for an authorized task. Use for an authorized build/play request when toolchain_doctor reports missing dependencies. Does not install or register plugins, install device drivers, or activate hardware. Reuses setup-owned components and preserves configured roots and installer locks. Inspect an incomplete result; never blindly retry a refusal. After success continue the original build/preview in this session.",
      inputSchema: z
        .object({
          components: z
            .array(z.enum(["build", "emulator"]))
            .min(1)
            .max(2),
        })
        .strict(),
      annotations: reachOutside,
    },
    async ({ components }, extra) => {
      const result = await safely(() => prepareToolchain(session.runtimeRoot, components, { signal: extra.signal }));
      if (result.structuredContent?.stage === "blocked") result.content[0].text = result.structuredContent.message;
      return result;
    },
  );
  server.registerTool(
    "toolchain_doctor",
    {
      title: "Check local game tooling",
      description:
        "Check toolchain readiness without running probes by default. Optional named probes explicitly execute CLI --version, GBDK -v, or isolated emulator imports; no ROM is loaded and metadata readiness is separate from probe health.",
      inputSchema: z
        .object({
          tasks: z
            .array(z.enum(["authoring", "projectBuild", "cBuild", "play", "desktop"]))
            .min(1)
            .max(5)
            .optional()
            .describe("Optional readiness filters; omit for the default task set."),
          probes: z
            .array(z.enum(["cli-version", "gbdk-version", "emulator-import"]))
            .min(1)
            .max(3)
            .optional()
            .describe("Omit for passive metadata only; each named probe explicitly runs a local dependency check."),
        })
        .strict(),
      annotations: readOnly,
    },
    async (input, extra) =>
      safely(() =>
        doctor(session.workspaceRoot ?? session.runtimeRoot, {
          ...input,
          runtimeRoot: session.runtimeRoot,
          signal: extra.signal,
          toolchainRoot: process.env.GB_STUDIO_TOOLCHAIN_ROOT || session.runtimeRoot,
          nodeExecutable: process.execPath,
          pythonPath: process.env.GB_STUDIO_PYTHON || undefined,
        }),
      ),
  );
}
