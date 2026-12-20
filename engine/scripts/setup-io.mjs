/** I/O for explicitly selected setup operations. Never called by passive doctor. */
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { constants, lstatSync, realpathSync } from "node:fs";
import { chmod, copyFile, lstat, mkdir, open, readdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { SETUP_IO_LIMITS, SetupIoError, checkSetupAbort, isPathWithin, lstatIfPresent } from "./script-paths.mjs";
import { archiveName, inspectTarArchive, inspectTarWithDigest, visitTar, writeAll } from "./setup-tar.mjs";

export { SETUP_IO_LIMITS, SetupIoError, checkSetupAbort, inspectTarArchive, lstatIfPresent as metadata };

const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");
const progress = (context, event) => {
  context.onProgress?.(event);
};

/** A parent-held lock/root marker grants ownership; this helper checks path confinement. */
export async function assertOwnedPath(root, filename, { allowMissing = false } = {}) {
  if (!path.isAbsolute(root) || !path.isAbsolute(filename) || !isPathWithin(root, filename))
    throw new SetupIoError("UNSAFE_PATH", "Setup write path must remain inside its explicit owned root.", {
      root,
      path: filename,
    });
  const resolvedRoot = path.resolve(root);
  // Keep each short ancestor walk together in this installer worker. Extraction
  // still yields for every file, without a thread-pool round trip per ancestor.
  const rootEntry = lstatSync(resolvedRoot, { throwIfNoEntry: false });
  if (!rootEntry?.isDirectory() || rootEntry.isSymbolicLink() || realpathSync.native(resolvedRoot) !== resolvedRoot)
    throw new SetupIoError(
      "UNSAFE_PATH",
      "The owned setup root must be a real directory, without links or junctions.",
      { root },
    );
  let current = resolvedRoot;
  for (const component of path.relative(resolvedRoot, path.resolve(filename)).split(path.sep).filter(Boolean)) {
    current = path.join(current, component);
    const entry = lstatSync(current, { throwIfNoEntry: false });
    if (!entry) {
      if (allowMissing) return path.resolve(filename);
      throw new SetupIoError("MISSING_PATH", "Required setup path is missing.", { path: current });
    }
    if (entry.isSymbolicLink() || realpathSync.native(current) !== current)
      throw new SetupIoError("UNSAFE_PATH", "Setup paths cannot traverse a symbolic link or junction.", {
        path: current,
      });
  }
  return path.resolve(filename);
}

export async function ensureOwnedDirectory(root, filename) {
  // Extraction usually writes another file to an existing directory. Check every
  // ancestor once on that path, reserving repeated checks for actual creation.
  if (isPathWithin(root, filename) && (await lstatIfPresent(filename))?.isDirectory()) {
    return assertOwnedPath(root, filename);
  }
  await assertOwnedPath(root, filename, { allowMissing: true });
  let current = path.resolve(root);
  for (const component of path.relative(current, path.resolve(filename)).split(path.sep).filter(Boolean)) {
    current = path.join(current, component);
    const entry = await lstatIfPresent(current);
    if (!entry) await mkdir(current, { mode: 0o700 });
    else if (!entry.isDirectory() || entry.isSymbolicLink())
      throw new SetupIoError("UNSAFE_PATH", "A setup directory is occupied by a non-directory or link.", {
        path: current,
      });
    await assertOwnedPath(root, current);
  }
  return path.resolve(filename);
}

export async function setupSha256File(filename, maximumBytes = SETUP_IO_LIMITS.archiveBytes) {
  const before = await lstat(filename);
  if (!before.isFile() || before.isSymbolicLink() || before.size > maximumBytes)
    throw new SetupIoError("INVALID_FILE", "Setup requires a bounded regular file.", { path: filename });
  const handle = await open(filename, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0));
  try {
    const opened = await handle.stat();
    if (opened.dev !== before.dev || opened.ino !== before.ino || opened.size !== before.size)
      throw new SetupIoError("FILE_CHANGED", "A setup input changed while opening.", { path: filename });
    const hash = createHash("sha256");
    let bytes = 0;
    for await (const chunk of handle.createReadStream({ autoClose: false })) {
      bytes += chunk.length;
      if (bytes > maximumBytes) throw new SetupIoError("SIZE_LIMIT", "Setup input exceeds its size limit.");
      hash.update(chunk);
    }
    const after = await handle.stat();
    if (bytes !== opened.size || after.size !== opened.size || after.mtimeMs !== opened.mtimeMs)
      throw new SetupIoError("FILE_CHANGED", "A setup input changed while reading.", { path: filename });
    return { sha256: hash.digest("hex"), bytes };
  } finally {
    await handle.close();
  }
}

