/** Optional early downloads. uv remains the authority on compatibility and verifies every wheel again. */
import { readFile, readdir } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { DEPENDENCY_CATALOG } from "./dependency-catalog.mjs";
import { downloadArchive } from "./setup-download.mjs";
import { assertOwnedPath, checkSetupAbort, ensureOwnedDirectory, lstatIfPresent, SetupIoError } from "./setup-io.mjs";

/** Validate the bundled uv lock before invoking the managed installer. */
export function parseResolvedRequirements(source) {
  if (source.length > 512 * 1024)
    throw new SetupIoError("INVALID_REQUIREMENTS", "Resolved Python requirements exceed their limit.");
  const logical = source
    .replace(/\\\r?\n/gu, " ")
    .split(/\r?\n/u)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"));
  const seen = new Set();
  const packages = logical.map((line) => {
    const match = /^([A-Za-z0-9][A-Za-z0-9._-]*)==([A-Za-z0-9.+!-]+)((?:\s+--hash=sha256:[a-f0-9]{64})+)$/u.exec(line);
    if (!match)
      throw new SetupIoError(
        "INVALID_REQUIREMENTS",
        "uv resolution contains a non-pinned, non-hashed, or non-registry requirement.",
      );
    const name = match[1].toLowerCase().replace(/[_.]+/gu, "-");
    if (seen.has(name))
      throw new SetupIoError("INVALID_REQUIREMENTS", "Resolved Python requirements contain duplicate distributions.");
    seen.add(name);
    return {
      name,
      version: match[2],
      allowedDistributionSha256: [...match[3].matchAll(/--hash=sha256:([a-f0-9]{64})/gu)].map((found) => found[1]),
    };
  });
  if (!packages.length || packages.length > 128)
    throw new SetupIoError("INVALID_REQUIREMENTS", "Resolved Python requirement count is invalid.");
  for (const [name, version] of [
    ["pyboy", DEPENDENCY_CATALOG.pyboy.installVersion],
    ["pillow", DEPENDENCY_CATALOG.pillow.installVersion],
  ])
    if (!packages.some((entry) => entry.name === name && entry.version === version))
      throw new SetupIoError(
        "INCOMPATIBLE_COMPONENT",
        "Resolved Python requirements changed a selected dependency pin.",
        { name, version },
      );
  return packages;
}

// URLs are just hints for the existing lock. A changed or incomplete set disables early downloads.
export function wheelReleases(catalog, packages, platform, minor) {
  const rows = catalog
    .trim()
    .split(/\r?\n/u)
    .map((line) => line.split("\t"))
    .filter(([target, abi]) => target === platform && (abi === minor || abi === "*"));
  if (rows.length !== packages.length) return;
  const releases = [];
  for (const { name, version, allowedDistributionSha256 } of packages) {
    const row = rows.find(([, , sha]) => allowedDistributionSha256.includes(sha));
    if (!row || !/^[a-f0-9]{2}\/[a-f0-9]{2}\/[a-f0-9]{60}\/[A-Za-z0-9._-]+\.whl$/u.test(row[3])) return;
    const archive = path.basename(row[3]);
    const [distribution, pinned] = archive.split("-");
    if (distribution.toLowerCase().replaceAll("_", "-") !== name || pinned !== version) return;
    releases.push({ archive, sha256: row[2], url: "https://files.pythonhosted.org/packages/" + row[3] });
  }
  return releases;
}

export async function prefetchWheels(context, minor, cacheOnly = false) {
  if (!["3.13", "3.14"].includes(minor)) return;
  if (context.platform === "darwin" && Number.parseInt(os.release(), 10) < 23) return;
  const root = context.setupRoot;
  const cache = path.join(root, "cache", "wheels");
  if (cacheOnly && !(await lstatIfPresent(cache))) return;
  const scripts = path.join(context.packageRoot, "scripts");
  const packages = parseResolvedRequirements(await readFile(path.join(scripts, "emulator-wheels.lock"), "utf8"));
  const catalog = await readFile(path.join(scripts, "emulator-wheels.tsv"), "utf8");
  const releases = wheelReleases(catalog, packages, context.platform + "-" + context.arch, minor);
  if (!releases || releases.length > 5) return;
  // Older and seeded installs may already have uv’s unpacked packages. Let uv reuse those offline.
  const uv = await assertOwnedPath(root, path.join(root, "cache", "uv"));
  if (!(await lstatIfPresent(cache)) && (await readdir(uv)).length) return;
  await ensureOwnedDirectory(root, cache);
  // A progressing download on a slow connection should not be restarted through the index.
  // The downloader also enforces an absolute limit on each transfer.
  const stop = new AbortController();
  const signal = context.signal ? AbortSignal.any([context.signal, stop.signal]) : stop.signal;
  async function fetchWheel(release) {
    const idle = setTimeout(() => stop.abort(), 8000);
    try {
      return await downloadArchive(
        release,
        { setupRoot: root, signal, onProgress: () => idle.refresh() },
        { attempts: 1, cacheOnly, maximumBytes: 32 * 1024 * 1024 },
      );
    } catch (error) {
      // uv needs the complete set. Stop outstanding downloads before falling back.
      stop.abort();
      throw error;
    } finally {
      clearTimeout(idle);
    }
  }
  const results = await Promise.allSettled(releases.map(fetchWheel));
  if (results.some((r) => r.status === "rejected" || !r.value)) return;
  return { minor, directories: results.map((r) => path.dirname(r.value.path)) };
}

export async function installWheels(context, command, { uvExecutable, pythonExecutable, pythonVersion, resolved }) {
  const install = (source) =>
    command(
      context,
      uvExecutable,
      [
        "--no-config",
        "pip",
        "install",
        "--python",
        pythonExecutable,
        "--require-hashes",
        "--requirements",
        resolved,
        "--only-binary",
        ":all:",
        "--no-sources",
        "--no-python-downloads",
        ...source,
      ],
      { label: "Install the verified emulator wheels" },
    );
  const minor = pythonVersion.split(".").slice(0, 2).join(".");
  // Repair may run without a broker hint, or after changing interpreters.
  const early = await context.wheels;
  const local = early?.minor === minor ? early : await prefetchWheels(context, minor, true).catch(() => undefined);
  checkSetupAbort(context.signal);
  if (local) {
    try {
      await install([
        "--no-index",
        "--no-cache",
        ...local.directories.flatMap((directory) => ["--find-links", directory]),
      ]);
      return "locked-archives";
    } catch (error) {
      // A wheel may not support this specific interpreter or OS. Let uv select another locked build.
      // Preserve evidence of an uncertain process exit even when the signal is already aborted.
      if (error.code !== "COMMAND_FAILED" || error.details?.exitObserved !== true) throw error;
      checkSetupAbort(context.signal);
    }
  }
  await install(["--default-index", "https://pypi.org/simple"]);
  return "uv";
}
