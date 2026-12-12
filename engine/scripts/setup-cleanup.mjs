/** Best-effort housekeeping inside the setup lock, after the complete journal is durable. */
import { HOST_PYTHON } from "./python-runtime.mjs";
import { opendir, rmdir, unlink } from "node:fs/promises";
import path from "node:path";
import { bundledCompiler, GBDK_RELEASES, UV_RELEASES } from "./dependency-catalog.mjs";
import { assertOwnedPath, metadata, setupSha256File } from "./setup-io.mjs";

const digest = /^[a-f0-9]{64}$/u;
const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/u;
const retention = 30 * 24 * 60 * 60 * 1000;

async function fingerprint(root, file) {
  await assertOwnedPath(root, file);
  const info = await metadata(file);
  if (!info?.isFile() || info.nlink !== 1) return;
  return { dev: info.dev, ino: info.ino, ctimeMs: info.ctimeMs, size: info.size };
}

const same = (a, b) => a && b && a.dev === b.dev && a.ino === b.ino && a.ctimeMs === b.ctimeMs && a.size === b.size;

// A failed request may never have opened its destination. Only a newly created, closed
// partial can become eligible. A later attempt at this digest vetoes expiry, even on pause.
export async function failedPartial(root, sha, created) {
  const file = path.join(root, "partial", sha);
  const found = await fingerprint(root, file);
  if (!found?.size || found.dev !== created.dev || found.ino !== created.ino) return;
  const { sha256 } = await setupSha256File(file);
  if (sha256 !== sha && same(found, await fingerprint(root, file))) return { ...found, sha256 };
}

async function verified(root, file, sha, expected) {
  if (!digest.test(sha)) return;
  const before = await fingerprint(root, file);
  if (!before || (expected && !same(before, expected))) return;
  if ((await setupSha256File(file)).sha256 === sha && same(before, await fingerprint(root, file))) return before;
}

async function discard(run, file, sha, signal, expected) {
  if (signal?.aborted) return;
  const match = await verified(run.root, file, sha, expected);
  if (match && !signal?.aborted) await unlink(file);
}

async function empty(run, directory, signal) {
  await assertOwnedPath(run.root, directory);
  if (!signal?.aborted) await rmdir(directory);
}

function validJournal(record, run, id) {
  return (
    record?.schemaVersion === 1 &&
    record.owner === run.owner &&
    record.root === run.root &&
    record.platform === run.platform &&
    record.runId === id &&
    Array.isArray(record.components)
  );
}

async function ownedReceipt(run, id, target, readJson) {
  const receipt = await readJson(path.join(run.root, "receipts", id + ".json"));
  if (
    receipt?.schemaVersion !== 1 ||
    receipt.owner !== run.owner ||
    receipt.id !== id ||
    receipt.ownedDestination !== true ||
    receipt.destination !== target ||
    receipt.status !== "ready" ||
    !uuid.test(receipt.runId) ||
    !digest.test(receipt.primarySha256)
  )
    return;
  const stage = path.join(run.root, "staging", id + "-" + receipt.runId);
  if (receipt.stageRoot !== stage) return;
  const original =
    receipt.runId === run.runId ? run : await readJson(path.join(run.root, "runs", receipt.runId + ".json"));
  if (!validJournal(original, run, receipt.runId) || !["complete", "partial", "cancelled"].includes(original.status))
    return;
  const entry = original.components.find((item) => item.id === id);
  if (
    entry?.status === "prepared" &&
    entry.destination === target &&
    entry.stageRoot === stage &&
    entry.primarySha256 === receipt.primarySha256
  )
    return { receipt, completed: original.status === "complete" };
}

async function cleanStage(run, receipt, signal) {
  const { id, stageRoot, provenance } = receipt;
  if (id === "cli") {
    const bundle = bundledCompiler(run.platform);
    if (provenance?.type !== "bundled-compiler" || provenance.sha256 !== bundle.sha256) return;
    await discard(run, path.join(stageRoot, bundle.archive), bundle.sha256, signal).catch(() => {});
  } else if (id === "emulator") {
    if (!["uv-managed-python-and-pypi-wheels", HOST_PYTHON].includes(provenance?.type)) return;
    await discard(run, path.join(stageRoot, "emulator-requirements.txt"), provenance.requirementsSha256, signal).catch(
      () => {},
    );
  } else {
    await empty(run, path.join(stageRoot, id + "-release"), signal).catch(() => {});
  }
  await empty(run, stageRoot, signal);
}