async function extractionFile(ownedRoot, destination, entry) {
  const filename = path.join(destination, ...entry.path.split("/"));
  await ensureOwnedDirectory(ownedRoot, entry.directory ? filename : path.dirname(filename));
  if (entry.directory) return undefined;
  await assertOwnedPath(ownedRoot, filename, { allowMissing: true });
  return open(
    filename,
    constants.O_WRONLY | constants.O_CREAT | constants.O_EXCL | (constants.O_NOFOLLOW ?? 0),
    entry.mode,
  );
}

/** No extraction begins until the entire archive's entry map passes preflight. */
// The package is digest-pinned. Materialize only the selected runtime module, never package scripts.
export async function extractModule(filename, destination, pin, context) {
  await assertOwnedPath(context.setupRoot, filename);
  let found = false;
  await visitTar(
    filename,
    { signal: context.signal, limits: { ...SETUP_IO_LIMITS, archiveBytes: pin.bytes, fileBytes: 4 * 1024 * 1024 } },
    async (entry) => {
      if (entry.path !== pin.member) return;
      if (found || entry.directory || entry.size !== pin.fileBytes)
        throw new SetupIoError("INVALID_ARCHIVE", "Invalid compiler module.");
      found = true;
      return extractionFile(context.setupRoot, destination, { ...entry, path: pin.path, mode: 0o600 });
    },
  );
  if (!found) throw new SetupIoError("INVALID_ARCHIVE", "Compiler module missing.");
}

export async function extractArchive(filename, destination, context, { format, limits = SETUP_IO_LIMITS } = {}) {
  checkSetupAbort(context.signal);
  const kind = format ?? (/\.(?:tar\.gz|tgz)$/iu.test(filename) ? "tar.gz" : undefined);
  if (kind !== "tar.gz") throw new SetupIoError("INVALID_ARCHIVE", "Setup archive format must be gzip TAR.");
  await assertOwnedPath(context.setupRoot, filename);
  await assertOwnedPath(context.setupRoot, destination, { allowMissing: true });
  if (await lstatIfPresent(destination))
    throw new SetupIoError("DESTINATION_EXISTS", "Archive extraction requires a fresh, absent destination.", {
      path: destination,
    });
  const options = { signal: context.signal, limits };
  const inspected = await inspectTarWithDigest(filename, options);
  await ensureOwnedDirectory(context.setupRoot, path.dirname(destination));
  await mkdir(destination, { mode: 0o700 });
  progress(context, {
    phase: "extract-start",
    archive: path.basename(filename),
    entries: inspected.entries,
    extractedBytes: inspected.extractedBytes,
  });
  let index = 0;
  const after = await visitTar(filename, options, async (entry) => {
    const expected = inspected.manifest[index++];
    if (
      !expected ||
      entry.path !== expected.path ||
      entry.directory !== expected.directory ||
      entry.size !== expected.size ||
      entry.mode !== expected.mode
    )
      throw new SetupIoError("FILE_CHANGED", "TAR changed after preflight.");
    return extractionFile(context.setupRoot, destination, entry);
  });
  if (index !== inspected.entries) throw new SetupIoError("FILE_CHANGED", "TAR entry count changed after preflight.");
  if (after.sha256 !== inspected.sha256 || after.bytes !== inspected.bytes)
    throw new SetupIoError("FILE_CHANGED", "Archive changed while extracting.");
  return {
    path: destination,
    entries: inspected.entries,
    extractedBytes: inspected.extractedBytes,
    archiveSha256: inspected.sha256,
  };
}

