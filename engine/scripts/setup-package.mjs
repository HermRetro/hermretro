/** Reconstruct the reviewed compiler in the installer's private stage. */
import { createHash } from "node:crypto";
import { lstat, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { downloadArchive } from "./setup-download.mjs";
import { getCompilerDownloads, getCompilerFiles } from "./dependency-catalog.mjs";
import {
  assertOwnedPath,
  checkSetupAbort,
  ensureOwnedDirectory,
  extractModule,
  setupSha256File,
  SetupIoError,
} from "./setup-io.mjs";

async function workers(items, count, signal, task) {
  const queue = items.values();
  let failure;
  async function work() {
    try {
      for (const item of queue) {
        if (failure) return;
        checkSetupAbort(signal);
        await task(item);
      }
    } catch (error) {
      failure ??= error;
    }
  }
  // No work may outlive the stage or the setup lock, even on cancellation.
  await Promise.all(Array.from({ length: count }, work));
  if (failure) throw failure;
}

function mismatch(name) {
  throw new SetupIoError("CHECKSUM_MISMATCH", "Unexpected compiler file: " + name);
}

async function verify(root, pin) {
  const file = path.join(root, pin.path);
  await assertOwnedPath(root, file);
  const actual = await setupSha256File(file, pin.fileBytes ?? pin.bytes);
  if (actual.sha256 !== (pin.fileSha256 ?? pin.sha256)) mismatch(pin.path);
}

// An existing application CLI need not contain the version of Binjgb the player uses.
export async function ensurePlayerRuntime(executable, context, download = downloadArchive) {
  const pin = getCompilerDownloads().find((item) => item.archive === "binjgb.wasm");
  const app = path.resolve(path.dirname(executable), "../..");
  try {
    await verify(app, pin);
  } catch {
    checkSetupAbort(context.signal);
    await download(pin, context, { maximumBytes: pin.bytes });
  }
}

export async function verifyCompilerDownloads(root) {
  await workers(getCompilerDownloads(), 4, undefined, (pin) => verify(root, pin));
}

export async function assembleCompiler(context, release) {
  const target = path.join(context.stageRoot, "gb-studio");
  const source = path.join(context.packageRoot, "third-party", "gb-studio", release.version, "source");
  const compilerFiles = getCompilerFiles();
  const names = Object.keys(compilerFiles);
  const dirs = new Set([...names, ...release.downloads.map((pin) => pin.path)].map((name) => path.dirname(name)));
  for (const dir of dirs) {
    checkSetupAbort(context.signal);
    await ensureOwnedDirectory(context.setupRoot, path.join(target, dir));
  }
  // Separate queues so the player can become available while JS and artwork are copied.
  const copies = workers(names, 8, context.signal, async (name) => {
    const file = path.join(source, name.replace(/^node_modules\//u, "shims/"));
    await assertOwnedPath(context.packageRoot, file);
    const entry = await lstat(file);
    if (!entry.isFile() || entry.size > 8 * 1024 * 1024) mismatch(name);
    const data = await readFile(file);
    if (createHash("sha256").update(data).digest("hex") !== compilerFiles[name]) mismatch(name);
    await writeFile(path.join(target, name), data, { flag: "wx", mode: 0o600 });
  });
  const progress = new Map();
  const total = release.downloads.reduce((sum, pin) => sum + pin.bytes, 0);
  function forDownload(pin) {
    return {
      ...context,
      onProgress(event) {
        if (event.phase === "download-complete" || event.phase === "downloading") {
          progress.set(pin.path, event.bytes);
          if (event.phase === "downloading")
            event = { ...event, bytes: [...progress.values()].reduce((a, b) => a + b, 0), total };
        }
        context.onProgress?.(event);
      },
    };
  }
  const downloads = workers(release.downloads, 4, context.signal, (pin) =>
    (context.io.installDependency ?? installDependency)(forDownload(pin), target, pin),
  );
  for (const result of await Promise.allSettled([copies, downloads]))
    if (result.status === "rejected") throw result.reason;
  return target;
}

async function installDependency(context, target, pin) {
  const download = await context.io.downloadArchive(pin, context, { maximumBytes: pin.bytes });
  await assertOwnedPath(context.setupRoot, download.path);
  if (pin.member) await extractModule(download.path, target, pin, context);
  else {
    if ((await lstat(download.path)).size !== pin.bytes) mismatch(pin.path);
    await writeFile(path.join(target, pin.path), await readFile(download.path), { flag: "wx", mode: 0o600 });
  }
  await verify(target, pin);
}
