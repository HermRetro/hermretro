/** Resumable transfers for the locked setup root. Only a verified archive enters downloads/. */
import { randomUUID } from "node:crypto";
import { constants } from "node:fs";
import { lstat, open, rename } from "node:fs/promises";
import path from "node:path";
import { Readable, Transform } from "node:stream";
import { pipeline } from "node:stream/promises";
import { setTimeout as delay } from "node:timers/promises";
import {
  assertOwnedPath,
  checkSetupAbort,
  ensureOwnedDirectory,
  metadata,
  SETUP_IO_LIMITS,
  setupSha256File,
  SetupIoError,
} from "./setup-io.mjs";

const HTTPS_HOSTS = new Set([
  "github.com",
  "codeload.github.com",
  "objects.githubusercontent.com",
  "release-assets.githubusercontent.com",
  "registry.npmjs.org",
  "nodejs.org",
  "files.pythonhosted.org",
]);
function trustedUrl(value) {
  const selected = new URL(value);
  if (
    selected.protocol !== "https:" ||
    selected.username ||
    selected.password ||
    (selected.port && selected.port !== "443") ||
    !HTTPS_HOSTS.has(selected.hostname)
  )
    throw new SetupIoError("UNTRUSTED_DOWNLOAD", "Setup refused a non-official HTTPS download or redirect.", {
      origin: selected.origin,
    });
  return selected;
}

async function quarantine(context, filename, reason) {
  const destinationRoot = await ensureOwnedDirectory(
    context.setupRoot,
    path.join(context.setupRoot, "quarantine", "downloads"),
  );
  await assertOwnedPath(context.setupRoot, filename);
  const destination = path.join(destinationRoot, path.basename(filename) + "." + randomUUID() + "." + reason);
  await rename(filename, destination);
  context.onProgress?.({ phase: "download-quarantined", path: destination, reason });
  return destination;
}

