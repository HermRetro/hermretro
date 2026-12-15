import { createHash } from "node:crypto";
import { downloadArchive } from "../../../engine/scripts/setup-download.mjs";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdtemp, mkdir, readFile, realpath, rm, writeFile, symlink } from "node:fs/promises";
import { availableParallelism, tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { applySetup } from "../../../engine/scripts/setup.mjs";
import { copySetupTree, extractArchive, SetupIoError } from "../../../engine/scripts/setup-io.mjs";
import { prepareNativeImports } from "../../../engine/scripts/setup-python.mjs";
import {
  wheelReleases,
  parseResolvedRequirements,
  installWheels,
  prefetchWheels,
} from "../../../engine/scripts/setup-wheels.mjs";

async function fixture(t) {
  const root = await realpath(await mkdtemp(path.join(tmpdir(), "setup-fast-")));
  t.after(() => rm(root, { recursive: true, force: true }));
  return root;
}

async function put(file, data = "fixture") {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, data);
}

// Keep real compiler extraction, setup receipts and promotion. Only the GBDK
// download and external commands are replaced. The download waits for extraction.
for (const outcome of ["success", "failed", "cancelled"]) {
  test(
    "the bundle unpacks before GBDK finishes and only attaches after verification: " + outcome,
    { timeout: 15000 },
    async (t) => {
      const root = await fixture(t);
      const local = path.join(root, "toolchain/.local");
      const cli = path.join(local, "vendor/gb-studio");
      const sdk = path.join(local, "gbdk");
      const controller = new AbortController();
      const unpacked = Promise.withResolvers();
      let attached = false;
      const result = await applySetup({
        root,
        yes: true,
        components: ["build"],
        signal: controller.signal,
        detect: async () => ({
          components: [
            ["gbdk", sdk],
            ["cli", cli],
          ].map(([id, file]) => ({ id, status: existsSync(file) ? "ready" : "missing" })),
        }),
        probe: async (_, { probes }) => ({
          probesPassed: outcome !== "failed" || !probes.includes("gbdk-version"),
          probeResults: [],
        }),
        componentIO: {
          async downloadArchive() {
            await unpacked.promise;
            assert.ok(!existsSync(cli));
            if (outcome === "cancelled") controller.abort();
            return { path: "fixture" };
          },
          async extractArchive(file, directory, context, opts) {
            if (file === "fixture") {
              await put(path.join(directory, "gbdk/bin/lcc"));
              await put(path.join(directory, "gbdk/include/gbdk/version.h"), "#define __GBDK_VERSION 450\n");
              await put(path.join(directory, "gbdk/examples/demo.c"));
              await put(path.join(directory, "gbdk/licenses/notice"));
              return;
            }
            try {
              return await extractArchive(file, directory, context, opts);
            } finally {
              unpacked.resolve();
            }
          },
          async copySetupTree(source, destination, context, options) {
            assert.equal(JSON.parse(await readFile(path.join(root, "receipts/gbdk.json"))).status, "ready");
            attached = true;
            return copySetupTree(source, destination, context, options);
          },
          runSetupCommand: async () => ({ stdout: "4.3.2" }),
        },
      });
      assert.equal(attached, outcome === "success", JSON.stringify(result.components.map((i) => i.error)));
      assert.equal(existsSync(cli), outcome === "success");
      assert.equal(existsSync(path.join(root, ".setup-lock")), false);
      const item = result.components.find((c) => c.id === "cli");
      if (outcome !== "success") {
        assert.equal(item.status, outcome === "failed" ? "blocked" : "cancelled");
        assert.ok(existsSync(item.stageRoot));
        return;
      }
      assert.equal(result.status, "complete");
      const embedded = path.join(cli, "buildTools", process.platform + "-" + process.arch, "gbdk");
      assert.equal(await readFile(path.join(embedded, "licenses/notice"), "utf8"), "fixture");
      assert.ok(!existsSync(path.join(embedded, "examples")));
      assert.ok(existsSync(path.join(sdk, "examples/demo.c")));
      assert.ok(!existsSync(item.stageRoot));
    },
  );
}

