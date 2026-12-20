/** Bounded gzip-TAR streaming inspection and verification for setup archives. */
import { createHash } from "node:crypto";
import { constants } from "node:fs";
import { lstat, open } from "node:fs/promises";
import { Transform } from "node:stream";
import { pipeline } from "node:stream/promises";
import { createGunzip } from "node:zlib";
import { SETUP_IO_LIMITS, SetupIoError, checkSetupAbort } from "./setup-common.mjs";

const WINDOWS_NAME = /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/iu;

export function archiveName(name) {
  if (
    typeof name !== "string" ||
    !name ||
    name.length > 4096 ||
    /[\\:<>"|?*\u0000-\u001f]/u.test(name) ||
    name.startsWith("/")
  )
    throw new SetupIoError("UNSAFE_ARCHIVE", "Archive contains an unsafe path.", { path: name });
  const normalized = name.replace(/\/$/u, "");
  const parts = normalized.split("/");
  if (
    parts.length > 128 ||
    parts.some(
      (part) =>
        !part || part === "." || part === ".." || part.length > 255 || /[. ]$/u.test(part) || WINDOWS_NAME.test(part),
    )
  )
    throw new SetupIoError("UNSAFE_ARCHIVE", "Archive contains an unsafe path component.", { path: name });
  return normalized;
}

function completeManifest(manifest, limits) {
  const paths = new Map();
  let extractedBytes = 0;
  for (const entry of manifest) {
    entry.path = archiveName(entry.path);
    const identity = entry.path.toLowerCase();
    if (paths.has(identity))
      throw new SetupIoError("UNSAFE_ARCHIVE", "Archive contains duplicate or case-aliased paths.", {
        path: entry.path,
      });
    paths.set(identity, entry.directory);
    extractedBytes += entry.size;
    if (entry.size > limits.fileBytes || extractedBytes > limits.extractedBytes || paths.size > limits.entries)
      throw new SetupIoError("SIZE_LIMIT", "Archive exceeds its extraction limits.");
  }
  for (const entry of manifest) {
    const parts = entry.path.toLowerCase().split("/");
    for (let count = 1; count < parts.length; count++)
      if (paths.get(parts.slice(0, count).join("/")) === false)
        throw new SetupIoError("UNSAFE_ARCHIVE", "Archive uses a file as a directory.", { path: entry.path });
  }
  if (!manifest.length) throw new SetupIoError("UNSAFE_ARCHIVE", "Archive is empty.");
  return { entries: manifest.length, extractedBytes, manifest };
}

class StreamReader {
  constructor(stream, signal) {
    this.iterator = stream[Symbol.asyncIterator]();
    this.buffer = Buffer.alloc(0);
    this.offset = 0;
    this.signal = signal;
  }
  async read(size, optional = false) {
    checkSetupAbort(this.signal);
    const chunks = [];
    let remaining = size;
    while (remaining) {
      if (this.offset === this.buffer.length) {
        const next = await this.iterator.next();
        if (next.done) {
          if (optional && remaining === size) return undefined;
          throw new SetupIoError("INVALID_ARCHIVE", "Archive ended inside an entry.");
        }
        this.buffer = next.value;
        this.offset = 0;
      }
      const count = Math.min(remaining, this.buffer.length - this.offset);
      chunks.push(this.buffer.subarray(this.offset, this.offset + count));
      this.offset += count;
      remaining -= count;
    }
    return chunks.length === 1 ? chunks[0] : Buffer.concat(chunks, size);
  }
}

const textField = (bytes) =>
  new TextDecoder("utf-8", { fatal: true }).decode(
    bytes.subarray(0, bytes.indexOf(0) < 0 ? bytes.length : bytes.indexOf(0)),
  );

function tarNumber(bytes) {
  const value = bytes.toString("ascii").replace(/\0.*$/su, "").trim();
  if (!/^[0-7]*$/u.test(value)) throw new SetupIoError("INVALID_ARCHIVE", "Unsupported TAR numeric field.");
  const number = value ? parseInt(value, 8) : 0;
  if (!Number.isSafeInteger(number) || number < 0)
    throw new SetupIoError("SIZE_LIMIT", "TAR numeric field exceeds limits.");
  return number;
}

function paxValues(bytes) {
  const values = {};
  let offset = 0;
  while (offset < bytes.length) {
    const space = bytes.indexOf(32, offset);
    const rawLength = bytes.subarray(offset, space).toString("ascii");
    if (space < 0 || !/^[1-9]\d*$/u.test(rawLength))
      throw new SetupIoError("INVALID_ARCHIVE", "Malformed TAR extended header.");
    const length = Number(rawLength);
    if (
      !Number.isSafeInteger(length) ||
      length < space - offset + 3 ||
      offset + length > bytes.length ||
      bytes[offset + length - 1] !== 10
    )
      throw new SetupIoError("INVALID_ARCHIVE", "Malformed TAR extended-header length.");
    const record = new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(space + 1, offset + length - 1));
    const equal = record.indexOf("=");
    if (equal < 1) throw new SetupIoError("INVALID_ARCHIVE", "Malformed TAR extended-header value.");
    const name = record.slice(0, equal);
    if (!["path", "mtime", "atime", "ctime", "comment", "uid", "gid", "uname", "gname"].includes(name))
      throw new SetupIoError("UNSAFE_ARCHIVE", "Unsupported TAR extended-header semantics.", { field: name });
    values[name] = record.slice(equal + 1);
    offset += length;
  }
  return values;
}

