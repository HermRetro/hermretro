# The physical Chromatic

These tools reach a real ModRetro Chromatic over USB: find it, set up access, watch its video feed, stream a live demo
to it, or write a game to its cartridge. Creating, building and emulator-testing a game never need them. Follow the
[deployment skill](../../../deployment/SKILL.md) for every hardware action: it holds the consent, eligibility and
recovery rules, which this page does not repeat.

In hermretro:

- `chromatic_device`, `chromatic_setup`, `chromatic_play` and `chromatic_flash` are off
  until the user turns on **Chromatic hardware tools** in Settings > Plugins > hermretro. Until then each fails with
  `HARDWARE_DISABLED`: tell the user exactly that; do not retry or look for another route. Turning it on is not
  consent for any particular action.
- With hardware on, Hermes prompts for `chromatic_flash`, `chromatic_play` and `chromatic_setup` unless Approvals are off. Always require the user's specific request. You cannot approve for the user; a
  denied or unanswered prompt leaves the tool unrun. The Games page's Install on Chromatic is the user's own button,
  with hermretro's own confirm dialog: no tool reaches it.
- They run only in the main conversation (`PARENT_ONLY`), one hardware or setup operation at a time on this computer
  (`OPERATION_IN_PROGRESS`, or the engine's `CHROMATIC_BUSY`): read the original operation's status, never start a
  replacement.
- `chromatic_setup`, `chromatic_play` and `chromatic_flash` take `confirm: true` only when the user explicitly asked
  for that specific action (`CHROMATIC_CONFIRMATION_REQUIRED` without it), and a `requestId` of your own, unique for
  each attempt (`CHROMATIC_REQUEST_REUSED` when it already belongs to different arguments).

## `chromatic_studio_device_cli`

Checks or installs ModRetro's official Chromatic CLI, which the device tools drive and hermretro does not ship. It
never touches USB, drivers or a device.

- **Use it:** first, when the user wants hardware. In the status result, `device_cli.state` `installed` or `bundled`
  needs nothing more; `unsupported` means ModRetro publishes no CLI for this computer; for `missing`, tell the user it
  is ModRetro's proprietary software, give them the `terms` link, and install once they agree. Require agreement even with Approvals off.
  Respect any additional download prompt. The hardware tools pick the CLI up in a new chat.
- **Refusals:** `TERMS_NOT_ACCEPTED`: the user has not agreed, or `acceptVendorTerms` was left out. `UNSUPPORTED_HOST`:
  no CLI for this computer. `DOWNLOAD_FAILED`, `CHECKSUM_MISMATCH`: nothing was installed; tell the user what it
  said. `BUSY`: another hermretro setup is running; wait. `IN_USE`: chats are running games from the engine copy; the
  user closes them first. A denied or blocked install is final: never fetch or unpack the CLI another way.
- **Example:** `chromatic_studio_device_cli {"action": "install", "acceptVendorTerms": true}`
- **More:** [setup in hermretro](../../../setup/SKILL.md#in-hermretro).

## `chromatic_device`

Reads the platform's driver requirements, lists the connected Chromatics, or reads an operation's original result.

- **Use it:** `list_devices` before any detect, play or flash, then choose the intended `deviceToken` (there is no
  default player; report `diagnostics`, `conflicts` and `unmatched`). A token lasts five minutes and one accepted
  detect, play or flash consumes it: discover again before the next. Poll `operation_status` after every setup, play
  or flash until the original attempt settles. `status` gives this session's `sessionId`.
- **Refusals:** `CHROMATIC_OPERATION_UNKNOWN`: no retained operation matches that ID; do not infer completion or retry.
- **Example:** `chromatic_device {"command": "list_devices", "requestId": "discover-2026-11-28-1"}`
- **More:** [choose the device and ROM](../../../deployment/references/operations.md#choose-the-device-and-rom),
  [recover an interrupted action](../../../deployment/references/operations.md#recover-an-interrupted-action).

## `chromatic_setup`

Installs device drivers or detects the cartridge in a selected Chromatic, when the user asks for that action.

- **Use it:** only when the user asked for that specific setup. When device diagnostics call for drivers, explain
  what they recommend and wait for the user to ask for it. Poll `chromatic_device` `operation_status`; never repeat a
  detection automatically.
- **Refusals:** `CHROMATIC_SESSION_CHANGED`: read `chromatic_device` status again for the current `sessionId`.
  `CHROMATIC_SELECTION_EXPIRED`: discover again and choose the device.
- **Example:** `chromatic_setup {"command": "detect_cartridge", "deviceToken": "<token from list_devices>", "requestId": "detect-1", "confirm": true}`
- **More:** [driver setup](../../../deployment/references/chromatic-device-testing.md#driver-setup-depends-on-the-platform).

## `chromatic_play`

Streams host-emulated video and audio of a ROM to the selected Chromatic for a live demo. It does not write the
cartridge, and has no remote input, frame capture or stop command.

- **Use it:** when the user asks for a live demo on the device: `chromatic_rom_inspect`, `chromatic_device`
  `list_devices`, then this; poll `operation_status` until the original process closes. Use the local emulator for
  automated input.
- **Refusals:** `CHROMATIC_INVALID_ROM_BINDING`, `CHROMATIC_ROM_CHANGED`: the size or SHA-256 is not the ROM's as it
  is now; inspect it again. `CHROMATIC_SELECTION_EXPIRED`: discover again. `ROM_OUTSIDE_GAME`, `ROM_CHANGED`: a game
  installed without its source plays only its own checked ROM; for `ROM_CHANGED`, tell the user to update the game.
- **Example:** `chromatic_play {"deviceToken": "<token from list_devices>", "romPath": "build/game.gb", "expectedSizeBytes": 65536, "expectedSha256": "<sha256 from rom_inspect>", "durationSeconds": 120, "requestId": "demo-1", "confirm": true}`
- **More:** [stream a live demo](../../../deployment/references/chromatic-device-testing.md#stream-a-live-demo).

## `chromatic_flash`

Writes a ROM to the cartridge in the selected Chromatic. It erases the cartridge's existing game data, saves may be
lost, and no backup is made.

- **Use it:** only for homebrew or the user's own game, never a third-party commercial one, and only after the
  first-flash consent the deployment skill describes; pass `confirm` only once the user has explicitly accepted the
  data loss for this device. Tell the user the ROM path, size, SHA-256 and device, then poll
  `operation_status`. A timeout, cancellation or closed process never permits another write; a vendor success does
  not show the game boots or plays.
- **Refusals:** as `chromatic_play`; for a game installed without its source, `expectedSha256` must be its checked
  ROM's. A failed write whose recovery is `CHROMATIC_DEVELOPER_MODE_REQUIRED` means the device needs activation in
  ModRetro Updater outside hermretro: never ask for or accept activation codes.
- **Example:** `chromatic_flash {"deviceToken": "<token from list_devices>", "romPath": "build/game.gb", "expectedSizeBytes": 65536, "expectedSha256": "<sha256 from rom_inspect>", "requestId": "flash-1", "confirm": true}`
- **More:** [ROM eligibility and first-flash consent](../../../deployment/references/operations.md#check-the-rom-and-get-first-flash-consent),
  [use the reported recovery guidance](../../../deployment/references/operations.md#use-the-reported-recovery-guidance),
  [flash the exact inspected ROM](../../../deployment/references/chromatic-device-testing.md#flash-the-exact-inspected-rom).