/** Copy only regular files/directories, never links; destination must not exist. */
export async function copySetupTree(
  source,
  destination,
  context,
  { sourceRoot = context.setupRoot, limits = SETUP_IO_LIMITS, omitExamples = false } = {},
) {
  await assertOwnedPath(sourceRoot, source);
  await assertOwnedPath(context.setupRoot, destination, { allowMissing: true });
  if (await lstatIfPresent(destination))
    throw new SetupIoError("DESTINATION_EXISTS", "Setup copy requires a fresh destination.", { path: destination });
  const records = [];
  let totalBytes = 0;
  async function visit(current, relative) {
    checkSetupAbort(context.signal);
    await assertOwnedPath(sourceRoot, current);
    const entry = await lstat(current);
    if (!entry.isDirectory() && !entry.isFile())
      throw new SetupIoError("UNSAFE_PATH", "Setup copy refuses non-file entries.", { path: current });
    if (relative) archiveName(relative);
    if (omitExamples && relative === "examples" && entry.isDirectory()) return;
    records.push({
      relative,
      directory: entry.isDirectory(),
      size: entry.size,
      dev: entry.dev,
      ino: entry.ino,
      mtimeMs: entry.mtimeMs,
      mode: entry.mode & 0o111 ? 0o755 : 0o644,
    });
    if (records.length > limits.entries) throw new SetupIoError("SIZE_LIMIT", "Setup tree has too many entries.");
    if (entry.isDirectory())
      for (const name of (await readdir(current)).sort())
        await visit(path.join(current, name), relative ? relative + "/" + name : name);
    else {
      totalBytes += entry.size;
      if (entry.size > limits.fileBytes || totalBytes > limits.extractedBytes)
        throw new SetupIoError("SIZE_LIMIT", "Setup tree exceeds its copy limits.");
    }
  }
  await visit(source, "");
  // Parents must exist before file workers start. A single-file copy has no directory record.
  const files = [];
  for (const entry of records) {
    checkSetupAbort(context.signal);
    const output = path.join(destination, entry.relative);
    if (entry.directory) await ensureOwnedDirectory(context.setupRoot, output);
    else files.push({ entry, output });
  }
  if (files.length && !files[0].entry.relative)
    await ensureOwnedDirectory(context.setupRoot, path.dirname(destination));
  async function copy({ entry, output }) {
    await assertOwnedPath(context.setupRoot, path.dirname(output));
    const input = path.join(source, ...entry.relative.split("/").filter(Boolean));
    await assertOwnedPath(sourceRoot, input);
    const sourceFile = await open(input, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0));
    let outputFile;
    try {
      outputFile = await open(
        output,
        constants.O_WRONLY | constants.O_CREAT | constants.O_EXCL | (constants.O_NOFOLLOW ?? 0),
        entry.mode,
      );
      const before = await sourceFile.stat();
      if (
        !before.isFile() ||
        before.dev !== entry.dev ||
        before.ino !== entry.ino ||
        before.size !== entry.size ||
        before.mtimeMs !== entry.mtimeMs
      )
        throw new SetupIoError("FILE_CHANGED", "Setup source changed before copying.");
      let count = 0;
      for await (const chunk of sourceFile.createReadStream({ autoClose: false })) {
        count += chunk.length;
        if (count > entry.size) throw new SetupIoError("FILE_CHANGED", "Setup source changed during copy.");
        await writeAll(outputFile, chunk);
      }
      const after = await sourceFile.stat();
      if (count !== entry.size || before.mtimeMs !== after.mtimeMs || before.size !== after.size)
        throw new SetupIoError("FILE_CHANGED", "Setup source changed during copy.");
    } finally {
      await sourceFile.close();
      await outputFile?.close();
    }
  }
  let next = 0,
    failure;
  async function worker() {
    try {
      while (!failure && next < files.length) {
        checkSetupAbort(context.signal);
        await copy(files[next++]);
      }
    } catch (error) {
      failure ??= error;
    }
  }
  await Promise.all(Array.from({ length: Math.min(4, files.length) }, worker));
  if (failure) throw failure;
  return { path: destination, entries: records.length, bytes: totalBytes };
}

// Keep installed Python files independent of the cache even on filesystems
// where uv would fall back from clones to hard links.
async function wheelLinkMode(context) {
  if (!constants.COPYFILE_FICLONE_FORCE) return "copy";
  const source = path.join(context.setupRoot, "config", "empty-user-npmrc");
  const destination = path.join(context.stageRoot, "wheel-clone-check");
  try {
    await copyFile(source, destination, constants.COPYFILE_EXCL | constants.COPYFILE_FICLONE_FORCE);
  } catch {
    return "copy";
  }
  await unlink(destination);
  return "clone";
}

