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

export function runtimeExecutablePaths(root, platform = process.platform) {
  const apps = path.join(root, ".local", "apps");
  const vendorCli = path.join(root, ".local", "vendor", "gb-studio", "out", "cli", "gb-studio-cli.js");
  const macApplication = path.join(apps, "GB Studio.app");
  const macCli = path.join(macApplication, "Contents", "Resources", "app", "out", "cli", "gb-studio-cli.js");
  const desktopCandidates =
    platform === "darwin"
      ? [macApplication, path.join(path.sep, "Applications", "GB Studio.app")]
      : [path.join(apps, "gb-studio-linux.AppImage"), path.join(apps, "gb-studio-linux-arm64.AppImage")];
  return {
    gbdkCompiler: path.join(root, ".local", "gbdk", "bin", "lcc"),
    gbdkAssetConverter: path.join(root, ".local", "gbdk", "bin", "png2asset"),
    emulatorPython: path.join(root, ".local", "pyboy-venv", "bin", "python"),
    cliCandidates: [vendorCli, macCli],
    desktopCandidates,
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
export function sanitizeSubprocessEnvironment(
  environment,
  _platform = process.platform,
  trustedTemporaryDirectory,
  options = {},
) {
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
