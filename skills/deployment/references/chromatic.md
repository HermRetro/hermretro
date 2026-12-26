# ModRetro Chromatic deployment

Use the public `chromatic_device`, `chromatic_setup`, `chromatic_play` and `chromatic_flash` tools.
See the [device guide](chromatic-device-testing.md) for platform details and manual checks.

If the plugin itself needs preparation, use the [setup skill](../../setup/SKILL.md).
Device tools with an existing ROM need only the runtime and device CLI.
Follow [setup in hermretro](../../setup/SKILL.md#in-hermretro) for a missing
CLI and explicit agreement to ModRetro's terms. The public `chromatic_setup`
tool below handles hardware. For a tool error, [recover the failed step](recovery.md).
Missing project context, denied access, and an uncertain device action need
different responses.

Use the main conversation. Never operate a device for a software playtest.
Read [device operations](operations.md) before acting.
**Hardware is off by default.** For `HARDWARE_DISABLED`
tell the user about **Chromatic hardware tools** in Settings > Plugins > hermretro.
Stop until enabled. Never bypass a refusal, use the CLI directly or press
**Install on Chromatic** for the user. Confirm the user requested this specific
operation. Respect the Hermes approval prompt on each setup, live play or flash.
A denial or unanswered prompt stops that action. Turning off prompts grants no consent.

## Browser previews

Open previews only in the studio player. If it is unavailable or blocked, retain
the URL and report the concrete limitation. Never launch or fall back to an
external browser.

Reuse the active preview URL or emulator/capture session for the same task.
When temporary testing is complete, close only the session this task owns.
Preserve user play (including paused games), ongoing recordings, and unresolved
saves or commands. Inspect status and retain recovery evidence before closing.
Never scan processes, kill by name, claim an unfamiliar port, or clean up
another task's session. An unknown action is not safe to replay.

## Choose the device and ROM

`chromatic_device {"command":"status"}` reports requirements without probing USB or proving
driver health. When discovery is in scope, use
`chromatic_device {"command":"list_devices","requestId":"<unique discovery ID>"}` so a lost
reply can be recovered. Read the returned operation and select the intended `deviceToken`, never player 1
by default. Tokens identify the current enumeration, expire after five minutes,
and are consumed by accepted cartridge detection, live play, or flash. After one
of those actions settles, rediscover and reselect before another. Reconnection,
changed enumeration, or ambiguity also requires a fresh choice.

Players 1–8 are supported. Report discovery `diagnostics` even when another
device is selectable. `conflicts` contains duplicate player numbers without
tokens. Have the user assign distinct numbers on the devices, reconnect them,
then discover again. `unmatched` preserves incomplete USB associations. Check
the reported connection/access issue without claiming a driver diagnosis.

For live play or flash, use `chromatic_rom_inspect` on the intended file within the
authorized project or workspace. Show the user the device, path, `sizeBytes`,
and SHA-256. Pass those exact values.
Never substitute a different ROM, digest, or device. If no project or workspace
is authorized, follow [project selection](../../game-development/SKILL.md).

## Prepare a first write on a new computer

Developer Mode activation is handled by the official [ModRetro Updater](https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx).
For a known never-activated computer or an explicit
`feature.developer_mode_required` result, direct the user to that updater.
Do not request, accept, submit, store, or inspect activation codes through chat,
plugin tools, a plugin browser form, or a terminal. The plugin has no activation or
activation-status workflow. Code correction also belongs in the updater.

A new plugin installation, missing local record, or successful device discovery
does not establish whether activation is needed. A generic write failure does
not establish an invalid code, a seat limit, or a USB cause. Preserve the original
write result and any uncertain cartridge outcome. Do not automatically retry it.

After the user completes the updater workflow, return to the plugin for fresh
device discovery, selection, and the normal flash confirmation. Reuse existing
explicit erase/write consent only when it covers this intended device and action.
Updater completion is not permission to write a cartridge and does not verify
that the game was installed. Build and emulator work can continue independently.

## Choose the requested action

- **Drivers**. `chromatic_setup` with `command:"install_drivers"` uses the current session
  ID. Explain Linux's all-user udev access before acting. macOS reports `not_required` without launching an installer.
  See [driver setup](chromatic-device-testing.md#driver-setup-depends-on-the-platform)
  for platform prerequisites.
- **Cartridge detection**. `chromatic_setup` with `command:"detect_cartridge"` uses the
  selected token and may reconfigure the FPGA. Do not reset, activate, reinstall,
  or invoke a privileged shell as automatic recovery.
- **Live play**. `chromatic_play` streams host-emulated video/audio without writing the
  cartridge. See [live-demo options](chromatic-device-testing.md#stream-a-live-demo)
  for duration and saves. Use the local emulator for automated input or profiling.
- **Physical video**. Follow the [physical capture guide](chromatic-capture.md) when the optional recorder is available.
- **Flash**. Apply the eligibility and consent rules below. Tell the user the ROM
  path, size, digest, and device. For a flash-only request, report the original
  write result. Label gameplay unverified unless it was observed and offer the
  [manual checks](chromatic-device-testing.md#check-the-game-manually).
  If gameplay verification was also requested, continue with available evidence
  and ask only for missing observations the tools cannot make.

Set `confirm:true` only when the user has explicitly requested the specific setup,
live-play, or write action. Give each approved attempt a unique `requestId`.

## Check the ROM and get first-flash consent

Treat the exact ROM you compiled from game project source as homebrew. No extra
provenance check is needed unless it is a known third-party commercial game.
Refuse clearly third-party commercial games even if the user owns or modifies a
copy. A game the user or their team made is eligible even if sold. For other
supplied ROMs of unknown origin, try to boot the exact inspected file in the
[local emulator](../../rom-debugging/SKILL.md) and use any credible
evidence already available that identifies that file. If eligibility remains
unclear, do not flash. Ask only for the missing evidence. For downloaded games check
[installed ROM eligibility](eligibility.md). See the [flash guide](chromatic-device-testing.md#flash-the-exact-inspected-rom)
for evidence examples and refusal wording.

Before the first flash on a device, explain that it **will erase the selected
cartridge’s existing game data, saves may be lost, and no backup is made**. Get
explicit acknowledgement and permission to write. A bare flash request is not
enough. A request that already acknowledges the loss and approves this write
satisfies it. Use that consent for later user-requested writes on the same device
without asking again. A fresh discovery token alone does not reset it.
Ask only if consent is unavailable or narrower, or device identity has changed or
is uncertain. Each subsequent write still needs a specific user request and
its own tool approval when enabled.

## Use the reported recovery guidance

After the original operation settles, use its recognized failure and
`error.details.recovery` guidance. A successful cartridge detection can also
return `result.recovery` when its flash chip is explicitly unidentified.
Keep unknown causes unknown and preserve original command evidence.

`device.program_failed` alone does not identify an activation, USB, or cartridge
cause. Read the original `chromatic_device` `operation_status` by its `operationId` and
inspect `error.message`, `error.details.vendorCode`, and any reported recovery.
For a copied preview error, use `operationId`. Its displayed `requestId` is
preview-scoped. Start with **Copy error** and the
public error summary. Optional `failureDetails` records only supported structured
evidence. An observed token does not establish a cause. If original diagnostics
are unavailable, report that limit once and keep the cause unknown. Raw command
evidence may contain sensitive text. A closed process still leaves
`cartridgeWrite: "outcome-unverified"`. Do not retry automatically.

USB/HID failures call for the indicated platform access checks. Do not
automatically install drivers. Cartridge contact guidance does not establish that a
non-ModRetro cartridge is supported. Developer Mode errors direct the user to the
official ModRetro Updater. Unknown capacity stays unknown. Do not request a code
or automatically retry the write. See the
[recovery guide](chromatic-device-testing.md#use-the-original-failure-to-choose-recovery).

## Recover an interrupted action

Poll `chromatic_device {"command":"operation_status","operationId":"<returned ID>"}` until
the original attempt settles. If a direct MCP discovery, setup, play, or flash
reply was lost, use its original caller-supplied `requestId` instead of
`operationId`. A preview's request ID is not interchangeable. Use its copied
operation ID. If the original preview dialog offers **Check status**, it
uses its saved request ID. Match the returned request ID and known generation
before adopting a result. `requestedOperationUnknown: true` leaves the original
outcome unconfirmed. These reads never retry an attempt or renew an expired
device token. Activation and its status are managed outside the plugin by the
official ModRetro Updater.
Progress, cancellation, timeout, or a vendor `retryable` flag is not
proof of process closure or permission to repeat the action. Do not delete an
unresolved reservation, infer closure from a PID, or bypass it with a new request.
Preserve error causes, process-close evidence, captured output, and any unverified
hardware outcome. The journal survives server restarts but cannot supervise a
child after host termination. See [interruption and completion](chromatic-device-testing.md#keep-interruption-and-completion-distinct).

## First-run recovery

Keep preview readiness and USB device readiness separate. A refused localhost
preview does not justify installing a driver. When device diagnostics actually
require Linux driver setup, explain the system-wide permission change,
use the existing `chromatic_setup` driver action within the user's authorization,
then rediscover devices. Installer exit success alone is not a connection check.
Continue with fresh device selection and the existing write confirmation. Never
replay an uncertain write. Missing activation goes to ModRetro Updater, never
to code collection.
