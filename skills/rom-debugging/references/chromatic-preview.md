# Open the official playable browser preview

Use `chromatic_web_preview` to open the [studio player](player.md) in Build It. Keep
preview URLs and screenshot links private. If the player is unavailable or
blocked, retain the URL and report the concrete limitation. Never launch or
fall back to an external browser.

Browser availability is not a prerequisite for gameplay testing. If the browser
is missing, locked or unreachable, retain its state and continue with public
PyBoy `chromatic_emulator_run`, `chromatic_emulator_step` and `chromatic_emulator_observe` on the intended exact
ROM. Follow [headless fallback](stepped-playtesting.md#when-browser-play-is-unavailable)
for setup and retained evidence. Browser UI/annotation and physical capture
still require their own checks.

For new or iterated projects, use `chromatic_web_preview` to show a successful playable
build early. Keep the selected game’s preview visible and open while
working so the user can follow. After meaningful successful builds, update that
preview at a safe point. Do not interrupt human play, saves or recordings.
Resolve unknown outcomes before updating. Do not arbitrarily reload or autoplay.

For human-controlled browser play, use the selected project's official GB Studio
export through the plugin.

```text
chromatic_web_preview {}
```

`chromatic_web_preview {}` defaults to `action:"open"`. It runs the official `make:web`
compiler when needed and serves its genuine Binjgb/WebAssembly player and
cartridge. The compact handheld view keeps the original core and canvas. Use
the arrow keys to move, **Z/X** for A/B, **Enter** for Start, and the project's
configured Select key, or use the on-screen controls. Pause/resume and sound
stay in the toolbar.

A verified export opens in the selected game's Build It conversation even with
tool progress off. If the live notification is unavailable, the studio checks
again when the turn ends. An exact match can
attach to the running game without resetting it. An older game already in play
stays open. Wait for a safe point to close and reopen it. Use
`chromatic_present_game` with `unfinished` for a requested level review.

The returned `url` is a reusable, capability-authenticated
`http://127.0.0.1:<port>/<secret>/` address. Treat that full URL as private.
The listener rejects invalid capabilities, foreign Host/Origin values, and
path escapes. Player-state requests use private same-origin routes.

An unchanged authored project reuses its authenticated export without rewriting
the HTML, runtime, WebAssembly, or ROM, including across MCP sessions when the
trusted toolchain cache is available. Within one live session, repeated calls
reuse the same server and URL. Authored project or project-local plugin changes
rebuild the real export while retaining the existing live preview URL. Load a
successful new build in the same player only at the safe point described
above. A completed build does not mean the browser has loaded it. Ordinary
warm calls use indexed revisions. Request `force: true` only when authoritative
whole-project verification and an intentional rebuild are necessary.

```text
chromatic_web_build {"outputPath":"build/browser-preview"}
chromatic_web_preview {"outputPath":"build/browser-preview"}
chromatic_web_preview {"action":"status"}
```

When an existing export must not be rebuilt, pass `cacheOnly:true` with
`force:false`. A missing, stale, or unverifiable export then fails before
compiler staging. Ordinary preview calls retain their existing rebuild behavior.

The default export is `build/web`. For a custom export use the same
`outputPath` when recovering. Start with `status` in the owning session.
If there is no live listener, reselect this game's original project and use
`recover` to reopen its verified export without compiling.

```text
chromatic_web_preview {"action":"recover","outputPath":"build/browser-preview"}
```

If there is no unchanged export, use the normal `open` action when a build is
wanted. See [connection recovery](chromatic.md#a-preview-url-refuses-the-connection).
Use `force:true` only for an intentional rebuild. Never invent a port or
reuse a historical URL.

Use **Screenshot** for the current game canvas or **More → Record a video**
to start a recording. Keep the preview visible while recording. Muted or paused
game audio stays silent. Desktop saves the user's captures in the selected
project's `captures/` directory. [Timed recordings](#watch-browser-play-for-a-fixed-duration)
use `captures/<build-identity>/` outside authored source and the web export.
Preserve the original file and any recovery evidence if saving is uncertain.

`chromatic_web_build` exports without starting a server. Optional output directories stay
inside the selected project's generated `build/` directory. Source resources
are not rewritten. `chromatic_web_preview_close` stops the listener and invalidates its
URL without deleting the reusable official export. Binjgb runs the interactive
browser preview. Optional PyBoy remains a separate headless backend for exact
agent-controlled frames, inputs, and screenshots. Do not claim one backend's
observations as the other backend's evidence.

## Saved progress

Automatic saving captures changed play about every five seconds without pausing
the game. The newest eight states for each build persist in the selected
project's `save-states/<identity>/` directory, outside the web export.
A newly opened matching preview restores the latest state paused, ready to
annotate. Attaching to active play keeps the current frame. Automatic recovery
never overwrites differing battery RAM. Choose an earlier capture time from
**More → Saved states** to reopen that moment. **Restart the game** starts
again and skips recovery once. It does not delete saved history. If recovery
fails, preserve the original history.

States require the exact ROM, cartridge type, WebAssembly runtime, and source
revision that created them. A new build uses a separate history. Older build histories remain
on disk. States are not migrated between builds.

Use the existing `chromatic_web_preview` tool for state operations.

| Action | Result |
| --- | --- |
| `open` (default) | Build or reuse the official preview. |
| `recover` | Reopen an existing verified export without compiling. |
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
when one view is unambiguous. Choose one from `status` when several are open.
Restore requires a `stateId` from `list_states`.

## Send a short input to the open player

Read `chromatic_web_preview {"action":"status"}`. Choose the intended visible, running,
idle player with `input.ready:true`. For `action:"input"`, copy these exact
fields into `binding`.

| Field | Source in status |
| --- | --- |
| `listenerId` | `preview.listenerId` |
| `viewId` | The selected entry's `id` in `players` |
| `romSha256`, `runtimeSha256`, `sourceRevision` | `identity` |
| `inputGeneration` | The selected player's `input.generation` |

Supply `buttons` as a unique set of `up`, `down`, `left`, `right`, `a`, `b`,
`start` and `select`. No opposing directions. Use `[]` for a neutral interval.
`durationMs` is a wall-clock hold of 50–2,000 ms, 250 by default. Human input
takes priority. Never implicitly resume or replay an uncertain input. Use
[stepped playtesting](stepped-playtesting.md) for exact frame counts.

## Read the preview evidence

`chromatic_web_build` and `chromatic_web_preview`'s `open` action return `exportIdentity.rom`
(relative path, SHA256 and bytes), the index identity and the complete validated
export inventory's digest/count/bytes.
These identify this web compilation's own output. Inspect a native ROM separately.
`sourceRevision` already includes project-plugin contents. `sourceIdentityScope`
states whether the other inputs came from the selected indexed revision or direct
descriptor/resource/asset hashes. The before/after fingerprint check is not a
continuous source lock, nor evidence that the browser has loaded the output.

`execution.args` is the actual staging invocation. The legacy top-level `args`
describes its published destination. Child PID and available spawn/exit/close,
stream bounds and stop reason are reported without claiming descendant observation.
Cache reuse reports `execution.status: "unrun"` and `exitCode: null`.
`resources` retains created stage/scratch/backup paths, identities, bounded
post-compiler size samples and independent cleanup outcomes, including failures.
Samples are not peak/APFS/RAM quotas. Trusted attestation-key allocation remains
explicitly unobserved, separate from scratch and artifact totals. A cleanup warning
retains affected directories. A failed rollback retains the previous export.

`chromatic_web_preview` with `action:"open"` preserves the build result and adds the
in-process listener identity, start time and reuse state. It is not another
child process. Failures expose
`currentPreview`, including unresolved close ownership. `chromatic_web_preview_close` reports
whether a listener existed and its close was observed. A repeated empty close is
not a new observed close. Build and listener metadata do not establish gameplay
or visible browser behavior. State acknowledgments report the capture, storage,
or restore operation. Verify reopening, audio and mute, fullscreen, and player
interaction in the actual browser before claiming those user-visible outcomes.

## Annotate a game preview

In Build It, **Annotate** freezes a frame on the existing player. Click a
sprite or tile to mark it and add a note. Sprite grouping is an inference from OAM
positions and palettes. It does not establish character names or source asset IDs.
Raster effects and unusual priority modes can make hardware bounds approximate.
The original framebuffer is the visual reference.

The color controls preview the selected object's captured pixels. Reset
uses the original capture. Color previews do not change ROM bytes, live
emulator memory, assets, dialogue or source palettes. **Ask Hermes** and marked
annotations can put a `Screenshot: <path>` into the game's chat. Open that file.

Use the delivered annotation's build, frame and hardware context to locate
the requested change in the selected project. Check the exact ROM hash and
source revision when supplied. Inspect the actual source before choosing
an asset or actor. Tile/OAM locations are not source mappings. After editing,
rebuild with `chromatic_web_preview` and load the successful result at a safe point, preserving current play, saves and recordings.
An older annotation continues to describe its captured build.
Do not apply its locations blindly to a new ROM.

For an authored overview, `chromatic_graphics_preview_scene` also accepts ordered `sceneIds`
(1–16 distinct scenes), `columns` (1–8) and integer `magnification` (1–4), instead
of `sceneId`. It writes a new labeled STATIC / NOT GAMEPLAY sheet. The original
single-scene behavior remains unchanged.

## Watch browser play for a fixed duration

Use the existing `chromatic_web_preview` tool for the browser emulator. Keep the preview
in the studio player and preserve a person's active play.

1. Read `chromatic_web_preview` with `action:"status"`. Select a visible, running, idle player.
   Copy the listener ID, view ID, ROM/runtime hashes and source revision from
   the [input table](#send-a-short-input-to-the-open-player) into `recordingBinding`.
   Use `recordingGeneration` from the player's `recording.generation` in place
   of `inputGeneration`.
2. Call `action:"start_recording"` with that binding and optional
   `recordingDurationMs` (1,000–600,000 ms, default 180,000). The immediate
   receipt is a queued job. It does not establish that recording began.
   Save `recording.id` as `recordingId`.
3. Poll `action:"recording_status"` with the original ID. `stop_recording`
   requests an early stop. The visible capture controls operate the same
   recorder, so a person's Stop takes priority.
4. Wait for `recording.phase:"finished"`. The recorder stopped, tracks were
   released, the file was committed and the browser acknowledged that exact
   saved result. Check `recording.outcome` for a partial capture. Use
   `read_capture` to verify the original saved file and inspect the returned
   receipt. Check the saved path, SHA-256 and byte count. `read_capture`
   does not decode media. Check actual duration and sound separately.

```text
chromatic_web_preview {"action":"recording_status","recordingId":"<original recording.id>"}
chromatic_web_preview {"action":"read_capture","recordingId":"<original recording.id>"}
```

Keep the view visible. Lost connection, hidden views, size limits, or interrupted finalization can yield partial or UNKNOWN results. Never retry an uncertain start or upload. Read its original status. A project-wide unresolved journal blocks conflicting jobs across restarts. Preserve the original browser download and journal for diagnosis. This tool has no reset or reconciliation shortcut.

Closing a preview uses a fresh acknowledgment from every recording-capable view, blocks new capture starts locally, and waits up to a fixed 30 seconds for finalization. A human capture that started first refuses ordinary close. An UNKNOWN close retains the listener for inspection. Process shutdown is bounded and may preserve an unresolved recording rather than claim a completed save.

Close only your own temporary preview with `chromatic_web_preview_close {}`. Preserve
user play, ongoing recordings, unresolved saves or commands and their evidence.

## Open a ready view

Select or create the requested project, prepare missing build dependencies,
and wait for a successful preview result before claiming the player is ready.
Keep the current working view if a replacement cannot open. Real access
failures and unresolved operations remain explicit and must not be silently retried.
