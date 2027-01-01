import path from "node:path";

const UNSAFE_SUBPROCESS_VARIABLES = new Set([
  "NODE_OPTIONS",
  "NODE_PATH",
  "NODE_EXTRA_CA_CERTS",
  "NODE_REPL_HISTORY",
  "PYTHONPATH",
  "PYTHONHOME",
  "PYTHONSTARTUP",
  "PYTHONUSERBASE",
  "PYTHONWARNINGS",
  "PYTHONINSPECT",
  "PYTHONBREAKPOINT",
  "VIRTUAL_ENV",
  "CONDA_PREFIX",
  "BASH_ENV",
  "ENV",
]);
const TEMPORARY_VARIABLES = new Set(["TMP", "TEMP", "TMPDIR"]);

export function compilerDirectories(root) {
  return [
    path.join(root, ".local", "vendor", "gb-studio"),
    path.join(root, ".local", "apps", "GB Studio.app", "Contents", "Resources", "app"),
  ];
}

export function runtimeExecutablePaths(root) {
  return {
    gbdkCompiler: path.join(root, ".local", "gbdk", "bin", "lcc"),
    gbdkAssetConverter: path.join(root, ".local", "gbdk", "bin", "png2asset"),
    emulatorPython: path.join(root, ".local", "pyboy-venv", "bin", "python"),
    cliCandidates: compilerDirectories(root).map((dir) => path.join(dir, "out", "cli", "gb-studio-cli.js")),
  };
}

export function assertSafePlatformPath(input) {
  if (typeof input !== "string" || input.includes("\0")) {
    throw new TypeError("A filesystem path must be a string without NUL characters.");
  }
}

export function isPathWithinRoot(root, candidate) {
  try {
    assertSafePlatformPath(root);
    assertSafePlatformPath(candidate);
    if (!path.isAbsolute(root)) return false;
    const absoluteRoot = path.resolve(root);
    const absoluteCandidate = path.resolve(absoluteRoot, candidate);
    const relative = path.relative(absoluteRoot, absoluteCandidate);
    return (
      relative === "" || (relative !== ".." && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative))
    );
  } catch {
    return false;
  }
}

/** Keep operating-system launch variables while excluding hostile project configuration. */
export function sanitizeSubprocessEnvironment(environment, trustedTemporaryDirectory, options = {}) {
  const output = {};
  const certificateAuthority = options.preserveCertificateAuthority ? environment.NODE_EXTRA_CA_CERTS : undefined;
  for (const [key, value] of Object.entries(environment)) {
    if (
      UNSAFE_SUBPROCESS_VARIABLES.has(key) ||
      key.startsWith("UV_") ||
      (trustedTemporaryDirectory !== undefined && TEMPORARY_VARIABLES.has(key))
    ) {
      continue;
    }
    output[key] = value;
  }
  if (trustedTemporaryDirectory !== undefined) {
    assertSafePlatformPath(trustedTemporaryDirectory);
    output.TMPDIR = trustedTemporaryDirectory;
    output.TMP = trustedTemporaryDirectory;
    output.TEMP = trustedTemporaryDirectory;
  }
  if (certificateAuthority !== undefined) output.NODE_EXTRA_CA_CERTS = certificateAuthority;
  return output;
}
