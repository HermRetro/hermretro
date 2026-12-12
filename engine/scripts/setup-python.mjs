/** Python selection and verification for the locked emulator installer. */
import { readFile, realpath, rm } from "node:fs/promises";
import { availableParallelism } from "node:os";
import path from "node:path";
import { assertOwnedPath, checkSetupAbort, metadata, SetupIoError } from "./setup-io.mjs";
import { checkInterpreter, interpreterIdentity } from "./python-runtime.mjs";

const inspect = `
import json, os, platform, sys, sysconfig
print(json.dumps(dict(
    python=platform.python_version(), implementation=sys.implementation.name, release=sys.version_info.releaselevel,
    machine=platform.machine(), system=sys.platform, threaded=bool(sysconfig.get_config_var("Py_GIL_DISABLED")),
    executable=os.path.realpath(sys._base_executable), prefix=os.path.realpath(sys.prefix),
    base=os.path.realpath(sys.base_prefix))))
`;

// First loads of PyBoy’s many native extensions dominate fresh macOS installs.
// Divide just the pinned wheel's extensions among isolated, short-lived loaders.
// Nothing here establishes readiness. The ordinary headless probe still runs.
const loadExtensions = `
import ctypes, importlib.metadata, sys, sysconfig
from pathlib import Path
root = Path(sysconfig.get_path("platlib")).resolve()
suffix = sysconfig.get_config_var("EXT_SUFFIX")
wheel = importlib.metadata.distribution("pyboy")
files = sorted(str(f) for f in wheel.files if f.parts[0] == "pyboy" and f.name.endswith(suffix))
for name in files[int(sys.argv[1])::int(sys.argv[2])]:
    module = root / name
    if module.resolve(strict=True) == module and module.is_relative_to(root / "pyboy"):
        ctypes.CDLL(str(module))
`;

export async function prepareNativeImports(context, python, command) {
  if (context.platform !== "darwin") return;
  checkSetupAbort(context.signal);
  const workers = Math.min(8, availableParallelism());
  if (workers < 2) return;
  const tasks = [["import numpy, PIL.Image, sdl2"]];
  for (let i = 0; i < workers - 1; i++) tasks.push([loadExtensions, String(i), String(workers - 1)]);
  const results = await Promise.allSettled(
    tasks.map(async (args) =>
      command(context, python, ["-I", "-B", "-c", ...args], {
        label: "Prepare native playtesting imports",
        timeoutMs: 8000,
      }),
    ),
  );
  // A helper can fail harmlessly, but an unconfirmed exit forbids moving this venv or retrying.
  for (const result of results)
    if (result.status === "rejected" && result.reason?.details?.exitObserved === false) throw result.reason;
  checkSetupAbort(context.signal);
}

// A blank 32 KiB ROM with a valid header checksum exercises a real frame without a project or device.
export const playProbe = `
import importlib.metadata as m, io, json, platform, sys
import pyboy
from PIL import Image
rom = bytearray(32768)
rom[0x14d] = (-25) % 256
game = pyboy.PyBoy(io.BytesIO(rom), window="null", sound_emulated=False)
try:
    if not game.tick(1, True) or game.screen.image.size != (160, 144):
        raise RuntimeError("No playtesting frame")
finally:
    game.stop(save=False)
print(json.dumps(dict(python=platform.python_version(), pyboy=m.version("pyboy"), pillow=m.version("pillow"),
    prefix=sys.prefix, basePrefix=sys.base_prefix, distributions=sorted(
        [dict(name=d.metadata["Name"], version=d.version) for d in m.distributions()], key=lambda d:d["name"].lower()))))
`;

export function hostCandidate(context) {
  const candidate = context.brokerPython;
  if (!["darwin", "linux"].includes(context.platform) || !candidate || !path.isAbsolute(candidate)) return;
  return candidate;
}

export function canFallback(error, signal) {
  return (
    !signal?.aborted &&
    error.details?.exitObserved !== false &&
    [
      "COMMAND_SPAWN_FAILED",
      "COMMAND_FAILED",
      "COMMAND_TIMEOUT",
      "INCOMPATIBLE_COMPONENT",
      "COMPONENT_PROBE_FAILED",
      "HOST_UNAVAILABLE",
    ].includes(error.code)
  );
}

// Only interpreter launches and executable reads use this handler. Other setup I/O errors stay terminal.
export function pythonAccessError(error) {
  if (error instanceof SetupIoError && (error.details?.exitObserved !== true || error.details.pid)) throw error;
  if (["ENOENT", "ENOTDIR", "EACCES", "ENOEXEC", "EPERM", "ETXTBSY"].includes(error.code))
    throw new SetupIoError("HOST_UNAVAILABLE", "The selected Python is no longer available.", {}, error);
  throw error;
}