/** Child-specific environment: no user package-manager config, hooks, or injection. */
export async function setupEnvironment(context) {
  const names = [
    "downloads",
    "partial",
    "quarantine/downloads",
    "tmp",
    "cache",
    "cache/npm",
    "cache/node-gyp",
    "cache/yarn-global",
    "cache/uv",
    "config",
    "config/xdg",
    "data",
    "data/xdg",
    "python",
    "bin",
    "uv-tools",
  ];
  for (const name of names)
    await ensureOwnedDirectory(context.setupRoot, path.join(context.setupRoot, ...name.split("/")));
  // npm refuses loading one physical file at both user and global precedence.
  const userConfig = path.join(context.setupRoot, "config", "empty-user-npmrc");
  const globalConfig = path.join(context.setupRoot, "config", "empty-global-npmrc");
  for (const config of [userConfig, globalConfig]) {
    if (!(await lstatIfPresent(config))) await writeFile(config, "", { flag: "wx", mode: 0o600 });
    await assertOwnedPath(context.setupRoot, config);
    const configuration = await lstat(config);
    if (!configuration.isFile() || configuration.size !== 0)
      throw new SetupIoError("UNSAFE_CONFIGURATION", "Owned empty package-manager configuration was modified.", {
        path: config,
      });
  }
  const original = new Map();
  for (const [name, value] of Object.entries(context.environment ?? process.env)) {
    if (value === undefined) continue;
    original.set(name.toUpperCase(), String(value));
  }
  const env = {};
  for (const name of ["LANG", "LC_ALL", "LC_CTYPE", "HTTPS_PROXY", "HTTP_PROXY", "NO_PROXY"])
    if (original.has(name)) env[name] = original.get(name);
  const executables = [path.dirname(context.nodeExecutable), "/usr/bin", "/bin", "/usr/sbin", "/sbin"];
  Object.assign(env, {
    PATH: executables.join(":"),
    TMP: path.join(context.setupRoot, "tmp"),
    TEMP: path.join(context.setupRoot, "tmp"),
    TMPDIR: path.join(context.setupRoot, "tmp"),
    XDG_CACHE_HOME: path.join(context.setupRoot, "cache"),
    XDG_CONFIG_HOME: path.join(context.setupRoot, "config", "xdg"),
    XDG_DATA_HOME: path.join(context.setupRoot, "data", "xdg"),
    npm_config_cache: path.join(context.setupRoot, "cache", "npm"),
    npm_config_userconfig: userConfig,
    npm_config_globalconfig: globalConfig,
    npm_config_devdir: path.join(context.setupRoot, "cache", "node-gyp"),
    npm_config_registry: "https://registry.npmjs.org/",
    npm_config_audit: "false",
    npm_config_fund: "false",
    YARN_RC_FILENAME: ".codex-setup-yarnrc.yml",
    YARN_ENABLE_GLOBAL_CACHE: "true",
    YARN_GLOBAL_FOLDER: path.join(context.setupRoot, "cache", "yarn-global"),
    YARN_NODE_LINKER: "node-modules",
    YARN_NPM_REGISTRY_SERVER: "https://registry.npmjs.org",
    YARN_ENABLE_TELEMETRY: "0",
    YARN_CHECKSUM_BEHAVIOR: "throw",
    YARN_ENABLE_IMMUTABLE_INSTALLS: "true",
    UV_CACHE_DIR: path.join(context.setupRoot, "cache", "uv"),
    UV_PYTHON_INSTALL_DIR: path.join(context.setupRoot, "python"),
    UV_PYTHON_BIN_DIR: path.join(context.setupRoot, "bin"),
    UV_PYTHON_INSTALL_BIN: "0",
    UV_PYTHON_INSTALL_REGISTRY: "0",
    UV_TOOL_DIR: path.join(context.setupRoot, "uv-tools"),
    UV_TOOL_BIN_DIR: path.join(context.setupRoot, "bin"),
    UV_NO_CONFIG: "1",
    UV_NO_SOURCES: "1",
    UV_NO_PROGRESS: "1",
    // Use copy-on-write for the wheel cache on filesystems that support it.
    UV_LINK_MODE: await wheelLinkMode(context),
    UV_PYTHON_PREFERENCE: "only-managed",
    UV_INDEX_URL: "https://pypi.org/simple",
    PIP_CONFIG_FILE: userConfig,
    PIP_DISABLE_PIP_VERSION_CHECK: "1",
    PYTHONNOUSERSITE: "1",
    PYTHONDONTWRITEBYTECODE: "1",
    PYTHONSAFEPATH: "1",
    ELECTRON_SKIP_BINARY_DOWNLOAD: "1",
    NO_COLOR: "1",
    CI: "1",
  });
  return env;
}