test("copy keeps single files and preflights links before parallel work", async (t) => {
  const setupRoot = await fixture(t);
  const source = path.join(setupRoot, "input");
  const file = path.join(source, "data");
  const output = path.join(setupRoot, "stage/output");
  await put(file);
  await copySetupTree(file, output, { setupRoot });
  assert.equal(await readFile(output, "utf8"), "fixture");
  await symlink(file, path.join(source, "link"));
  await assert.rejects(copySetupTree(source, output + "-tree", { setupRoot }), { code: "UNSAFE_PATH" });
  assert.ok(!existsSync(output + "-tree"));
});

test("every early wheel exactly matches the pinned interpreter and lock", async () => {
  const read = (name) => readFile(new URL("../../../engine/scripts/emulator-wheels." + name, import.meta.url), "utf8");
  const packages = parseResolvedRequirements(await read("lock"));
  const catalog = await read("tsv");
  for (const system of ["linux", "darwin"])
    for (const arch of system === "linux" ? ["arm64", "x64"] : ["arm64"])
      for (const minor of ["3.13", "3.14"]) {
        const releases = wheelReleases(catalog, packages, system + "-" + arch, minor);
        assert.equal(releases.length, 5);
        for (const { archive, url } of releases) {
          assert.ok(url.startsWith("https://files.pythonhosted.org/packages/"));
          assert.ok(archive.includes("-none-") || archive.includes("-cp" + minor.replace(".", "") + "-"));
          assert.ok(archive.includes("none-any") || archive.includes(system === "darwin" ? "macosx" : "manylinux"));
          assert.ok(
            archive.includes("none-any") ||
              archive.includes("universal2") ||
              archive.includes(arch === "x64" ? "x86_64" : system === "darwin" ? "arm64" : "aarch64"),
          );
        }
      }
  assert.equal(wheelReleases(catalog, packages, "darwin-x64", "3.14"), undefined);
  assert.equal(wheelReleases(catalog, packages, "win32-x64", "3.14"), undefined);
  assert.equal(wheelReleases(catalog.replace(/[a-f0-9]{64}/gu, "x"), packages, "linux-x64", "3.14"), undefined);
});

test("local wheels keep the hash policy and fall back only on confirmed command failure", async () => {
  const context = { wheels: Promise.resolve({ minor: "3.14", directories: ["/wheels"] }) };
  const options = { uvExecutable: "uv", pythonExecutable: "python", pythonVersion: "3.14.9", resolved: "lock" };
  for (const exitObserved of [true, false]) {
    const calls = [];
    const result = installWheels(
      context,
      async (_, exe, args) => {
        calls.push(args);
        assert.ok(
          args.includes("--require-hashes") && args.includes("--only-binary") && args.includes("--no-python-downloads"),
        );
        if (args.includes("--no-index")) throw new SetupIoError("COMMAND_FAILED", "rejected", { exitObserved });
      },
      options,
    );
    if (exitObserved) {
      assert.equal(await result, "uv");
      assert.ok(calls[1].includes("--default-index"));
    } else {
      await assert.rejects(result, { code: "COMMAND_FAILED" });
      assert.equal(calls.length, 1);
    }
  }
});

for (const late of [true, false]) {
  test(
    "native import helpers drain and an uncertain exit outranks other failures, late=" + late,
    { skip: availableParallelism() < 2 },
    async () => {
      const exited = Promise.withResolvers();
      let settled = 0;
      const result = prepareNativeImports({ platform: "darwin" }, "python", async (_, exe, args, { timeoutMs }) => {
        assert.ok(timeoutMs <= 10000);
        const uncertain = args.length === 4;
        if (uncertain === late) await exited.promise;
        else exited.resolve();
        settled++;
        throw new SetupIoError("COMMAND_FAILED", "helper", { exitObserved: !uncertain });
      });
      await assert.rejects(result, (error) => error.details.exitObserved === false);
      assert.ok(settled >= 2 && settled <= 8);
    },
  );
}

test("warmup is optional, honors cancellation and never runs on Linux", async () => {
  let calls = 0;
  const command = async () => {
    calls++;
    throw new SetupIoError("COMMAND_FAILED", "optional", { exitObserved: true });
  };
  await prepareNativeImports({ platform: "linux" }, "python", command);
  assert.equal(calls, 0);
  await prepareNativeImports({ platform: "darwin" }, "python", command);
  await assert.rejects(prepareNativeImports({ platform: "darwin", signal: AbortSignal.abort() }, "python", command), {
    code: "ABORT_ERR",
  });
});

