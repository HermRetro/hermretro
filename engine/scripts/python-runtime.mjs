/** Cheap binding checks shared by passive detection and the actual worker launch. */
import { lstatSync, readFileSync, realpathSync, statSync } from "node:fs";
import path from "node:path";

export const HOST_PYTHON = "hermes-python-and-pypi-wheels";

export function interpreterIdentity(filename) {
  const executable = realpathSync(filename);
  const info = statSync(executable);
  if (!info.isFile()) throw new Error("Expected a Python executable.");
  return { executable, ino: info.ino, size: info.size, mtimeMs: info.mtimeMs };
}

export function checkInterpreter(filename, binding) {
  const current = interpreterIdentity(filename);
  if (!binding || Object.keys(current).some((key) => current[key] !== binding[key]))
    throw new Error("The Hermes interpreter changed. Repair the playtesting environment.");
}

export function boundPythonVersion(filename, proof, receipt) {
  const venv = path.dirname(path.dirname(filename));
  const recorded = receipt?.destination === venv ? receipt.provenance : undefined;
  if (proof?.type !== HOST_PYTHON && recorded?.type !== HOST_PYTHON) return;
  if (
    proof?.type !== HOST_PYTHON ||
    recorded?.type !== HOST_PYTHON ||
    !["prepared", "ready"].includes(receipt.status) ||
    recorded.pythonVersion !== proof.pythonVersion ||
    !/^3\.(13|14)\.\d+$/u.test(proof.pythonVersion)
  )
    throw new Error("The Hermes playtesting environment needs repair.");
  checkInterpreter(filename, proof.interpreter);
  checkInterpreter(filename, recorded.interpreter);
  return proof.pythonVersion;
}

function readMetadata(marker) {
  const info = lstatSync(marker, { throwIfNoEntry: false });
  if (!info) return;
  if (!info.isFile() || info.size > 1024 * 1024) throw new Error("Invalid playtesting environment metadata.");
  return JSON.parse(readFileSync(marker, "utf8"));
}

export function emulatorReceipt(venv) {
  const root = path.resolve(venv, "../../..");
  if (venv === path.join(root, "toolchain", ".local", "pyboy-venv"))
    return { root, filename: path.join(root, "receipts", "emulator.json") };
}

export function checkEmulatorPython(filename) {
  const venv = path.dirname(path.dirname(filename));
  if (path.basename(venv) !== "pyboy-venv") return;
  const location = emulatorReceipt(venv);
  const receipt = location && readMetadata(location.filename);
  boundPythonVersion(filename, readMetadata(path.join(venv, ".codex-setup-emulator.json")), receipt);
}
