# Capture the physical device

Chromatic exposes a USB video feed. `chromatic_device_capture` uses the optional
HermRetro Recorder on Apple Silicon macOS 13 or newer and an authenticated local
page. Open the capture URL only in Hermes Desktop. If the player is unavailable,
retain the URL and report the limitation. Never switch to an external browser.

Use the main conversation. Select the game that owns the captures first.
A compiled game is unnecessary for this feed. Check [hardware permissions](chromatic.md)
before acting. `connect` and `start_recording` each require a specific request.
Honor each Hermes approval prompt. On denial, stop that action. Never bypass it
through another caller or the separate manual controls in Desktop.

The page reuses the emulator preview's device colors, compact toolbar, tooltips,
and side capture controls. Settings has Connection and Recording tabs. Live
mode offers screenshots and recording. Only the person holding the device
can pause, reset or control physical game input. The native helper obtains
camera and optional audio permissions. The page displays the frames.

1. Call `chromatic_device_capture {"action":"open"}`. Use `open_settings` with
   `tab: "connection"`. The user turns on **Enable device capture** and grants
   normal camera access. Optional USB audio requests microphone access separately.
   Tools cannot silently enable capture. Turning it off revokes admission
   immediately, including during a pending permission request.
2. `list_devices` returns exact Chromatic choices and counts of unlabeled,
   unsupported, and omitted inputs. macOS listing is passive.
   `permission_status` reports platform-specific access state without prompting.
   Neither operation proves capture will succeed. A denial can depend on OS
   permission or launch context. Do not assume the user refused access.
3. `connect` requires that inventory's UUID and exact selected IDs and labels,
   within 60 seconds. Optional macOS audio must match the same player's USB input.
   Never substitute a laptop camera or ambient microphone.
   ```json
   {"action":"connect","inventoryId":"<returned UUID>","selection":{"videoId":"<returned deviceId>","videoLabel":"Chromatic - Player 01"}}
   ```
4. `start_recording` returns promptly with an ID and deadline. The default is
   180000 ms. `durationMs` accepts 1000–600000 ms. Poll `status` with that
   `captureId`.
   The native deadline and `stop_recording` finalize video while preserving the
   live connection. `disconnect` explicitly releases the device. Hiding the browser
   does not stop recording. Video exports use nearest-neighbor 8× scaling and are
   capped at 128 MiB. They retain native source timestamps without retiming.
5. `live_frame` returns the latest native JPEG and a transient ID. `read_capture`
   retains the last two requested frames. `screenshot` saves a full PNG. Both work
   during recording. `read_capture` returns the selected completed recording, or
   the latest completed recording when no ID is supplied. Videos are download-only.
   The preview updates at up to 10 Hz independently of native video recording.
6. Status preserves original native errors and distinguishes complete, partial,
   failed and uncertain results. Alerts are deduplicated. Partial native files
   retain their paths. A crash never leaves an unfinished recording looking live.
   Closing a listener alone does not prove the device was released. Unconfirmed
   cleanup retains session ownership and blocks a conflicting replacement.

Reuse the active session for the same task. When temporary testing is complete,
close only the session this task owns with `chromatic_device_capture {"action":"close"}`.
Preserve user play, ongoing recordings, and unresolved commands. Inspect status
and retain recovery evidence before closing. Never scan processes, kill by name,
claim an unfamiliar port, or clean up another task's session. An unknown action
is unsafe to replay.
A confirmed close permits reuse of the prior port with a new private capability URL.

Native files use generated private directories and verified metadata/hashes.
Completed captures are published inside the selected project's `captures/`
directory. Keep token URLs private. Each native helper allows two recordings,
32 PNGs and two retained previews. The server enforces a separate 256 MiB session
publication quota. macOS uses system codecs.
Actual long-duration hardware capture and supported audio need separate
observed validation. Check the final recording duration, disconnect status,
frame drops and audio before making a performance claim.

Emulator buttons, stepping, memory and profiling do not forward to hardware.
Physical capture does not flash, reset or identify the cartridge. Native device
labels and sample counts do not authenticate its ROM or prove game-render FPS.
`chromatic_play` sends host-emulated video to the device. The studio player and
`chromatic_emulator_*` tools observe emulators. Keep those sources distinct from physical capture.
