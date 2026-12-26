import assert from "node:assert/strict";
import { createHash, randomUUID } from "node:crypto";
import { existsSync } from "node:fs";
import {
  link,
  lstat,
  mkdir,
  mkdtemp,
  readFile,
  readdir,
  realpath,
  rename,
  rm,
  symlink,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { UV_RELEASES } from "../../../engine/scripts/dependency-catalog.mjs";
import { failedPartial } from "../../../engine/scripts/setup-cleanup.mjs";
import { applySetup } from "../../../engine/scripts/setup.mjs";

const hash = (data) => createHash("sha256").update(data).digest("hex");
const platform = process.platform + "-" + process.arch;

async function fixture(t) {
  const root = await realpath(await mkdtemp(path.join(tmpdir(), "setup-clean-")));
  const release = UV_RELEASES[platform];
  const pin = release.sha256;
  release.sha256 = hash("current");
  t.after(async () => {
    release.sha256 = pin;
    await rm(root, { recursive: true, force: true });
  });
  const archive = path.join(root, "downloads", release.sha256 + "-" + release.archive);
  const tools = path.join(root, "uv", platform);
  const uv = path.join(tools, "uv");
  const python = path.join(root, "toolchain/.local/pyboy-venv/bin/python");
  const installed = [];
  const state = { root, archive, tools, uv, python, installed, release };
  state.run = (options = {}) =>
    applySetup({
      root,
      yes: true,
      components: ["emulator"],
      detect: async () => ({
        components: ["uv", "python", "pillow", "pyboy"].map((id) => ({
          id,
          status: existsSync(id === "uv" ? uv : python) ? "ready" : "missing",
        })),
      }),
      probe: async () => ({ probesPassed: true, probeResults: [] }),
      installComponent: async (id, context) => {
        installed.push(id);
        if (id === "uv") {
          await mkdir(path.dirname(archive), { recursive: true });
          await mkdir(path.join(root, "partial"), { recursive: true });
          await writeFile(archive, "current");
          const preparedPath = path.join(context.stageRoot, "uv-release", "payload");
          await mkdir(preparedPath, { recursive: true });
          await writeFile(path.join(preparedPath, "uv"), "installer");
          await writeFile(path.join(preparedPath, "uvx"), "helper");
          return { preparedPath, provenance: { type: "official-release", ...release, uvxSha256: hash("helper") } };
        }
        await mkdir(path.dirname(python), { recursive: true });
        await writeFile(python, "interpreter");
        state.stage = context.stageRoot;
        await writeFile(path.join(state.stage, "emulator-requirements.txt"), "lock");
        await state.beforeVerification?.();
        return {
          preparedPath: context.finalPath,
          promotion: "already-final",
          provenance: { type: "uv-managed-python-and-pypi-wheels", requirementsSha256: hash("lock") },
        };
      },
      ...options,
    });
  return state;
}

test("successful verification reclaims only setup files, reuses play and restores uv for a changed interpreter", async (t) => {
  const f = await fixture(t);
  assert.equal((await f.run()).status, "complete");
  assert.equal(existsSync(f.tools), false);
  assert.deepEqual(await readdir(path.join(f.root, "staging")), []);
  assert.equal(await readFile(f.archive, "utf8"), "current");
  assert.deepEqual(
    (await f.run()).components.map((item) => item.status),
    ["not-needed", "reused"],
  );
  await writeFile(f.python, "different");
  assert.equal((await f.run()).status, "complete");
  assert.deepEqual(f.installed, ["uv", "emulator", "uv", "emulator"]);
  assert.equal(existsSync(f.tools), false);
});

test("a probe that could not launch leaves the working emulator and receipt in place", async (t) => {
  const f = await fixture(t);
  assert.equal((await f.run()).status, "complete");
  const receipt = path.join(f.root, "receipts/emulator.json");
  const before = await readFile(receipt);
  const refused = await f.run({
    probe: async () => ({
      probesPassed: false,
      probeResults: [{ name: "emulator-import", status: "fail", executed: false, error: "preflight refused" }],
    }),
  });
  assert.equal(refused.components[0].error.code, "PROBE_NOT_STARTED");
  assert.deepEqual(await readFile(receipt), before);
  assert.equal(await readFile(f.python, "utf8"), "interpreter");
  assert.equal((await f.run()).status, "complete");
  assert.deepEqual(f.installed, ["uv", "emulator"]);
});

test("a failed emulator receipt forces a real repair, and a failed run's stage survives later success", async (t) => {
  const f = await fixture(t);
  const first = await f.run({ probe: async () => ({ probesPassed: false }) });
  assert.equal(first.status, "partial");
  assert.ok(existsSync(f.uv));
  const previous = f.stage;
  assert.equal((await f.run()).status, "complete");
  assert.deepEqual(f.installed, ["uv", "emulator", "emulator"]);
  assert.ok(existsSync(previous));
  assert.ok(existsSync(first.components[0].stageRoot));
  assert.equal(existsSync(f.uv), false);
});

test("a paused run retains its installer and stage", async (t) => {
  const f = await fixture(t);
  const controller = new AbortController();
  f.beforeVerification = () => controller.abort();
  assert.equal((await f.run({ signal: controller.signal })).status, "cancelled");
  assert.ok(existsSync(f.uv) && existsSync(f.stage));
});

for (const condition of ["bad archive", "shared archive", "modified", "link", "linked parent"]) {
  test("preserve " + condition + " without failing setup", async (t) => {
    const f = await fixture(t);
    const saved = path.join(f.root, "saved");
    f.beforeVerification = async () => {
      if (condition === "bad archive") await writeFile(f.archive, "different");
      if (condition === "shared archive") await link(f.archive, saved);
      if (condition === "modified") await writeFile(f.uv, "edited");
      if (condition.startsWith("link")) {
        const name = condition === "link" ? f.uv : f.tools;
        await rename(name, saved);
        await symlink(saved, name);
      }
      await writeFile(path.join(f.stage, "keep"), "mine");
    };
    assert.equal((await f.run()).status, "complete");
    assert.ok(existsSync(f.uv));
    assert.deepEqual(await readdir(f.stage), ["keep"]);
  });
}

async function oldRun(f, status, entry, days = 31) {
  const runId = randomUUID();
  const stageRoot = path.join(f.root, "staging", "uv-" + runId);
  const record = {
    owner: "codex-gb-studio-setup",
    schemaVersion: 1,
    root: f.root,
    platform,
    runId,
    status,
    startedAt: new Date(Date.now() - days * 86400000 - 10000).toISOString(),
    completedAt: new Date(Date.now() - days * 86400000).toISOString(),
    components: [{ id: "uv", stageRoot, destination: f.tools, ...entry }],
  };
  await writeFile(path.join(f.root, "runs", runId + ".json"), JSON.stringify(record));
}

test("only a superseded archive supported by a completed journal and matching content is reclaimed", async (t) => {
  const f = await fixture(t);
  const file = (name) => path.join(f.root, "downloads", hash(name) + "-" + f.release.archive);
  f.beforeVerification = async () => {
    for (const name of ["old", "changed", "unknown", "paused", "recent", "retried", "reinstalled"]) {
      await writeFile(file(name), name === "changed" ? "edited" : name);
      const prepared = {
        status: "prepared",
        provenance: { type: "official-release", archive: f.release.archive, sha256: hash(name) },
      };
      if (name !== "unknown")
        await oldRun(f, name === "paused" ? "cancelled" : "complete", prepared, name === "recent" ? 1 : 31);
      if (name === "retried") await oldRun(f, "partial", { status: "failed", archiveSha256: hash(name) }, 1);
      if (name === "reinstalled") await oldRun(f, "complete", prepared, 1);
    }
  };
  assert.equal((await f.run()).status, "complete");
  assert.equal(existsSync(file("old")), false);
  for (const name of ["changed", "unknown", "paused", "recent", "retried", "reinstalled"])
    assert.ok(existsSync(file(name)));
  assert.ok(existsSync(f.archive));
});

test("failed partial expiry requires exact identity, age, a retired pin and no retry", async (t) => {
  const f = await fixture(t);
  const names = ["old", "recent", "changed", "resumed", "current", "legacy"];
  const file = (name) => path.join(f.root, "partial", hash(name));
  f.beforeVerification = async () => {
    // Neither a legacy success on another pin nor an earlier unidentifiable failure resumed these files.
    await oldRun(f, "complete", { status: "prepared", provenance: { sha256: hash("unrelated") } }, 3);
    await oldRun(f, "partial", { status: "failed" }, 40);
    for (const name of names) {
      await writeFile(file(name), "prefix");
      const proof = await failedPartial(f.root, hash(name), await lstat(file(name)));
      await oldRun(
        f,
        "partial",
        { status: "failed", archiveSha256: hash(name), failedPartial: name === "legacy" ? undefined : proof },
        name === "recent" ? 1 : 31,
      );
      if (name === "changed") await writeFile(file(name), "edited");
      if (name === "resumed") await oldRun(f, "cancelled", { status: "cancelled", archiveSha256: hash(name) });
    }
  };
  assert.equal((await f.run()).status, "complete");
  assert.equal(existsSync(file("old")), false);
  for (const name of names.slice(1)) assert.ok(existsSync(file(name)), name);
});

test("only a failed transfer that created its own prefix records evidence for expiry", async (t) => {
  const f = await fixture(t);
  const { downloadArchive } = await import("../../../engine/scripts/setup-download.mjs");
  const installComponent = (id, context) =>
    downloadArchive(f.release, context, {
      attempts: 1,
      fetchImpl: async () => new Response("prefix", { headers: { "content-length": "20" } }),
    });
  const first = await f.run({ installComponent });
  assert.equal(first.status, "partial");
  assert.equal(first.components[0].failedPartial.sha256, hash("prefix"));
  const second = await f.run({ installComponent });
  assert.equal(second.components[0].archiveSha256, f.release.sha256);
  assert.equal(second.components[0].failedPartial, undefined);
});