async function killTree(child, force) {
  if (!child.pid) return;
  const alive = () => {
    try {
      process.kill(-child.pid, 0);
      return true;
    } catch (error) {
      if (error.code === "ESRCH") return false;
      throw error;
    }
  };
  const send = (signal) => {
    try {
      process.kill(-child.pid, signal);
    } catch (error) {
      if (error.code !== "ESRCH") throw error;
    }
  };
  if (!alive()) return;
  const started = Date.now();
  send(force ? "SIGKILL" : "SIGTERM");
  let escalated = force;
  while (alive()) {
    const elapsed = Date.now() - started;
    if (!escalated && elapsed >= 1500) {
      send("SIGKILL");
      escalated = true;
    }
    if (elapsed >= 6500)
      throw new SetupIoError(
        "PROCESS_CLEANUP_UNCONFIRMED",
        "The owned setup process group is still present after cancellation.",
        { pid: child.pid },
      );
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
}

function createTailBuffer(limit) {
  let chunks = [];
  let head = 0;
  let bytes = 0;
  let truncated = false;
  return {
    append(chunk) {
      const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      if (buffer.length === 0) return;
      if (buffer.length >= limit) {
        if (bytes + buffer.length > limit) truncated = true;
        chunks = [buffer.subarray(buffer.length - limit)];
        head = 0;
        bytes = limit;
        return;
      }
      chunks.push(buffer);
      bytes += buffer.length;
      if (bytes > limit) {
        truncated = true;
        while (head < chunks.length && bytes - chunks[head].length >= limit) {
          bytes -= chunks[head].length;
          head += 1;
        }
        if (bytes > limit && head < chunks.length) {
          const excess = bytes - limit;
          chunks[head] = chunks[head].subarray(excess);
          bytes = limit;
        }
        if (head > 64 && head * 2 >= chunks.length) {
          chunks = chunks.slice(head);
          head = 0;
        }
      }
    },
    get truncated() {
      return truncated;
    },
    toString() {
      const active = head === 0 ? chunks : chunks.slice(head);
      if (active.length === 0) return "";
      if (active.length === 1) return active[0].toString("utf8");
      return Buffer.concat(active, bytes).toString("utf8");
    },
  };
}

/** Bounded logs and cancellation of the owned process group, not only its shell. */
export async function runSetupCommand(command, args, options = {}) {
  const {
    cwd,
    env,
    signal,
    onProgress,
    timeoutMs = 30 * 60_000,
    maxOutputBytes = 65536,
    platform = process.platform,
    spawnImpl = spawn,
    terminateTree = killTree,
  } = options;
  checkSetupAbort(signal);
  if (
    !Number.isSafeInteger(maxOutputBytes) ||
    maxOutputBytes < 1 ||
    maxOutputBytes > 1024 * 1024 ||
    !Number.isSafeInteger(timeoutMs) ||
    timeoutMs < 1 ||
    timeoutMs > 60 * 60_000
  )
    throw new SetupIoError("INVALID_COMMAND", "Setup command output/time limits are invalid.");
  if (
    !path.isAbsolute(command) ||
    !path.isAbsolute(cwd) ||
    !Array.isArray(args) ||
    args.some((arg) => typeof arg !== "string" || arg.includes("\0"))
  )
    throw new SetupIoError(
      "INVALID_COMMAND",
      "Setup subprocesses require explicit absolute executable/cwd paths and string arguments.",
    );
  return new Promise((resolve, reject) => {
    const stdout = createTailBuffer(maxOutputBytes);
    const stderr = createTailBuffer(maxOutputBytes);
    let primary;
    let closed = false;
    let settled = false;
    let escalation;
    let cleanupDeadline;
    const cleanupErrors = [];
    const cleanup = [];
    let child;
    try {
      child = spawnImpl(command, args, {
        cwd,
        env,
        shell: false,
        windowsHide: true,
        detached: true,
        stdio: ["ignore", "pipe", "pipe"],
      });
    } catch (error) {
      reject(
        new SetupIoError(
          "COMMAND_SPAWN_FAILED",
          "The selected setup executable could not be started.",
          { exitObserved: true, execution: "not-started", cleanupErrors: [] },
          error,
        ),
      );
      return;
    }
    const label = options.label ?? path.basename(command);
    const started = Date.now();
    child.stdout?.on("data", (chunk) => stdout.append(chunk));
    child.stderr?.on("data", (chunk) => stderr.append(chunk));
    const finish = async (code, exitSignal, exitObserved) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      clearInterval(heartbeat);
      clearTimeout(escalation);
      clearTimeout(cleanupDeadline);
      signal?.removeEventListener("abort", abort);
      await Promise.allSettled(cleanup);
      const result = {
        stdout: stdout.toString(),
        stderr: stderr.toString(),
        outputTruncated: stdout.truncated || stderr.truncated,
        exitCode: code,
        signal: exitSignal,
        leaderExitObserved: exitObserved,
        exitObserved: exitObserved && cleanupErrors.length === 0,
        pid: child.pid,
        cleanupErrors,
        cleanupMechanism: "unix-process-group",
      };
      if (primary || code !== 0 || cleanupErrors.length)
        reject(
          new SetupIoError(
            primary?.code ?? (cleanupErrors.length ? "PROCESS_CLEANUP_UNCONFIRMED" : "COMMAND_FAILED"),
            primary?.message ??
              `${label} exited with ${code ?? exitSignal ?? "unknown status"}; cleanup failures: ${cleanupErrors.join("; ")}.`,
            { ...result, label },
            primary,
          ),
        );
      else resolve(result);
    };
    const terminate = (force) => {
      const promise = Promise.resolve()
        .then(() => terminateTree(child, force, { ...options, platform, env }))
        .catch((error) => {
          cleanupErrors.push(String(error.message ?? error));
          try {
            child.kill(force ? "SIGKILL" : "SIGTERM");
          } catch (fallback) {
            cleanupErrors.push(String(fallback.message ?? fallback));
          }
        });
      cleanup.push(promise);
    };
    const stop = (error) => {
      if (primary || closed) return;
      primary = error;
      terminate(false);
      escalation = setTimeout(() => {
        if (!closed) terminate(true);
      }, 1500);
      cleanupDeadline = setTimeout(() => {
        if (!closed) void finish(undefined, undefined, false);
      }, 8000);
    };
    const abort = () =>
      stop(new SetupIoError("ABORT_ERR", `${label} was cancelled; waiting for owned subprocess cleanup.`));
    const emit = (event) => {
      try {
        onProgress?.(event);
      } catch (error) {
        stop(
          new SetupIoError(
            "PROGRESS_FAILED",
            "Setup progress reporting failed; the owned subprocess is being stopped.",
            {},
            error,
          ),
        );
      }
    };
    const timeout = setTimeout(
      () => stop(new SetupIoError("COMMAND_TIMEOUT", `${label} exceeded its setup time limit.`)),
      timeoutMs,
    );
    const heartbeat = setInterval(
      () => emit({ phase: "command-running", label, elapsedMs: Date.now() - started }),
      15000,
    );
    timeout.unref?.();
    heartbeat.unref?.();
    child.once("error", (error) => {
      if (!child.pid) {
        primary ??= error;
        void finish(undefined, undefined, true);
      } else stop(error);
    });
    child.once("close", (code, exitSignal) => {
      closed = true;
      // A normal leader exit must not leave daemons in its Unix group; cancellation already cleans the group.
      if (child.pid && cleanup.length === 0) terminate(true);
      void finish(code, exitSignal, true);
    });
    signal?.addEventListener("abort", abort, { once: true });
    emit({ phase: "command-start", label, pid: child.pid });
    if (signal?.aborted) abort();
  });
}

export async function writeSetupJson(root, filename, value) {
  await assertOwnedPath(root, filename, { allowMissing: true });
  await ensureOwnedDirectory(root, path.dirname(filename));
  const bytes = Buffer.from(JSON.stringify(value, null, 2) + "\n");
  await writeFile(filename, bytes, { flag: "wx", mode: 0o600 });
  return { path: filename, sha256: digest(bytes) };
}

export async function makeSetupExecutable(root, filename) {
  await assertOwnedPath(root, filename);
  if (!(await lstat(filename)).isFile())
    throw new SetupIoError("INVALID_FILE", "Expected a regular executable file.", { path: filename });
  await chmod(filename, 0o755);
}
