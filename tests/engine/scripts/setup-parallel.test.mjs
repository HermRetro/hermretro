import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, readdir, realpath, rename, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { applySetup } from "../../../engine/scripts/setup.mjs";

const operation = "aa55aa55aa55aa55";
const ids = ["gbdk", "cli", "uv", "emulator"];

async function fixture(t) {
  const root = await realpath(await mkdtemp(path.join(tmpdir(), "staged-setup-")));
  t.after(() => rm(root, { recursive: true, force: true }));
  const finished = new Set();
  const controller = new AbortController();
  const options = {
    root, yes: true, components: ["build", "emulator"], signal: controller.signal,
    environment: { HERMRETRO_INSTALL_OPERATION: operation },
    detect: async () => ({
      components: ["gbdk", "cli", "uv", "python", "pyboy", "pillow"].map(id => ({
        id, status: finished.has(["python", "pyboy", "pillow"].includes(id) ? "emulator" : id) ? "ready" : "missing",
      })),
    }),
    probe: async () => ({ probesPassed: true, probeResults: [] }),
  };
  async function stage(id, context) {
    const preparedPath = id === "emulator" ? context.finalPath : path.join(context.stageRoot, "payload");
    const file = path.join(preparedPath, { gbdk: "bin/lcc", cli: "out/cli/gb-studio-cli.js", uv: "uv", emulator: "bin/python" }[id]);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, id);
    finished.add(id);
    return { preparedPath, promotion: id === "emulator" ? "already-final" : "rename" };
  }
  return { options, controller, root, stage };
}

async function previousMacSetup(t) {
  const { root, options, stage } = await fixture(t);
  const native = { ...options, platform: "darwin", arch: "arm64", components: ["emulator"], installComponent: stage };
  const marker = { schemaVersion: 1, owner: "codex-gb-studio-setup" };
  await writeFile(path.join(root, ".gb-studio-setup.json"), JSON.stringify(marker));
  await mkdir(path.join(root, "receipts"));
  const file = path.join(root, "receipts/uv.json");
  const prior = { ...marker, id: "uv", ownedDestination: true, destination: path.join(root, "uv/darwin-x64") };
  await writeFile(file, JSON.stringify(prior));
  return { root, native, file, prior };
}

test("repair on Apple Silicon preserves the old Rosetta receipt and installs native uv", async t => {
  const { root, native, file, prior } = await previousMacSetup(t);
  const result = await applySetup(native);
  assert.equal(result.status, "complete", JSON.stringify(result.components));
  assert.equal(JSON.parse(await readFile(file)).destination, path.join(root, "uv/darwin-arm64"));
  const saved = path.join(root, "quarantine", "uv-receipt-" + result.runId + ".json");
  assert.deepEqual(JSON.parse(await readFile(saved)), prior);
  assert.equal((await applySetup(native)).status, "complete");
});

test("a healthy emulator can skip uv after a Rosetta install", async t => {
  const { native } = await previousMacSetup(t);
  native.detect = async () => ({
    components: ["python", "pyboy", "pillow"].map(id => ({ id, status: "ready" })),
  });
  native.installComponent = async () => assert.fail("no download needed");
  const result = await applySetup(native);
  assert.deepEqual(result.components.map(c => c.status), ["not-needed", "reused"]);
});

test("the Rosetta receipt grants no ownership of an occupied native destination", async t => {
  const { root, native } = await previousMacSetup(t);
  const folder = path.join(root, "uv/darwin-arm64");
  await mkdir(folder, { recursive: true });
  await writeFile(path.join(folder, "uv"), "unrelated");
  const result = await applySetup(native);
  assert.match(result.components[0].error.message, /unowned occupied/);
  assert.equal(await readFile(path.join(folder, "uv"), "utf8"), "unrelated");
});

test("unrelated or unowned uv receipts still block setup", async t => {
  const { root, native, file, prior } = await previousMacSetup(t);
  for (const patch of [{ owner: "other" }, { id: "cli" }, { ownedDestination: false }, { destination: root }]) {
    const value = { ...prior, ...patch };
    await writeFile(file, JSON.stringify(value));
    const result = await applySetup(native);
    assert.match(result.components[0].error.message, /Invalid uv ownership/);
    assert.deepEqual(JSON.parse(await readFile(file)), value);
  }
});

for (const slow of ["uv", "gbdk"]) {
  test("both chains overlap and drain with " + slow + " finishing last", { timeout: 5000 }, async t => {
    const { options, stage, root } = await fixture(t);
    const entered = Promise.withResolvers(), release = Promise.withResolvers();
    const fastLast = slow === "uv" ? "cli" : "emulator";
    const result = await applySetup({ ...options, installComponent: async (id, context) => {
      if (id === slow) { entered.resolve(); await release.promise; }
      if (id === fastLast) { await entered.promise; release.resolve(); }
      return stage(id, context);
    }});
    assert.equal(result.status, "complete", JSON.stringify(result.error ?? result.components));
    assert.deepEqual(result.components.map(c => c.id), ids);
    const run = JSON.parse(await readFile(path.join(root, "last-run.json")));
    assert.equal(run.operation, operation);
    assert.deepEqual(run.components, JSON.parse(JSON.stringify(result.components)));
    assert.deepEqual((await readdir(path.join(root, "receipts"))).sort(), ids.map(id => id+".json").sort());
  });
}

