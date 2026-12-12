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

export function checkEmulatorPython(filename) {
  const venv = path.dirname(path.dirname(filename));
  if (path.basename(venv) !== "pyboy-venv") return;
  const marker = path.join(venv, ".codex-setup-emulator.json");
  const info = lstatSync(marker, { throwIfNoEntry: false });
  if (!info) return;
  if (!info.isFile() || info.size > 1024 * 1024) throw new Error("Invalid playtesting environment metadata.");
  const proof = JSON.parse(readFileSync(marker, "utf8"));
  if (proof.type === HOST_PYTHON) checkInterpreter(filename, proof.interpreter);
}