test("offline wheel repair accepts only a verified archive and never starts a download", async (t) => {
  const setupRoot = await fixture(t);
  const archive = "fixture-1.0-py3-none-any.whl";
  const sha256 = createHash("sha256").update("wheel").digest("hex");
  const release = { archive, sha256, url: "https://files.pythonhosted.org/packages/" + archive };
  const offline = () => downloadArchive(release, { setupRoot }, { cacheOnly: true, fetchImpl: assert.fail });
  assert.equal(await offline(), undefined);
  assert.ok(!existsSync(path.join(setupRoot, "partial")));
  const result = await downloadArchive(release, { setupRoot }, { fetchImpl: async () => new Response("wheel") });
  assert.equal(result.path, path.join(setupRoot, "cache", "wheels", sha256, archive));
  assert.equal((await offline()).reused, true);
  await writeFile(result.path, "wrong");
  assert.equal(await offline(), undefined);
  assert.ok(!existsSync(result.path));
});

test("parallel wheels drain on failure and repair offline", { timeout: 5000 }, async (t) => {
  const root = await fixture(t);
  const context = { setupRoot: root, packageRoot: root, platform: "linux", arch: "x64" };
  await mkdir(path.join(root, "cache", "uv"), { recursive: true });
  await mkdir(path.join(root, "partial"));
  const lock = [],
    catalog = [];
  for (const pkg of ["pyboy-2.7.0", "pillow-12.3.0"]) {
    const name = pkg + "-py3-none-any.whl";
    const digest = createHash("sha256").update(name).digest("hex");
    lock.push(pkg.replace("-", "==") + " --hash=sha256:" + digest);
    catalog.push(["linux-x64", "*", digest, "aa/bb/" + "c".repeat(60) + "/" + name].join("\t"));
  }
  await put(path.join(root, "scripts/emulator-wheels.lock"), lock.join("\n"));
  await put(path.join(root, "scripts/emulator-wheels.tsv"), catalog.join("\n"));
  const started = Promise.withResolvers();
  let requests = 0,
    drained = false;
  t.mock.method(globalThis, "fetch", async (url, { signal }) => {
    requests++;
    if (requests === 1) {
      await started.promise;
      return new Response(null, { status: 503 });
    }
    if (requests === 2) {
      started.resolve();
      return new Promise((_, reject) =>
        signal.addEventListener(
          "abort",
          () =>
            setImmediate(() => {
              drained = true;
              reject(signal.reason);
            }),
          { once: true },
        ),
      );
    }
    return new Response(path.basename(url.pathname));
  });
  assert.equal(await prefetchWheels(context, "3.14"), undefined);
  assert.ok(drained);
  const result = await prefetchWheels(context, "3.14");
  assert.equal(result.directories.length, 2);
  assert.equal(requests, 4);
  const source = await installWheels(context, async (_, exe, args) => assert.ok(args.includes("--no-index")), {
    uvExecutable: "uv",
    pythonExecutable: "python",
    pythonVersion: "3.14.9",
    resolved: "lock",
  });
  assert.equal(source, "locked-archives");
  assert.equal(requests, 4);
});

test("pausing a local wheel install keeps the lock when uv exit is unconfirmed", async (t) => {
  const root = await fixture(t);
  const controller = new AbortController();
  let commands = 0;
  const result = await applySetup({
    root,
    yes: true,
    components: ["emulator"],
    signal: controller.signal,
    detect: async () => ({ components: [{ id: "uv", status: "ready" }] }),
    probe: async () => ({ probesPassed: true, probeResults: [] }),
    installComponent: async (id, context) => {
      assert.equal(id, "emulator");
      return installWheels(
        { ...context, wheels: { minor: "3.14", directories: ["/wheels"] } },
        async (_, exe, args) => {
          commands++;
          assert.ok(args.includes("--no-index"));
          controller.abort();
          throw new SetupIoError("ABORT_ERR", "uv exit uncertain", { exitObserved: false });
        },
        { uvExecutable: "uv", pythonExecutable: "python", pythonVersion: "3.14.9", resolved: "lock" },
      );
    },
  });
  assert.equal(commands, 1, JSON.stringify(result.components));
  assert.equal(result.status, "cancelled");
  assert.equal(result.unsafeToRetry, true);
  assert.ok(existsSync(path.join(root, ".setup-lock")));
});