test("a failed installer only blocks its own dependent", async t => {
  const { options, stage } = await fixture(t);
  const result = await applySetup({ ...options, installComponent: async (id, context) => {
    if (id === "uv") throw new Error("offline");
    return stage(id, context);
  }});
  assert.deepEqual(result.components.map(c => c.status), ["prepared", "prepared", "failed", "blocked"]);
});

for (const code of ["ENOSPC", "ENETUNREACH", "CHECKSUM_MISMATCH"]) {
  test("setup resumes just the unfinished chain after " + code, async t => {
    const { options, root, stage } = await fixture(t);
    const failed = await applySetup({
      ...options,
      installComponent: async (id, context) => {
        if (id !== "uv") return stage(id, context);
        await writeFile(path.join(context.stageRoot, "incomplete"), "discard this payload");
        throw Object.assign(new Error("injected staging failure"), { code });
      },
    });
    assert.equal(failed.status, "partial");
    const journal = JSON.parse(await readFile(path.join(root, "last-run.json")));
    assert.equal(journal.components.find(c => c.id === "uv").error.code, code);
    assert.equal(journal.components.find(c => c.id === "emulator").status, "blocked");
    assert.ok(!(await readdir(root)).includes(".setup-lock"));
    const receipt = path.join(root, "receipts/gbdk.json");
    const original = await readFile(receipt);
    const retried = [];
    const repaired = await applySetup({
      ...options,
      environment: { HERMRETRO_INSTALL_OPERATION: "bb66bb66bb66bb66" },
      installComponent: async (id, context) => {
        assert.ok(!(await readdir(context.stageRoot)).includes("incomplete"));
        retried.push(id);
        return stage(id, context);
      },
    });
    assert.equal(repaired.status, "complete", JSON.stringify(repaired.components));
    assert.deepEqual(retried, ["uv", "emulator"]);
    assert.deepEqual(await readFile(receipt), original);
  });
}

test("cancellation reaches both concurrent installers and awaits both exits", { timeout: 5000 }, async t => {
  const { options, root, controller } = await fixture(t);
  const entered = new Set(), exited = new Set();
  const result = await applySetup({ ...options, installComponent: async (id, {signal}) => {
    const stopped = new Promise(resolve => signal.addEventListener("abort", resolve, {once: true}));
    entered.add(id);
    if (entered.size === 2) controller.abort();
    await stopped;
    await readdir(path.join(root, ".setup-lock"));
    exited.add(id);
    throw new Error("aborted");
  }});
  assert.equal(result.status, "cancelled");
  assert.deepEqual(exited, new Set(["gbdk","uv"]));
  assert.deepEqual(result.components.map(c => c.status), ["cancelled", "not-run", "cancelled", "not-run"]);
  assert.ok(!(await readdir(root)).includes(".setup-lock"));
});

test("journal failure does not release the lock while a sibling is still preparing", { timeout: 5000 }, async t => {
  const { options, root, stage } = await fixture(t);
  const entered = Promise.withResolvers(), release = Promise.withResolvers();
  let held = false;
  const result = await applySetup({ ...options, installComponent: async (id, context) => {
    if (id === "gbdk") {
      await entered.promise;
      await rename(path.join(root, "runs"),path.join(root,"saved"));
      await writeFile(path.join(root,"runs"),"occupied");
      release.resolve();
    } else {
      entered.resolve();
      await release.promise;
      held = (await readdir(root)).includes(".setup-lock");
    }
    return stage(id, context);
  }});
  assert.ok(held);
  assert.equal(result.status, "partial");
  assert.ok(result.error);
  assert.ok(!(await readdir(root)).includes(".setup-lock"));
});

test("concurrent transfer snapshots drain before the final journal", async t => {
  const { options, stage, root } = await fixture(t);
  const ready = Promise.withResolvers();
  const callbacks = [];
  const result = await applySetup({ ...options, installComponent: async (id, context) => {
    if (id === "uv" || id === "gbdk") {
      callbacks.push(context.onProgress);
      context.onProgress({phase:"downloading",bytes:12,total:36,rate:400});
      if (callbacks.length === 2) ready.resolve();
      await ready.promise;
      context.onProgress({phase:"extract-start"});
    }
    return stage(id, context);
  }});
  assert.equal(result.status, "complete");
  for (const report of callbacks) report({phase:"downloading",bytes:0});
  const journal = JSON.parse(await readFile(path.join(root, "last-run.json")));
  assert.equal(journal.activityVersion,1);
  assert.deepEqual(journal.components, JSON.parse(JSON.stringify(result.components)));
  assert.ok(journal.components.every(item=>item.status==="prepared"));
});

test("the bundled playtesting lock pins the catalog and all imported dependencies", async () => {
  const {parseResolvedRequirements} = await import("../../../engine/scripts/setup-components.mjs");
  const source = await readFile(new URL("../../../engine/scripts/emulator-wheels.lock",import.meta.url),"utf8");
  const packages = parseResolvedRequirements(source);
  assert.deepEqual(packages.map(item=>item.name).sort(),["numpy","pillow","pyboy","pysdl2","pysdl2-dll"]);
  assert.ok(packages.every(item=>item.allowedDistributionSha256.length));
  assert.throws(()=>parseResolvedRequirements(source.replace(/pyboy==[\d.]+/,"pyboy==0.0.1")),{code:"INCOMPATIBLE_COMPONENT"});
  assert.throws(()=>parseResolvedRequirements(source+"other==1\n"),{code:"INVALID_REQUIREMENTS"});
});
