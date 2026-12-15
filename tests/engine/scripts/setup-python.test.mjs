import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, realpath, rename, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { detectDependencies } from "../../../engine/scripts/dependency-doctor.mjs";
import { checkEmulatorPython, HOST_PYTHON } from "../../../engine/scripts/python-runtime.mjs";
import { installComponent, parseResolvedRequirements } from "../../../engine/scripts/setup-components.mjs";
import { runSetupCommand as launch, SetupIoError } from "../../../engine/scripts/setup-io.mjs";
import { canFallback, hostCandidate, slimManaged } from "../../../engine/scripts/setup-python.mjs";
import { applySetup } from "../../../engine/scripts/setup.mjs";

const managedType = "uv-managed-python-and-pypi-wheels";

async function put(file, contents = "fixture") {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, contents, { mode: 0o755 });
}

// Keep the real setup lock, receipts, venv links, trimming and late probe. Only subprocesses are simulated.
async function fixture(t, options = {}) {
  const temp = await realpath(await mkdtemp(path.join(tmpdir(), "python-reuse-")));
  t.after(() => rm(temp, { recursive: true, force: true }));
  const root = path.join(temp, "setup");
  const host = path.join(temp, "hermes/bin/python");
  const managed = path.join(root, "python/cpython-3.13.12-test/bin/python3.13");
  const header = path.resolve(managed, "../../include/python3.13/Python.h");
  const venv = path.join(root, "toolchain/.local/pyboy-venv");
  const python = path.join(venv, "bin/python");
  const marker = path.join(venv, ".codex-setup-emulator.json");
  const receipt = path.join(root, "receipts/emulator.json");
  const uv = path.join(root, "uv", process.platform + "-" + process.arch, "uv");
  const installs = [];
  await put(host);
  let selected, checked, distributions;

  async function runSetupCommand(executable, args, { env, cwd }) {
    const hostAttempt = env.UV_PYTHON_PREFERENCE === "only-system";
    const base = hostAttempt ? host : managed;
    const version = hostAttempt ? (options.version ?? "3.14.9") : "3.13.12";
    const prefix = path.dirname(path.dirname(base));
    if (args[0] === "--version") return { stdout: "uv 0.12.6" };
    if (args[1] === "python") {
      assert.equal(env.UV_PYTHON_PREFERENCE, "only-managed");
      if (args[2] === "find") return { stdout: managed };
      await put(managed);
      await put(header);
      return {};
    }
    if (args[1] === "venv") {
      selected = args[args.indexOf("--python") + 1];
      assert.equal(selected, base);
      checked = false;
      await mkdir(path.dirname(python));
      await symlink(selected, python);
      await put(
        path.join(venv, "pyvenv.cfg"),
        "version = " + version + "\ninclude-system-site-packages = " + !!options.shared,
      );
      return {};
    }
    if (args[1] === "pip") {
      assert.ok(checked);
      assert.ok(args.includes("--require-hashes") && args.includes("--only-binary"));
      assert.equal(args[args.indexOf("--python") + 1], python);
      installs.push(selected);
      if (options.failure) throw options.failure;
      distributions = parseResolvedRequirements(await readFile(args[args.indexOf("--requirements") + 1], "utf8"));
      const numpy = path.join(venv, "lib/python" + version.slice(0, 4) + "/site-packages/numpy");
      await put(path.join(numpy, "tests/example.py"));
      await put(path.join(numpy, "__init__.py"));
      return {};
    }
    assert.deepEqual(args.slice(0, 3), ["-I", "-B", "-c"]);
    if (executable === managed) return { stdout: version };
    if (args[3].includes("game.tick")) {
      if (hostAttempt && options.loss === "spawn") {
        await rename(host, host + ".old");
        return launch(executable, args, { cwd, env });
      }
      if (hostAttempt && options.loss === "hash") await rename(host, host + ".old");
      return {
        stdout: JSON.stringify({
          python: version,
          prefix: venv,
          basePrefix: prefix,
          distributions,
          pyboy: "2.7.0",
          pillow: "12.3.0",
        }),
      };
    }
    checked = executable === python;
    return {
      stdout: JSON.stringify({
        python: version,
        implementation: "cpython",
        release: "final",
        system: process.platform,
        machine: process.arch === "arm64" ? "arm64" : "x86_64",
        executable: base,
        prefix: checked ? venv : prefix,
        base: prefix,
      }),
    };
  }

  const run = () =>
    applySetup({
      root,
      yes: true,
      components: ["emulator"],
      environment: { HERMRETRO_BROKER_PYTHON: host },
      detect: async () => ({
        components: ["uv", "python", "pyboy", "pillow"].map((id) => ({
          id,
          status: existsSync(id === "uv" ? uv : python) ? "ready" : "missing",
        })),
      }),
      probe: async (_, { probes }) => {
        const verifyingHost = probes.includes("emulator-import") && selected === host;
        if (verifyingHost && options.loss === "final") await rename(host, host + ".old");
        return { probesPassed: !(options.late && verifyingHost), probeResults: [] };
      },
      installComponent: async (id, context) => {
        if (id === "uv") {
          const preparedPath = path.join(context.stageRoot, "uv-bin");
          await put(path.join(preparedPath, "uv"));
          return { preparedPath };
        }
        await mkdir(path.join(root, "python"), { recursive: true });
        return installComponent(id, { ...context, io: { runSetupCommand } }, { UV_PYTHON_PREFERENCE: "only-managed" });
      },
    });
  const status = async () =>
    (await detectDependencies({ setupRoot: root, tasks: ["play"] })).components.find((item) => item.id === "python")
      .status;
  return { run, host, managed, header, python, venv, root, marker, receipt, status, installs };
}

