# Prepare game dependencies

Follow the shared [setup workflow](setup.md).

Hermes manages plugin installation and updates. A working plugin must not be
recreated, registered in another marketplace, or reinstalled to obtain a compiler.
Never edit installed manifests, MCP configuration, receipts or plugin-cache files.
HermRetro runs on Linux and Apple Silicon macOS. Hermes supplies the initial
Node executable.

## Diagnose the failed step

Call `chromatic_toolchain_doctor {}` when available. Authoring/device tools, compiler dependencies,
emulator dependencies, project selection and Developer Mode are separate.
For `PROJECT_SELECTION_REQUIRED` check `chromatic_session_status {}` and select this
chat's intended project. Keep the working installation. For missing compiler
or emulator dependencies use the packaged tools below. If MCP cannot start,
report the concrete launcher error. Do not manufacture a replacement plugin.

## Install only missing dependencies

Prefer `chromatic_toolchain_prepare {"components":["build"]}` for missing compiler tools,
or `["emulator"]` for local play, or both. It plans and prepares dependencies
without replacing the plugin. Show one concise progress update, then continue
the original build/preview after success. Inspect incomplete results before any
retry. A refusal is not permission to switch callers.

- Build or preview a game with `chromatic_toolchain_prepare {"components":["build"]}`.
- Play an existing ROM with `chromatic_toolchain_prepare {"components":["emulator"]}`.
- For both missing groups use `chromatic_toolchain_prepare {"components":["build","emulator"]}`.
- Source editing or flashing an existing ROM needs no compiler setup.

A request to build or play includes necessary dependency setup. Preserve real
access refusals and unresolved installer locks. Before preparation or repair,
follow [dependencies and probes](dependencies.md) and [setup troubleshooting](setup.md).
In a chat for a game installed without source, report the failed probe and use **Repair
game tools** in Settings when offered. Never substitute a terminal
installer, package manager or manual download.

Use the same stable dependency root for all operations. `chromatic_toolchain_doctor`
reports `roots.setupRoot`. Preserve configured roots. Do not silently repoint
or overwrite an independently configured toolchain. Reuse setup-owned components.
Never take over an unowned nonempty directory.

Run only the probes for the requested task after setup.

- For a GB Studio game use `chromatic_toolchain_doctor {"tasks":["projectBuild"],"probes":["cli-version","gbdk-version"]}`.
- For standalone C use `chromatic_toolchain_doctor {"tasks":["cBuild"],"probes":["gbdk-version"]}`.
- For local play use `chromatic_toolchain_doctor {"tasks":["play"],"probes":["emulator-import"]}`.
  Check that import separately for an existing ROM. The combined `play`
  task also checks compilers.

Continue the actual requested build in the same installed plugin. Verify a
real project build. Metadata readiness alone cannot establish success. For
play, observe the intended ROM.

## In hermretro

Only a hardware request needs `chromatic_studio_device_cli {"action":"status"}`.
For `installed` or `bundled` continue. Report `unsupported` or damage without replacing files.
For `missing`, explain the proprietary download from ModRetro's npm package and show the returned terms
link. **Wait for the user to agree to those terms**, even with Hermes Approvals off. Only then call
`chromatic_studio_device_cli {"action":"install","acceptVendorTerms":true}`. Respect any additional approval
prompt and stop on denial. Verify status and use the CLI from a new chat. Use the reported location.
This installs no driver and touches no device. Follow [deployment](../../deployment/SKILL.md) for each action.

## Device activation and playtesting

Activation is external. Link to the official
[ModRetro Updater](https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx).
Never collect activation codes or infer code validity from a generic write failure.
Use the [deployment skill](../../deployment/SKILL.md) for installation confirmation and unknown-write recovery.

Use the studio player for previews. When browser play is unavailable, use
the exact ROM with the supported local emulator. See [stepped playtesting](../../rom-debugging/SKILL.md).