async function inspectPython(context, executable, command) {
  const result = await command(context, executable, ["-I", "-B", "-c", inspect], {
    label: "Check playtesting interpreter and environment",
    timeoutMs: 15000,
  }).catch(pythonAccessError);
  try {
    return JSON.parse(result.stdout);
  } catch (error) {
    throw new SetupIoError("INCOMPATIBLE_COMPONENT", "Python did not report its runtime identity.", {}, error);
  }
}

export async function inspectHost(context, filename, command) {
  let identity;
  try {
    identity = interpreterIdentity(filename);
  } catch (error) {
    throw new SetupIoError("HOST_UNAVAILABLE", "Hermes Python is no longer available.", {}, error);
  }
  const host = await inspectPython(context, identity.executable, command);
  const machines = context.arch === "arm64" ? ["arm64", "aarch64"] : ["x86_64", "AMD64"];
  if (
    host?.implementation !== "cpython" ||
    host.release !== "final" ||
    host.threaded ||
    !/^3\.(13|14)\.\d+$/u.test(host.python) ||
    host.system !== context.platform ||
    !machines.includes(host.machine) ||
    host.prefix !== host.base ||
    host.executable !== identity.executable
  )
    throw new SetupIoError("INCOMPATIBLE_COMPONENT", "Hermes Python cannot run the pinned playtesting wheels.");
  return { identity, version: host.python, base: host.base };
}

export async function verifyPrivate(context, python, base, command) {
  const config = path.join(context.finalPath, "pyvenv.cfg");
  await assertOwnedPath(context.setupRoot, config);
  const text = await readFile(config, "utf8");
  if (
    !/^include-system-site-packages\s*=\s*false\s*$/imu.test(text) ||
    /^include-system-site-packages\s*=\s*true/imu.test(text)
  )
    throw new SetupIoError("UNSAFE_PYTHON", "The new environment must exclude system packages.");
  await assertOwnedPath(context.setupRoot, path.dirname(python));
  try {
    checkInterpreter(python, base.identity);
  } catch (error) {
    throw new SetupIoError("HOST_UNAVAILABLE", "The selected Python changed during setup.", {}, error);
  }
  const info = await inspectPython(context, python, command);
  if (
    info?.prefix !== context.finalPath ||
    info.base === info.prefix ||
    info.executable !== base.identity.executable ||
    info.python !== base.version ||
    (base.base && info.base !== base.base)
  )
    throw new SetupIoError("UNSAFE_PYTHON", "Refusing to install outside the private playtesting environment.");
}

// Only outputs of this attempt are eligible. Reused interpreters and uv's wheel cache are never trimmed.
const managedExtras = [
  "include/python3.13",
  "share/terminfo",
  "lib/python3.13/ensurepip",
  "lib/python3.13/idlelib",
  "lib/python3.13/tkinter",
  "lib/python3.13/site-packages/pip",
  "bin/pip",
  "bin/pip3",
  "bin/pip3.13",
  "lib/tcl9",
  "lib/tcl9.0",
  "lib/tk9.0",
  "lib/itcl4.3.5",
  "lib/thread3.0.4",
  "lib/libtcl9.0.so",
  "lib/libtcl9tk9.0.so",
  "lib/libtcl9.0.dylib",
  "lib/libtcl9tk9.0.dylib",
];
const wheelExtras = [
  "sdl2/examples",
  "sdl2/tests",
  "numpy/tests",
  ...[
    "_core",
    "_pyinstaller",
    "f2py",
    "fft",
    "lib",
    "linalg",
    "ma",
    "matrixlib",
    "polynomial",
    "random",
    "testing",
    "typing",
  ].map((name) => "numpy/" + name + "/tests"),
];

async function slim(context, root, extras) {
  const removed = [];
  for (const name of extras) {
    checkSetupAbort(context.signal);
    const file = path.join(root, name);
    await assertOwnedPath(context.setupRoot, file, { allowMissing: true });
    const info = await metadata(file);
    if (!info || (!info.isDirectory() && !info.isFile())) continue;
    await rm(file, { recursive: info.isDirectory() });
    removed.push(name);
  }
  return removed;
}

export async function slimManaged(context, executable, previous) {
  if (context.platform === "win32") return [];
  const directory = path.dirname(path.dirname(await realpath(executable)));
  const name = path.basename(directory);
  if (
    path.dirname(directory) !== path.join(context.setupRoot, "python") ||
    !name.startsWith("cpython-3.13.12-") ||
    previous.includes(name)
  )
    return [];
  return slim(context, directory, managedExtras);
}

export async function slimWheels(context, version) {
  if (context.platform === "win32") return [];
  const minor = version.split(".").slice(0, 2).join(".");
  return slim(context, path.join(context.finalPath, "lib", "python" + minor, "site-packages"), wheelExtras);
}