test("Hermes Python binds the private interpreter to both prepared and ready receipts", async (t) => {
  const f = await fixture(t);
  const result = await f.run();
  assert.equal(result.status, "complete", JSON.stringify(result.components.at(-1).error));
  assert.deepEqual(f.installs, [f.host]);
  const proof = JSON.parse(await readFile(f.marker));
  assert.equal(proof.type, HOST_PYTHON);
  assert.deepEqual(proof.trimmed, { managed: [], wheels: ["numpy/tests"] });
  assert.ok(existsSync(path.join(f.venv, "lib/python3.14/site-packages/numpy/__init__.py")));
  assert.equal(await f.status(), "ready");
  checkEmulatorPython(f.python);
  for (const binding of [
    { GB_STUDIO_TOOLCHAIN_ROOT: path.join(f.root, "toolchain") },
    { GB_STUDIO_PYTHON: f.python },
  ]) {
    const report = await detectDependencies({
      environment: { HOME: path.dirname(f.root), ...binding },
      tasks: ["play"],
    });
    assert.equal(report.components.find((item) => item.id === "python").status, "ready");
  }
  const record = JSON.parse(await readFile(f.receipt));
  await put(f.receipt, JSON.stringify({ ...record, status: "prepared" }));
  assert.equal(await f.status(), "ready");
  await rename(f.marker, f.marker + ".old");
  assert.notEqual(await f.status(), "ready");
  assert.throws(() => checkEmulatorPython(f.python), /repair/);
  await rename(f.marker + ".old", f.marker);
  await rename(f.host, f.host + ".old");
  await put(f.host, "replacement");
  assert.notEqual(await f.status(), "ready");
  assert.throws(() => checkEmulatorPython(f.python), /changed/);
});

test("a failed final import quarantines just the host attempt and retries once with managed Python", async (t) => {
  const f = await fixture(t, { late: true });
  const result = await f.run();
  const last = result.components.at(-1);
  assert.equal(result.status, "complete", JSON.stringify(last.error));
  assert.equal(last.hostFallback.code, "COMPONENT_PROBE_FAILED");
  assert.equal(
    JSON.parse(await readFile(path.join(last.hostFallback.preserved, path.basename(f.marker)))).type,
    HOST_PYTHON,
  );
  assert.equal(last.provenance.type, managedType);
  assert.deepEqual(f.installs, [f.host, f.managed]);
  assert.equal(await realpath(f.python), f.managed);
  assert.ok(!existsSync(f.header));
  assert.equal(await f.status(), "ready");
  await put(f.header, "reused");
  assert.deepEqual(
    await slimManaged({ setupRoot: f.root, platform: process.platform }, f.managed, ["cpython-3.13.12-test"]),
    [],
  );
  assert.equal(await readFile(f.header, "utf8"), "reused");
});

test("unsupported Python goes straight to managed wheels", async (t) => {
  const f = await fixture(t, { version: "3.12.10" });
  const result = await f.run();
  assert.equal(result.status, "complete");
  assert.deepEqual(f.installs, [f.managed]);
  assert.equal(result.components.at(-1).hostFallback.code, "INCOMPATIBLE_COMPONENT");
});

test("shared packages stop setup before any wheel install", async (t) => {
  const f = await fixture(t, { shared: true });
  const result = await f.run();
  assert.equal(result.components.at(-1).error.code, "UNSAFE_PYTHON");
  assert.deepEqual(f.installs, []);
});

test("an unconfirmed wheel process never starts another installer", async (t) => {
  const f = await fixture(t, { failure: new SetupIoError("COMMAND_FAILED", "uncertain", { exitObserved: false }) });
  const result = await f.run();
  assert.equal(result.unsafeToRetry, true);
  assert.deepEqual(f.installs, [f.host]);
});

test("cancellation and unsupported host selections never cause a host retry", () => {
  assert.equal(canFallback({ code: "COMMAND_FAILED" }, AbortSignal.abort()), false);
  assert.equal(hostCandidate({ platform: "linux", brokerPython: "python3" }), undefined);
  assert.equal(hostCandidate({ platform: "win32", brokerPython: process.execPath }), undefined);
});

test("a failed fallback preserves both attempts and stops after one managed install", async (t) => {
  const f = await fixture(t, { failure: new SetupIoError("COMMAND_FAILED", "wheel install failed") });
  const result = await f.run();
  const last = result.components.at(-1);
  assert.equal(last.status, "failed");
  assert.equal(last.error.code, "COMMAND_FAILED");
  assert.equal(last.hostFallback.code, "COMMAND_FAILED");
  assert.deepEqual(f.installs, [f.host, f.managed]);
  assert.equal(await realpath(path.join(last.hostFallback.preserved, "bin/python")), f.host);
  assert.equal(await realpath(f.python), f.managed);
  assert.equal(JSON.parse(await readFile(f.receipt)).status, "failed");
});

test("pausing wheel installation retains the partial environment without falling back", async (t) => {
  const f = await fixture(t, { failure: new SetupIoError("ABORT_ERR", "cancelled") });
  const last = (await f.run()).components.at(-1);
  assert.equal(last.status, "cancelled");
  assert.equal(last.hostFallback, undefined);
  assert.deepEqual(f.installs, [f.host]);
  assert.equal(await realpath(f.python), f.host);
});

for (const loss of ["spawn", "hash", "final"]) {
  test("losing the host Python during " + loss + " retries with managed Python", async (t) => {
    const f = await fixture(t, { loss });
    const result = await f.run();
    const last = result.components.at(-1);
    assert.equal(result.status, "complete", JSON.stringify(last.error));
    assert.deepEqual(f.installs, [f.host, f.managed]);
    assert.equal(last.hostFallback.code, "HOST_UNAVAILABLE");
    assert.equal(last.provenance.type, managedType);
  });
}