/** Partial files can supply a prefix but never substitute for a verified cache hit. */
export async function downloadArchive(
  release,
  context,
  {
    fetchImpl = globalThis.fetch,
    timeoutMs = 20 * 60_000,
    maximumBytes = SETUP_IO_LIMITS.archiveBytes,
    attempts = 3,
    cacheOnly = false,
    backoffMs = 750,
  } = {},
) {
  checkSetupAbort(context.signal);
  if (
    !release ||
    !/^[a-f0-9]{64}$/u.test(release.sha256) ||
    !/^[A-Za-z0-9][A-Za-z0-9._-]{0,199}$/u.test(release.archive)
  )
    throw new SetupIoError("INVALID_RELEASE", "Setup download requires a pinned SHA-256 and safe archive basename.");
  trustedUrl(release.url);
  // uv needs the original wheel basename to identify its package and platform tags.
  const wheel = release.archive.endsWith(".whl");
  const cache = await ensureOwnedDirectory(
    context.setupRoot,
    wheel ? path.join(context.setupRoot, "cache", "wheels", release.sha256) : path.join(context.setupRoot, "downloads"),
  );
  const destination = path.join(cache, wheel ? release.archive : release.sha256 + "-" + release.archive);
  await assertOwnedPath(context.setupRoot, destination, { allowMissing: true });
  const quarantined = [];
  if (await metadata(destination)) {
    const cached = await lstat(destination);
    if (!cached.isFile() || cached.isSymbolicLink())
      throw new SetupIoError("UNSAFE_PATH", "The owned archive cache contains a non-file entry.", {
        path: destination,
      });
    const existing = cached.size <= maximumBytes ? await setupSha256File(destination, maximumBytes) : undefined;
    if (existing?.sha256 === release.sha256)
      return { path: destination, ...existing, source: release.url, reused: true, quarantined };
    try {
      quarantined.push(await quarantine(context, destination, "checksum-mismatch"));
    } catch (cleanupError) {
      const mismatch = new SetupIoError(
        "CHECKSUM_MISMATCH",
        "The cached archive does not match its packaged SHA-256 or size limit.",
        { source: release.url, expected: release.sha256, actual: existing?.sha256 },
      );
      throw new SetupIoError(
        mismatch.code,
        mismatch.message,
        {
          ...mismatch.details,
          cachePath: destination,
          quarantined,
          quarantineConfirmed: false,
          retryStopped: true,
          quarantineError: {
            code: cleanupError.code ?? "QUARANTINE_FAILED",
            message: String(cleanupError.message ?? cleanupError),
          },
        },
        mismatch,
      );
    }
  }
  if (cacheOnly) return;
  const pending = await ensureOwnedDirectory(context.setupRoot, path.join(context.setupRoot, "partial"));
  const partial = path.join(pending, release.sha256);
  const limit = Math.min(Math.max(attempts, 1), 3);
  for (let attempt = 1; ; attempt++) {
    checkSetupAbort(context.signal);
    await assertOwnedPath(context.setupRoot, partial, { allowMissing: true });
    const file = await metadata(partial);
    if (file && (!file.isFile() || file.nlink !== 1))
      throw new SetupIoError("UNSAFE_PATH", "Setup requires a regular, unshared partial archive.");
    if (file && file.size > maximumBytes) quarantined.push(await quarantine(context, partial, "oversized"));
    const prefix = file?.size && file.size <= maximumBytes ? await setupSha256File(partial, maximumBytes) : null;
    const timeout = new AbortController();
    const timer = setTimeout(() => timeout.abort(), timeoutMs);
    timer.unref?.();
    const signal = context.signal ? AbortSignal.any([context.signal, timeout.signal]) : timeout.signal;
    let resumed = false;
    try {
      if (prefix?.sha256 !== release.sha256) {
        resumed = await transfer({ context, release, partial, prefix, fetchImpl, signal, maximumBytes, attempt });
      }
      checkSetupAbort(context.signal);
      context.onProgress?.({ phase: "verifying" });
      const { sha256, bytes } = await setupSha256File(partial, maximumBytes);
      if (sha256 !== release.sha256) {
        throw new SetupIoError("CHECKSUM_MISMATCH", "The downloaded archive does not match its packaged SHA-256.", {
          source: release.url,
          expected: release.sha256,
          actual: sha256,
        });
      }
      checkSetupAbort(context.signal);
      await assertOwnedPath(context.setupRoot, partial);
      await assertOwnedPath(context.setupRoot, destination, { allowMissing: true });
      if (await metadata(destination))
        throw new SetupIoError("DESTINATION_EXISTS", "Setup cache changed during its locked download.", {
          path: destination,
        });
      await rename(partial, destination);
      context.onProgress?.({ phase: "download-complete", source: release.url, sha256, bytes });
      return { path: destination, sha256, bytes, source: release.url, reused: false, quarantined };
    } catch (error) {
      checkSetupAbort(context.signal);
      const code = timeout.signal.aborted ? "DOWNLOAD_TIMEOUT" : (error.code ?? "DOWNLOAD_FAILED");
      const details = { ...error.details, source: release.url, attempt, partialPath: partial, quarantined };
      if (code === "CHECKSUM_MISMATCH" || code === "SIZE_LIMIT") {
        try {
          if (await metadata(partial)) quarantined.push(await quarantine(context, partial, "incomplete"));
        } catch (cleanupError) {
          throw new SetupIoError(
            code,
            error.message,
            {
              ...details,
              quarantineConfirmed: false,
              retryStopped: true,
              quarantineError: { code: cleanupError.code, message: cleanupError.message },
            },
            error,
          );
        }
      }
      const retry = code === "DOWNLOAD_TIMEOUT" || transient(error) || (resumed && code === "CHECKSUM_MISMATCH");
      if (!retry || attempt >= limit) {
        details.transient = retry && code !== "CHECKSUM_MISMATCH";
        throw new SetupIoError(
          code,
          code === "DOWNLOAD_TIMEOUT" ? "The official archive download exceeded its time limit." : error.message,
          details,
          error,
        );
      }
      context.onProgress?.({ phase: "retrying", attempt, code });
    } finally {
      clearTimeout(timer);
    }
    await delay(backoffMs * 2 ** (attempt - 1), undefined, { signal: context.signal });
  }
}