export async function writeAll(handle, bytes) {
  for (let offset = 0; offset < bytes.length;) {
    const { bytesWritten } = await handle.write(bytes, offset, bytes.length - offset);
    if (!bytesWritten) throw new SetupIoError("WRITE_FAILED", "Setup write did not make progress.");
    offset += bytesWritten;
  }
}

/** Stream a bounded regular gzip-TAR archive once while hashing the exact raw bytes read. */
export async function visitTar(filename, { signal, limits = SETUP_IO_LIMITS }, visitor) {
  checkSetupAbort(signal);
  const before = await lstat(filename);
  if (!before.isFile() || before.isSymbolicLink() || before.size > limits.archiveBytes)
    throw new SetupIoError("INVALID_FILE", "Setup requires a bounded regular file.", { path: filename });
  const handle = await open(filename, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0));
  try {
    const opened = await handle.stat();
    if (opened.dev !== before.dev || opened.ino !== before.ino || opened.size !== before.size)
      throw new SetupIoError("FILE_CHANGED", "A setup input changed while opening.", { path: filename });
    const hash = createHash("sha256");
    let rawBytes = 0;
    const input = handle.createReadStream({ autoClose: false });
    const hasher = new Transform({
      transform(chunk, _encoding, callback) {
        rawBytes += chunk.length;
        if (rawBytes > limits.archiveBytes) {
          callback(new SetupIoError("SIZE_LIMIT", "Setup input exceeds its size limit."));
          return;
        }
        hash.update(chunk);
        callback(null, chunk);
      },
    });
    const gunzip = createGunzip();
    let expanded = 0;
    const bounded = new Transform({
      transform(chunk, _encoding, callback) {
        expanded += chunk.length;
        callback(
          expanded > limits.extractedBytes + limits.entries * 2048
            ? new SetupIoError("SIZE_LIMIT", "Expanded TAR exceeds its bound.")
            : null,
          chunk,
        );
      },
    });
    const onAbort = () => {
      input.destroy(
        new SetupIoError(
          "ABORT_ERR",
          "Setup was cancelled; completed components and owned partial files are preserved.",
          {},
          signal.reason,
        ),
      );
    };
    signal?.addEventListener("abort", onAbort, { once: true });
    if (signal?.aborted) onAbort();
    // The pending pipeline is always observed, including a validation failure mid-stream.
    const completion = pipeline(input, hasher, gunzip, bounded).catch((error) => error);
    const reader = new StreamReader(bounded, signal);
    let pending = {};
    let longName;
    let physicalEntries = 0;
    try {
      for (;;) {
        const header = await reader.read(512, true);
        if (!header) throw new SetupIoError("INVALID_ARCHIVE", "TAR is missing its end marker.");
        if (header.every((byte) => byte === 0)) {
          const second = await reader.read(512);
          if (!second.every((byte) => byte === 0))
            throw new SetupIoError("INVALID_ARCHIVE", "TAR contains an invalid end marker.");
          for (;;) {
            const trailing = await reader.read(512, true);
            if (!trailing) break;
            if (!trailing.every((byte) => byte === 0))
              throw new SetupIoError("INVALID_ARCHIVE", "TAR contains data after its end marker.");
          }
          if (Object.keys(pending).length || longName !== undefined)
            throw new SetupIoError("INVALID_ARCHIVE", "TAR ends with an unapplied extended header.");
          break;
        }
        if (++physicalEntries > limits.entries * 3)
          throw new SetupIoError("SIZE_LIMIT", "TAR contains too many physical entries.");
        const expectedChecksum = tarNumber(header.subarray(148, 156));
        let checksum = 0;
        for (let index = 0; index < 512; index++) checksum += index >= 148 && index < 156 ? 32 : header[index];
        if (checksum !== expectedChecksum) throw new SetupIoError("INVALID_ARCHIVE", "TAR header checksum mismatch.");
        const size = tarNumber(header.subarray(124, 136));
        if (size > limits.fileBytes) throw new SetupIoError("SIZE_LIMIT", "TAR member exceeds its size limit.");
        const type = String.fromCharCode(header[156] || 48);
        let file;
        if (["x", "g", "L"].includes(type)) {
          if (size > 65536) throw new SetupIoError("SIZE_LIMIT", "TAR extended header is oversized.");
          const bytes = size ? await reader.read(size) : Buffer.alloc(0);
          if (type === "L") longName = textField(bytes).replace(/\n$/u, "");
          else {
            const values = paxValues(bytes);
            if (type === "g" && values.path !== undefined)
              throw new SetupIoError("UNSAFE_ARCHIVE", "Global TAR path overrides are unsupported.");
            if (type === "x") pending = { ...pending, ...values };
          }
        } else {
          if (["1", "2", "K"].includes(type))
            throw new SetupIoError(
              "UNSUPPORTED_ARCHIVE_LINK",
              "Archive contains a link; generic setup extraction does not follow links.",
            );
          if (!["0", "5"].includes(type))
            throw new SetupIoError("UNSAFE_ARCHIVE", "Archive contains a non-file entry.", { type });
          const prefix = header.subarray(257, 263).toString("ascii").startsWith("ustar")
            ? textField(header.subarray(345, 500))
            : "";
          const name =
            pending.path ?? longName ?? [prefix, textField(header.subarray(0, 100))].filter(Boolean).join("/");
          const entry = {
            path: archiveName(name),
            directory: type === "5",
            size,
            mode: tarNumber(header.subarray(100, 108)) & 0o111 ? 0o755 : 0o644,
          };
          if (entry.directory && size) throw new SetupIoError("INVALID_ARCHIVE", "TAR directory has a payload.");
          pending = {};
          longName = undefined;
          file = await visitor(entry);
          try {
            for (let remaining = size; remaining > 0;) {
              const bytes = await reader.read(Math.min(65536, remaining));
              if (file) await writeAll(file, bytes);
              remaining -= bytes.length;
            }
          } finally {
            await file?.close();
          }
        }
        if (size % 512) await reader.read(512 - (size % 512));
      }
      const failure = await completion;
      if (failure instanceof Error) throw failure;
      const after = await handle.stat();
      if (rawBytes !== opened.size || after.size !== opened.size || after.mtimeMs !== opened.mtimeMs)
        throw new SetupIoError("FILE_CHANGED", "A setup input changed while reading.", { path: filename });
      return { sha256: hash.digest("hex"), bytes: rawBytes };
    } finally {
      signal?.removeEventListener("abort", onAbort);
      input.destroy();
      hasher.destroy();
      gunzip.destroy();
      bounded.destroy();
      await completion;
    }
  } finally {
    await handle.close();
  }
}

export async function inspectTarWithDigest(filename, { signal, limits = SETUP_IO_LIMITS } = {}) {
  const manifest = [];
  const archive = await visitTar(filename, { signal, limits }, async (entry) => {
    manifest.push(entry);
    if (manifest.length > limits.entries) throw new SetupIoError("SIZE_LIMIT", "Archive has too many entries.");
  });
  return { ...completeManifest(manifest, limits), sha256: archive.sha256, bytes: archive.bytes };
}

export async function inspectTarArchive(filename, options = {}) {
  const { entries, extractedBytes, manifest } = await inspectTarWithDigest(filename, options);
  return { entries, extractedBytes, manifest };
}
