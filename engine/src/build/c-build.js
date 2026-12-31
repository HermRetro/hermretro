import { lstat, mkdir, mkdtemp, readdir, realpath, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { GameStudioProjectError } from "../project/project-error.js";
import { isMissing } from "../project/project-creation.js";
import { runtimeExecutablePaths } from "../platform.js";
import { resolveToolchainRoot } from "./compiler-selection.js";
import { stageTracker } from "./c-tracker.js";
import { exists, resolveExistingWithinRoot, resolveOutputWithinRoot } from "./build-paths.js";
import {
  stopDiagnostics,
  successfulBuildOutput,
  summarizeBuildDiagnostics,
  writeBuildLog,
} from "./build-diagnostics.js";
import { sourcesDigest, stageCSources } from "./c-sources.js";
import { settingsForTarget, expectedCartridge, linkArguments, standaloneArguments } from "./c-game-settings.js";
import { cartridgeProblems } from "./c-cartridge.js";
import { combined, compileAndLink, C_OUTPUT_BUDGET_BYTES } from "./c-commands.js";
import { checkCallBanks } from "./c-banks.js";
import { outsideGameDiagnostic } from "./c-dependencies.js";
import { cOutputDiagnostics } from "./c-diagnostics.js";
import { compilerAdvice } from "./c-advice.js";
import { stagedSystems } from "./c-impact.js";
import { objectFootprint } from "./c-footprint.js";
import { checkArtwork } from "./c-art.js";
import { compilationCache } from "./c-cache.js";
import { typeTable } from "./c-types.js";
import { compactBudget, mapReport } from "./c-memory.js";

const DEFAULT_TIMEOUT_MS = 120_000;
// GBDK 4.5.0's lcc aborts with a buffer overflow when the folder it runs from is longer than this (measured).
export const LCC_FOLDER_MAX_BYTES = 115;
const STAGED_MAP = "build/game.map";
const DEBUG_FILES = ["game.map", "game.noi", "game.sym"];

async function outputWithinGame(root, requested, extension) {
  const output = await resolveOutputWithinRoot(root, requested ?? `build/game${extension}`);
  if (path.extname(output).toLowerCase() !== extension) {
    throw new GameStudioProjectError("INVALID_INPUT", `A game written in C builds a ${extension} ROM inside the game.`);
  }
  await mkdir(path.dirname(output), { recursive: true });
  await resolveOutputWithinRoot(root, output);
  try {
    if ((await lstat(output)).isSymbolicLink()) throw new Error(`ROM output must not be a symbolic link: ${output}`);
  } catch (error) {
    if (!isMissing(error)) throw error;
  }
  return output;
}

async function findLcc(root, configuredRoot) {
  const toolchainRoot = await resolveToolchainRoot(root, configuredRoot);
  const compiler = runtimeExecutablePaths(toolchainRoot).gbdkCompiler;
  if (!(await exists(compiler))) {
    throw new GameStudioProjectError(
      "TOOLCHAIN_UNAVAILABLE",
      'GBDK-2020 lcc is unavailable in the selected toolchain. Use toolchain_doctor with tasks:["cBuild"] to inspect setup before building a C game.',
    );
  }
  const lcc = await resolveExistingWithinRoot(toolchainRoot, compiler);
  if (Buffer.byteLength(path.dirname(lcc)) > LCC_FOLDER_MAX_BYTES) {
    throw new GameStudioProjectError(
      "TOOLCHAIN_PATH_TOO_LONG",
      `GBDK's lcc aborts when its folder's path is longer than ${LCC_FOLDER_MAX_BYTES} bytes, and this one is longer: ${path.dirname(lcc)}. Prepare the toolchain in a folder with a shorter path, then build again.`,
    );
  }
  return { lcc, toolchainRoot };
}

async function commitBuild(staging, output, stagedRom, debugSha256, debugInfo) {
  if (debugSha256 === undefined) {
    await rename(path.join(staging, stagedRom), output);
    return realpath(output);
  }
  const debug = path.join(staging, "debug");
  await mkdir(debug);
  for (const file of DEBUG_FILES) await rename(path.join(staging, "build", file), path.join(debug, file));
  const metadata = { romSha256: debugSha256, ...debugInfo };
  await writeFile(path.join(debug, "build.json"), `${JSON.stringify(metadata, null, 2)}\n`);
  const destination = `${output}.debug`;
  const previous = path.join(staging, "previous-debug");
  let kept = true;
  await rename(destination, previous).catch((error) => {
    if (!isMissing(error)) throw error;
    kept = false;
  });
  let installed = false;
  try {
    await rename(debug, destination);
    installed = true;
    await rename(path.join(staging, stagedRom), output);
  } catch (error) {
    if (installed) await rm(destination, { recursive: true, force: true });
    if (kept) await rename(previous, destination);
    throw error;
  }
  return realpath(output);
}

function refuseOtherArguments(project, { colorMode, captureDebugArtifacts, projectPath }) {
  if (colorMode !== undefined) {
    throw new GameStudioProjectError(
      "INVALID_INPUT",
      "A game written in C sets its color mode in gbdk.json (colorMode), not in rom_build.",
    );
  }
  if (captureDebugArtifacts !== undefined) {
    throw new GameStudioProjectError(
      "INVALID_INPUT",
      "A multi-file C game always keeps its symbols beside its ROM. A standalone C build has none. Omit captureDebugArtifacts.",
    );
  }
  if (projectPath !== undefined && path.resolve(project.projectRoot, projectPath) !== project.projectPath) {
    throw new GameStudioProjectError(
      "INVALID_INPUT",
      "A game written in C builds only its selected project: omit projectPath or name its gbdk.json.",
      projectPath,
    );
  }
}

/** The project file's name as the disk holds it: on a disk that ignores letter case `gbdk.json` opens a file named
 * `GBDK.JSON`, which the build reads by its own name, the folder entry that is the very file the selected name opens
 * (neither followed if a link). A missing file keeps the name given. */
async function onDiskName(file) {
  const name = path.basename(file);
  let selected;
  try {
    selected = await lstat(file);
  } catch (error) {
    if (isMissing(error)) return name;
    throw error;
  }
  const folder = path.dirname(file);
  const entries = await readdir(folder);
  if (entries.includes(name)) return name;
  for (const entry of entries.filter((entry) => entry.toLowerCase() === name.toLowerCase())) {
    const found = await lstat(path.join(folder, entry));
    if (found.dev === selected.dev && found.ino === selected.ino) return entry;
  }
  return name;
}

/** Builds a C game from a staged copy of its project file, src/ and assets/: the result and the staged sources'
 * digest. */
export async function buildCGame(project, options) {
  const primary = await runCCompiler(project, options);
  if (!options.pocket || !primary.result.success) return primary;
  primary.result.pocket = await buildPocket(project, options, primary);
  return primary;
}

// Keep the Game Boy build and its diagnostics usable if the second target fails.
// Only the primary ROM goes through the player, replay and device paths.
async function buildPocket(project, options, primary) {
  const pairing = { primarySha256: primary.result.rom.sha256, sourcesDigest: primary.sourcesDigest };
  const timeoutMs = (options.timeoutMs ?? DEFAULT_TIMEOUT_MS) - primary.result.durationMs;
  try {
    const { result } = await runCCompiler(project, { ...options, timeoutMs }, { pairing });
    const { success, rom, durationMs, incremental, diagnostics, logPath } = result;
    return {
      success,
      durationMs,
      incremental,
      logPath,
      ...(success && { path: rom.path, sizeBytes: rom.sizeBytes, sha256: rom.sha256, checked: "link-and-header" }),
      ...(diagnostics.length && { diagnostics: diagnostics.slice(0, 4) }),
    };
  } catch (error) {
    return {
      success: false,
      diagnostics: [
        {
          severity: "error",
          code: error.code ?? "POCKET_BUILD_FAILED",
          message: error.message,
        },
      ],
    };
  }
}

export async function checkCGame(project, { files, ...options }) {
  if (project.format !== "c") throw new GameStudioProjectError("NOT_C_GAME", "Select a C project first.");
  const { success, budget, objectBytes, diagnostics, diagnosticsTruncated } = await runCCompiler(project, options, {
    check: { files },
  });
  return {
    success,
    checked: files ? "compile" : "link",
    ...(budget && { budget }),
    ...(objectBytes && { objectBytes }),
    ...(diagnostics.length && { diagnostics: diagnostics.slice(0, 4) }),
    ...(diagnosticsTruncated || diagnostics.length > 4 ? { diagnosticsTruncated: true } : {}),
  };
}

async function runCCompiler(project, options, { check, pairing } = {}) {
  refuseOtherArguments(project, options);
  const { outputPath, timeoutMs = DEFAULT_TIMEOUT_MS, toolchainRoot, signal } = options;
  const root = await realpath(project.projectRoot);
  const { lcc, toolchainRoot: toolchain } = await findLcc(root, toolchainRoot);
  const startedAt = performance.now();
  const deadline = startedAt + timeoutMs;
  const build = await resolveOutputWithinRoot(root, "build");
  await mkdir(build, { recursive: true });
  await resolveOutputWithinRoot(root, build);
  const staging = await realpath(await mkdtemp(path.join(build, ".c-build-")));
  try {
    const descriptor = await onDiskName(project.projectPath);
    const {
      files,
      settings: descriptorSettings,
      advice,
      atlasExports,
    } = await stageCSources(root, staging, descriptor, options.runtimeVersion, check?.files);
    const digest = sourcesDigest(files);
    if (
      options.pocket &&
      (descriptorSettings.runtimeVersion !== 3 || descriptorSettings.standaloneSource || outputPath !== undefined)
    ) {
      throw new GameStudioProjectError(
        "INVALID_INPUT",
        "Use pocket only with the selected V3 runtime and its default output.",
      );
    }
    if (pairing && pairing.sourcesDigest !== digest) {
      throw new GameStudioProjectError("SOURCES_CHANGED", "Game changed between the two builds. Rebuild both targets.");
    }
    const artwork = descriptorSettings.runtimeVersion
      ? await checkArtwork(staging, files, descriptorSettings)
      : undefined;
    const settings = settingsForTarget(descriptorSettings, artwork?.target, artwork?.sgb);
    const standalone = Boolean(settings.standaloneSource);
    const extension = pairing ? ".pocket" : settings.colorMode === "dmg" ? ".gb" : ".gbc";
    const output = check ? undefined : await outputWithinGame(root, outputPath, extension);
    const available = files.map((file) => file.path).filter((file) => /^src\/.+\.[cs]$/.test(file));
    if (standalone && !available.includes(settings.standaloneSource)) {
      throw new GameStudioProjectError(
        "INVALID_C_SOURCES",
        `The standalone source ${settings.standaloneSource} is missing.`,
        settings.standaloneSource,
      );
    }
    const sources = check?.files ?? (standalone ? [settings.standaloneSource] : available);
    if (
      check?.files &&
      (!sources.length || new Set(sources).size !== sources.length || sources.some((file) => !available.includes(file)))
    ) {
      throw new GameStudioProjectError("INVALID_C_SOURCES", "List distinct existing src/ paths ending in .c or .s.");
    }
    if (sources.length === 0) {
      throw new GameStudioProjectError(
        "INVALID_C_SOURCES",
        "A C game needs at least one .c or .s file under src/.",
        "src",
      );
    }
    const objects = sources.map((source) => `build/obj/${source}.o`);
    const stagedRom = `build/game${extension}`;
    const linkArgs = check?.files
      ? undefined
      : standalone
        ? standaloneArguments(path.join(staging, settings.standaloneSource), stagedRom, settings.colorMode)
        : linkArguments(settings, objects, stagedRom);
    if (linkArgs && settings.runtimeVersion === 3 && sources.includes("src/baked/game_tracker.c")) {
      linkArgs.unshift(...(await stageTracker(toolchain, staging)));
    }
    const roots = { staging, gbdk: path.dirname(path.dirname(lcc)) };
    const targetArgs = pairing ? ["-msm83:ap"] : [];
    const cache = settings.runtimeVersion
      ? await compilationCache(roots, files, { ...settings, targetArgs })
      : undefined;
    const compiled = await compileAndLink({
      lcc,
      roots,
      deadline,
      signal,
      sources,
      objects,
      linkArgs,
      standalone,
      cache,
      targetArgs,
    });
    const { error, stop, exitCode, stdout, stderr } = combined(compiled.outcomes);
    const ok = !error && !stop && !compiled.outside;
    const linked = ok && linkArgs !== undefined;
    const checked = linked
      ? await cartridgeProblems(path.join(staging, stagedRom), { ...expectedCartridge(settings), pocket: !!pairing })
      : undefined;
    const memory =
      linked && !standalone ? await mapReport(path.join(staging, STAGED_MAP), compiled.placed, settings) : undefined;
    const calls =
      linked && settings.runtimeVersion === 3
        ? await checkCallBanks(path.join(staging, "build/game.noi"), sources, compiled.analysis, C_OUTPUT_BUDGET_BYTES)
        : [];
    const cancelled = stop?.cancelled === true || signal?.aborted === true;
    const timedOut = stop?.timedOut === true || (ok && performance.now() > deadline);
    const ended = [
      ...stopDiagnostics({ cancelled, timedOut, outputLimit: stop?.outputLimit, cProject: true }),
      ...(compiled.outside ? [outsideGameDiagnostic(compiled.outside)] : []),
      ...(memory?.diagnostics ?? []),
      ...calls,
      ...(checked?.problems.length
        ? [
            {
              severity: "error",
              code: "CARTRIDGE_CHECK_FAILED",
              message: `The built ROM failed its cartridge check: ${checked.problems.join(" ")}`,
              suggestedAction: "Read the build log. The previous output for this target was kept.",
            },
          ]
        : []),
    ];
    const success = ok && ended.length === 0;
    const report = summarizeBuildDiagnostics({
      builder: "gbdk",
      cProject: true,
      stdout,
      stderr,
      success,
      exitCode,
      authoring: [
        ...ended,
        ...(await cOutputDiagnostics({
          stdout,
          stderr,
          success,
          groupWarnings: settings.runtimeVersion === 3,
          atlasExports,
          staged: files.map((file) => file.path),
          onDisk: (name) => exists(path.join(staging, name)),
        })),
        ...(success && settings.runtimeVersion ? await compilerAdvice(staging, sources, objects) : []),
        ...advice,
      ],
    });
    // A failed link can still identify the units to split. Only inspect
    // successful, dependency-checked compilations. Routine builds pay no cost.
    const measure = settings.runtimeVersion === 3 && (check || options.measureObjects || !success);
    if (measure && !cancelled && !timedOut && !compiled.outside && sources.every((_, i) => compiled.outcomes[i]?.ok))
      report.objectBytes = await objectFootprint(staging, sources, objects);
    if (check) return { success, budget: memory?.budget, ...report };
    const debugInfo =
      success && settings.runtimeVersion
        ? {
            runtime: settings.runtimeVersion,
            ...(pairing && { target: "pocket", ...pairing }),
            types: typeTable(sources, compiled.analysis),
            wramBanks: Object.fromEntries(
              compiled.placed
                .filter(({ name }) => Object.hasOwn(settings.wramBanks, name))
                .map(({ name }) => [name, settings.wramBanks[name]]),
            ),
          }
        : undefined;
    const rom = success
      ? {
          ...checked.rom,
          path: await commitBuild(staging, output, stagedRom, standalone ? undefined : checked.rom.sha256, debugInfo),
        }
      : null;
    if (success && cache) await cache.commit(sources, objects, compiled);
    const args = [...targetArgs, ...linkArgs];
    const log = await writeBuildLog(root, output, {
      command: lcc,
      args,
      exitCode,
      stdout,
      stderr,
      stopped: ended,
    });
    return {
      result: {
        success,
        builder: "gbdk",
        ...(cache && { incremental: cache.stats }),
        command: lcc,
        args,
        exitCode,
        ...(success ? successfulBuildOutput(stdout, stderr, log.logPath !== undefined) : { stdout, stderr }),
        ...(cancelled ? { cancelled: true } : {}),
        ...(stop?.outputLimit ? { outputTruncated: true } : {}),
        ...report,
        ...(memory?.budget && { budget: compactBudget(memory.budget) }),
        durationMs: Math.round(performance.now() - startedAt),
        outputPath: output,
        ...log,
        rom,
      },
      sourcesDigest: digest,
      ...(settings.runtimeVersion === 3 && { systems: stagedSystems(files) }),
      ...(settings.runtimeVersion && { runtimeVersion: settings.runtimeVersion, ...artwork }),
    };
  } finally {
    await rm(staging, { recursive: true, force: true }).catch(() => {});
  }
}
