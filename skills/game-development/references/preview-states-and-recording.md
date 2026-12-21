# Preview states, captures and recording

These work on the browser player that [`chromatic_web_preview`](browser-preview.md) opens.

## Screenshots and video

Use the camera icon beside the handheld for a **Screenshot** of the current
game canvas. The record icon starts **Record video** with game audio; the Stop
control shows elapsed time while recording and finishing. Keep the preview
visible while recording. Muted or paused game audio stays silent. These controls
do not send game inputs or change emulation timing, and need no microphone or
display-capture permission.

The existing local preview server saves captures in the selected project's
`captures/<build-identity>/` folder, outside the authored source and web export.
The Saved toast offers Open, Download, and Copy path without changing the player
layout. Reopen the latest capture saved in this page session from
**⋯ More actions → Last capture**. Files remain after the page closes; their
browser links work while this preview is open. Nothing is sent to an external
service. If a save
fails or its result is uncertain, the original browser copy stays available for
download and is never retried automatically. Download it before leaving or
choosing **Discard unsaved**.

Video timing JSON keeps monotonic event times, media chunk timecodes, and bounded
document-visibility observations separate from emulated frames. Visibility
observations can help compare a timing gap with tab activity; they do not prove
its cause. Browser codec support varies; interrupted recordings are
labeled partial and may not play completely. Each recording retains at most
128 MiB of media; reaching that limit stops capture and preserves available
bytes as partial evidence. Screenshots are limited to 8 MiB and 4,194,304 pixels,
with neither dimension above 4096. Metadata is limited to 2 MiB per capture.

## Saved progress

Automatic saving captures changed play about every five seconds without pausing
the game. The newest eight states for each build persist in the selected
project's `save-states/<identity>/` directory, outside the web export.
Reopening the preview restores the latest state paused, ready to annotate.
Choose an earlier capture time from **⋯ More actions → Saved states** to reopen
that moment. **Restart game** starts again and skips recovery once; it does not delete
saved history. If recovery fails, automatic saving pauses to preserve that history.

States require the exact ROM, WebAssembly runtime, and source revision that
created them. A new build uses a separate history. Older build histories remain
on disk; states are not migrated between builds.

Hermes uses the existing `chromatic_web_preview` tool for state operations:

| Action | Result |
| --- | --- |
| `open` (default) | Build or reuse the official preview. |
| `status` | Inspect the open preview and connected browser views. |
| `capture_state` | Pause a connected view and save its current state. |
| `list_states` | List saved states for the current build. |
| `restore_state` | Reopen a listed state in a connected view, paused. |

```text
chromatic_web_preview {"action":"status"}
chromatic_web_preview {"action":"capture_state","viewId":"<returned viewId>"}
chromatic_web_preview {"action":"list_states"}
chromatic_web_preview {"action":"restore_state","viewId":"<returned viewId>","stateId":"<listed state ID>"}
```

Capture and restore use the already-open browser player. `viewId` is optional
when one view is unambiguous; choose one from `status` when several are open.
Restore requires a `stateId` from `list_states`. Build options `outputPath`,
`force`, and `timeoutMs` apply only to `open`.

## Watch browser play for a fixed duration

Use the existing `chromatic_web_preview` tool for the browser emulator. Recording needs a player view the user has open (not yet verified inside Hermes); preserve a person's active play.

1. Read `chromatic_web_preview` with `action: "status"`. Select a visible, running, idle player and copy its listener ID, view ID, ROM/runtime hashes, source revision, and recording generation into `recordingBinding`.
2. Call `action: "start_recording"` with that binding and optional `recordingDurationMs` (1,000–600,000; default 180,000). The immediate receipt is a queued job, not proof that recording began. Save its `recordingId`.
3. Poll `action: "recording_status"` with the original ID. `stop_recording` requests an early stop. The visible capture controls operate the same recorder, so a person's Stop takes priority.
4. Wait for `finished`: recorder stopped, tracks released, file committed, and the browser acknowledged that exact saved result. `read_capture` verifies the original file and returns its receipt; it does not decode media. Then close only your temporary preview.

Keep the view visible. Lost connection, hidden views, size limits, or interrupted finalization can yield partial or UNKNOWN results. Never retry an uncertain start or upload; read its original status. A project-wide unresolved journal blocks conflicting jobs across restarts. Preserve the original browser download and journal for diagnosis. This tool has no reset or reconciliation shortcut.