function transient(error) {
  const status = error.details?.status;
  if (status) return [408, 429, 500, 502, 503, 504].includes(status);
  const code = error.cause?.code ?? error.code;
  return (
    [
      "ENOTFOUND",
      "EAI_AGAIN",
      "ECONNRESET",
      "ECONNREFUSED",
      "ENETUNREACH",
      "EHOSTUNREACH",
      "ETIMEDOUT",
      "UND_ERR_SOCKET",
      "UND_ERR_CONNECT_TIMEOUT",
      "UND_ERR_HEADERS_TIMEOUT",
      "UND_ERR_BODY_TIMEOUT",
      "ERR_STREAM_PREMATURE_CLOSE",
      "SHORT_DOWNLOAD",
    ].includes(code) ||
    (!code && error instanceof TypeError && error.message === "fetch failed")
  );
}

async function request(source, offset, signal, fetchImpl) {
  let url = trustedUrl(source);
  const headers = { "Accept-Encoding": "identity" };
  if (offset) headers.Range = "bytes=" + offset + "-";
  for (let redirects = 0; redirects < 8; redirects++) {
    checkSetupAbort(signal);
    const response = await fetchImpl(url, { redirect: "manual", signal, headers });
    if (response.status < 300 || response.status >= 400) return response;
    const location = response.headers.get("location");
    await response.body?.cancel();
    if (!location) throw new SetupIoError("DOWNLOAD_FAILED", "Official download redirected without a destination.");
    url = trustedUrl(new URL(location, url));
  }
  throw new SetupIoError("DOWNLOAD_FAILED", "Too many official archive redirects.");
}

function rangeTotal(response, offset) {
  const match = /^bytes (\d+)-(\d+)\/(\d+)$/u.exec(response.headers.get("content-range"));
  if (!match || Number(match[1]) !== offset || Number(match[2]) < offset || Number(match[2]) + 1 !== Number(match[3]))
    return null;
  return Number(match[3]);
}

async function transfer({ context, release, partial, prefix, fetchImpl, signal, maximumBytes, attempt }) {
  let offset = prefix?.bytes ?? 0;
  let response = await request(release.url, offset, signal, fetchImpl);
  if (offset && (response.status === 416 || (response.status === 206 && !rangeTotal(response, offset)))) {
    await response.body?.cancel();
    offset = 0;
    response = await request(release.url, 0, signal, fetchImpl);
  }
  if (response.status === 200) offset = 0;
  if (!(response.status === 200 || (offset && response.status === 206)) || !response.body) {
    await response.body?.cancel();
    throw new SetupIoError("DOWNLOAD_FAILED", "Official archive download failed.", { status: response.status });
  }
  const length = response.headers.get("content-length");
  const total = offset ? rangeTotal(response, offset) : length === null ? null : Number(length);
  if (total > maximumBytes || (length !== null && (!/^\d+$/u.test(length) || Number(length) + offset !== total))) {
    await response.body.cancel();
    throw new SetupIoError("SIZE_LIMIT", "Invalid archive length or download size limit exceeded.");
  }
  const flags =
    constants.O_WRONLY |
    (constants.O_NOFOLLOW ?? 0) |
    ((await metadata(partial)) ? 0 : constants.O_CREAT | constants.O_EXCL);
  const handle = await open(partial, flags, 0o600);
  try {
    const opened = await handle.stat();
    if (!opened.isFile() || opened.nlink !== 1 || (offset && opened.size !== offset))
      throw new SetupIoError("FILE_CHANGED", "The partial download changed while opening.");
    if (flags & constants.O_EXCL) context.onPartialCreated?.(opened);
    if (!offset && opened.size) await handle.truncate(0);
    let bytes = offset;
    const started = performance.now();
    let last = started;
    const report = (now) =>
      context.onProgress?.({
        phase: "downloading",
        attempt,
        bytes,
        total,
        rate: now > started ? Math.round(((bytes - offset) * 1000) / (now - started)) : 0,
      });
    report(started);
    const bounded = new Transform({
      transform(chunk, _encoding, callback) {
        bytes += chunk.length;
        if (bytes > (total ?? maximumBytes))
          return callback(new SetupIoError("SIZE_LIMIT", "Archive exceeds its download size limit."));
        const now = performance.now();
        if (now - last >= 300) {
          report(now);
          last = now;
        }
        callback(null, chunk);
      },
    });
    await pipeline(Readable.fromWeb(response.body), bounded, handle.createWriteStream({ start: offset }), { signal });
    if (total !== null && bytes < total) throw new SetupIoError("SHORT_DOWNLOAD", "The archive transfer ended early.");
    return offset > 0;
  } finally {
    await handle.close();
  }
}