// An unbounded or incomplete history is not proof that a partial was abandoned.
async function history(run, readJson, signal) {
  const records = [];
  const directory = path.join(run.root, "runs");
  for await (const file of await opendir(directory)) {
    if (signal?.aborted || records.length >= 64) return [];
    const id = path.basename(file.name, ".json");
    if (!uuid.test(id) || file.name !== id + ".json" || !file.isFile()) return [];
    const record = await readJson(path.join(directory, file.name));
    if (!validJournal(record, run, id)) return [];
    records.push(record);
  }
  return records;
}

// Use the latest attempt, not the first successful download. Older setup versions
// recorded only successful digests. An undated or unfinished retry must preserve the file.
function expired(record, sha, attempts) {
  if (!(Date.parse(record.completedAt) < Date.now() - retention)) return false;
  return attempts.every((other) => {
    if (other.record === record) return true;
    const attempted = other.item.archiveSha256 ?? other.item.provenance?.sha256;
    if (digest.test(attempted) && attempted !== sha) return true;
    return Date.parse(other.record.completedAt) < Date.parse(record.startedAt);
  });
}

async function obsolete(run, targets, replacements, readJson, signal) {
  const pins = new Set([...Object.values(GBDK_RELEASES), ...Object.values(UV_RELEASES)].map((r) => r.sha256));
  const candidates = new Set();
  for (const name of ["downloads", "partial"]) {
    const folder = await assertOwnedPath(run.root, path.join(run.root, name));
    let count = 0;
    for await (const file of await opendir(folder)) {
      if (signal?.aborted || ++count > 128) return;
      const sha = file.name.slice(0, 64);
      if (file.isFile() && digest.test(sha) && !pins.has(sha)) candidates.add(sha);
    }
  }
  if (!candidates.size) return;
  const records = await history(run, readJson, signal);
  for (const [id, release] of replacements) {
    const attempts = records.flatMap((record) =>
      record.components.filter((item) => item.id === id && item.stageRoot).map((item) => ({ record, item })),
    );
    for (const { record, item } of attempts) {
      if (
        signal?.aborted ||
        item.destination !== targets[id] ||
        item.stageRoot !== path.join(run.root, "staging", id + "-" + record.runId)
      )
        continue;
      const source = item.provenance;
      if (
        record.status === "complete" &&
        item.status === "prepared" &&
        source?.type === "official-release" &&
        source.archive === release.archive &&
        candidates.has(source.sha256) &&
        expired(record, source.sha256, attempts)
      ) {
        await discard(
          run,
          path.join(run.root, "downloads", source.sha256 + "-" + release.archive),
          source.sha256,
          signal,
        ).catch(() => {});
      }
      const sha = item.archiveSha256;
      if (
        record.status !== "partial" ||
        item.status !== "failed" ||
        !item.failedPartial ||
        !candidates.has(sha) ||
        !expired(record, sha, attempts)
      )
        continue;
      await discard(
        run,
        path.join(run.root, "partial", sha),
        item.failedPartial.sha256,
        signal,
        item.failedPartial,
      ).catch(() => {});
    }
  }
}

export async function cleanupSetup(run, targets, readJson, signal) {
  if (run.status !== "complete" || run.unsafeToRetry || !/^(linux|darwin)-/u.test(run.platform)) return;
  const replacements = new Map();
  for (const { id, status } of run.components) {
    if (signal?.aborted || id === "desktop" || !["prepared", "reused", "not-needed"].includes(status)) continue;
    const owned = await ownedReceipt(run, id, targets[id], readJson).catch(() => undefined);
    if (!owned) continue;
    const { receipt, completed } = owned;
    if (completed) await cleanStage(run, receipt, signal).catch(() => {});
    if (id !== "uv" && id !== "gbdk") continue;
    const release = (id === "uv" ? UV_RELEASES : GBDK_RELEASES)[run.platform];
    const source = receipt.provenance;
    if (source?.type !== "official-release" || source.sha256 !== release.sha256 || source.archive !== release.archive)
      continue;
    const archive = path.join(run.root, "downloads", release.sha256 + "-" + release.archive);
    if (!(await verified(run.root, archive, release.sha256).catch(() => false))) continue;
    replacements.set(id, release);
    if (
      id !== "uv" ||
      !run.components.some((item) => item.id === "emulator" && ["prepared", "reused"].includes(item.status))
    )
      continue;
    await discard(run, path.join(targets.uv, "uvx"), source.uvxSha256, signal).catch(() => {});
    await discard(run, path.join(targets.uv, "uv"), receipt.primarySha256, signal).catch(() => {});
    await empty(run, targets.uv, signal).catch(() => {});
  }
  if (replacements.size) await obsolete(run, targets, replacements, readJson, signal);
}