Closing a preview uses a fresh acknowledgment from every recording-capable view, blocks new capture starts locally, and waits up to a fixed 30 seconds for finalization. A human capture that started first refuses ordinary close. An UNKNOWN close retains the listener for inspection; process shutdown is bounded and may preserve an unresolved recording rather than claim a completed save.

## Flash from the browser preview

This is the engine's own preview page (a `chromatic_web_preview` URL). The hermretro
emulator does not install to a device: the Studio's **Install on Chromatic** is the user's own
button, with hermretro's own confirm dialog and no chat. In a chat, the agent uses
`chromatic_flash` as described in hermretro:deployment.

Only for a user already operating the engine preview, these are the user’s steps. Never open its URL or operate the panel for them. **Install on Chromatic** appears beneath the
player and keyboard controls. Device checks start when you open that panel,
so browser play does not need access to the device status files. A saved pending
request still recovers its original status without repeating the operation.

After you use the panel, visible previews check the connection about every five
seconds while it is closed. If no device is found, the button reads **Connect
your Chromatic to install**. These checks only list devices; they never install
drivers, detect a cartridge, or write a game.

Run the plugin on the computer connected to the Chromatic. A forwarded preview
does not give a remote server access to your local USB devices. Set up any
[required drivers](../../deployment/references/chromatic-device-testing.md#driver-setup-depends-on-the-platform) with Hermes first.

1. Connect your Chromatic with a compatible homebrew cartridge, then choose
   **Install on Chromatic**. Opening the panel refreshes its device list.
2. Choose the intended device; none is selected automatically.
3. Choose **Install**, review the warning that the current game will be erased,
   saved progress may be lost, and no backup is made, then choose **Confirm
   Install**. Cancel from either step sends no write. Every new installation
   requires confirmation; a remembered browser preference cannot authorize a
   different device.
4. Keep the device connected until the operation finishes. Closing the panel
   does not cancel the write; reopen it to recover the original status.

If discovery fails, **Check device connection** opens the diagnostic. Automatic
scans pause after a failure. Resolve the cause, then close and reopen the panel
to request another scan. Successful background scans retain only the latest
record; failed scans and explicit device actions remain recoverable by their
original operation IDs. Unresolved operations keep their reservation.

**Preview connection lost** means the local preview server could not be reached,
not that a USB device was detected. If **Chromatic installation unavailable**
reports inaccessible local status files, browser play remains available. Ask
Hermes to diagnose the required access to `~/.codex-gb-studio/chromatic`; do not
delete, move, or replace the journal to work around a pending operation.

This writes the cartridge, unlike the `chromatic_play` tool’s host-streamed demo. For a
lost or in-progress write result, use **Check status**, never another Install.
Status recovery controls apply to unresolved operations, failed status reads,
or discovery recovery. A finished installation failure shows its cause separately
from whether cartridge data changed; it does not offer **Refresh status**.
Use **Copy error** and paste its report into Hermes. The report retains the original
operation ID and bounded structured diagnostics for reading that same operation;
it does not copy raw vendor output. If clipboard access fails, the selectable
report expands for manual copying. Copying does not retry the write or
automatically send a chat message.

For a fully closed failed installation, **Dismiss** acknowledges the failure
and closes the panel. The original failure and its unverified cartridge effect
remain recorded. Reopen **Install on Chromatic** to choose a device and confirm
a new installation. Stale bindings, journal failures, unconfirmed closure and
retained ownership still block dismissal.

Through MCP, call `chromatic_web_preview` with `action:"install_status"`, then use
`action:"dismiss_install_failure"` with its exact `installationBinding`
(`generation`, `requestId`, `operationId`). Dismissal itself does not discover
devices or write a ROM. The browser can then reopen fresh device selection.
Vendor success still needs a separate manual boot/gameplay check. See
local preview testing for fixture and
hardware verification boundaries.

For a lost preview response use its copied operation ID, or call `chromatic_web_preview` action `install_status` with
`installationRequestId` set to the original preview UUID. A supplied ID never
falls back to the latest request; omission inspects the latest request and must
not substitute for original-attempt recovery.
