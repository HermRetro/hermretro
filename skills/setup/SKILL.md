---
name: setup
description: "Install or repair compiler and emulator dependencies."
version: 1.0.34
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, game-boy, gb-studio, setup]
    related_skills: [hermretro:game-development, hermretro:c-game-development, hermretro:rom-debugging, hermretro:deployment]
---

# Prepare game dependencies

Use for a missing compiler, emulator or tool that cannot start. Hermes manages the plugin itself.
Keep the selected game, configuration, plugin, receipts and existing installations intact.
Hermretro supports Linux and macOS. Node.js 22 or newer normally comes with Hermes.

## Install only missing dependencies

Read the first failure. Check [project selection](../game-development/references/project-selection.md)
and code diagnostics first. Run `chromatic_toolchain_doctor {}` for passive diagnostics.
Before preparing or repairing anything follow [dependencies and probes](references/dependencies.md)
and [setup troubleshooting](references/setup.md). Use only the requested task's missing components.
Never start a second installer or manually replace an installation. Verify the result with the relevant probe.

## In hermretro

Only a hardware request needs `chromatic_studio_device_cli {"action":"status"}`.
For `installed` or `bundled` continue. Report `unsupported` or damage without replacing files.
For `missing`, explain the proprietary download from ModRetro's npm package and show the returned terms
link. **Wait for the user to agree to those terms**, even with Hermes Approvals off. Only then call
`chromatic_studio_device_cli {"action":"install","acceptVendorTerms":true}`. Respect any additional approval
prompt and stop on denial. Verify status and use the CLI from a new chat. Use the reported location.
This installs no driver and touches no device. Follow [deployment](../deployment/SKILL.md) for each action.
