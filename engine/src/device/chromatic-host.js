import { selectChromaticTarget } from "../../scripts/chromatic-runtime.mjs";
export function hostSupport(options) {
  const platform = options.platform ?? process.platform;
  const arch = options.arch ?? process.arch;
  let backend;
  try {
    backend = {
      supported: true,
      target: selectChromaticTarget(options),
      verification: "performed-before-each-vendor-command",
    };
  } catch (error) {
    backend = { supported: false, reason: error instanceof Error ? error.message : String(error) };
  }
  return {
    platform,
    arch,
    backend,
    pluginPlatformSupport: "separate-from-vendor-binary-availability",
    drivers: {
      status: platform === "darwin" ? "not_required" : "not_checked",
      requirement:
        platform === "darwin"
          ? "No vendor driver installation is required on macOS."
          : platform === "linux"
            ? "The plugin requests OS consent through pkexec to run the bundled udev-rule installer. A desktop polkit agent is required; no terminal/password fallback is used."
            : "No supported vendor driver setup is available for this platform.",
      statusProbeAvailable: false,
    },
    runtimePrerequisites: { status: "described-by-backend-target" },
  };
}
