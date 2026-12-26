# ModRetro Chromatic ROM debugging

For a standalone `.gb` or `.gbc` attached to a new Build It chat, call
`chromatic_rom_inspect` with the exact `romPath` supplied in the message.
This attachment supports read-only inspection. Report what the header and
checksums establish. Leave the library and project selection unchanged.
If the attachment has expired, ask for a fresh attachment.

For project work, select the intended project
explicitly. Check `chromatic_session_status {}` and reselect this game's absolute
`.gbsproj` path with `chromatic_project_select` if needed. `chromatic_project_create` leaves it
unselected unless called with `select:true`. Never fall back to the bundled
starter. Follow [project selection](../../game-development/SKILL.md) within
the current chat's game. If compiler or optional
PyBoy availability is uncertain, use `chromatic_toolchain_doctor`. Report unavailable
checks. Never substitute a sample ROM or silently install a runtime.
Use authorized ROMs and output roots. Preserve existing user saves and evidence.

If MCP cannot start or dependencies are missing, use the [setup skill](../../setup/SKILL.md).
Select build and/or emulator components for the requested checks. ROM inspection
alone needs only the runtime.

## Browser previews

Use `chromatic_web_preview` to open the [studio player](player.md) in Build It.
Keep every preview URL and screenshot link private. If the studio player is
unavailable or blocked, retain the URL and report the concrete limitation.
Never launch or fall back to an external browser.

If the browser is unavailable, locked or unreachable, retain its state and
continue gameplay with the public PyBoy loop below on the intended exact ROM.
Browser access is not a prerequisite. Use the setup skill's `emulator` component
if needed. Keep browser UI/annotation and physical-device/capture checks
separate. See [headless fallback](stepped-playtesting.md#when-browser-play-is-unavailable)
for retained evidence and scoped failures.

Reuse the active preview URL or emulator/capture session for the same task. When temporary testing is complete, close only the session this task owns with `chromatic_web_preview_close`, `chromatic_emulator_close`, or the approved hardware controls. Preserve user play (including paused games), ongoing recordings, and unresolved saves or commands. Inspect status and retain recovery evidence before closing. Never scan processes, kill by name, claim an unfamiliar port, or clean up another task's session. An unknown action is not safe to replay.

### A preview URL refuses the connection

Preview URLs belong to the MCP process that opened them. A plugin update,
restart, or fresh chat can leave an old browser tab pointing at a closed server.
Inspect `chromatic_web_preview {"action":"status"}`
in the owning session before reusing a URL. A connection-refused page alone is
not evidence of browser policy, a missing emulator, or a device-driver problem.

If there is no live preview in the current session, select the user's original
project and call `chromatic_web_preview {"action":"recover"}` to reopen its verified export
without compiling. If no unchanged export exists, use `chromatic_web_preview {}`
to build and open it, then use the
newly returned preview in Desktop. Do not invent the port, reuse a historical URL, or rebuild
with `force:true` just to reopen a server. Preserve any unresolved recording or
save from the old owner. Opening a new preview does not recover unsaved state.
If a live listener is reported but the browser still fails, retain the exact
error and inspect the current owner. Do not reset security settings or loop on
reload. An explicit access refusal must not be bypassed through another caller.

## Build and choose the right evidence

- Build the selected project with `chromatic_rom_build` and inspect its returned cartridge
  with `chromatic_rom_inspect`. Preserve compiler stderr and exit status on failures. A
  classified official-CLI `DEP0190` is a known deprecation. A failed process,
  missing/invalid ROM, or mismatched artifact is not a successful build. A GBDK
  `sourcePath` probe proves only its C source compiled.
- For direct model playtesting, use the optional PyBoy `chromatic_emulator_*` tools. The
  model making the change should choose each bounded input, inspect the actual
  returned frames, and decide what to do next. The emulator stays paused between
  calls.
- For interactive human play or annotation, `chromatic_web_preview {}` opens or reuses the
  selected project's official Binjgb browser export. [Browser playback](emulation-and-regression.md#official-browser-play),
  [saved progress](chromatic-preview.md#saved-progress),
  [timed recordings](chromatic-preview.md#watch-browser-play-for-a-fixed-duration), and
  [frame annotation](chromatic-preview.md#annotate-a-game-preview) cover
  those modes. A browser export, a native `chromatic_rom_build`, PyBoy, and physical
  hardware each establish different facts. For physical Chromatic play or
  flashing, use [Chromatic deployment](../../deployment/SKILL.md).

## Direct play and regression checks

Hold right, add A for two frames, then release every button.

```text
chromatic_emulator_run {"romPath":"<absolute ROM outputPath returned by the build>","restart":true,"initialFrames":120}
chromatic_emulator_observe {}
chromatic_emulator_step {"buttons":["right"],"frames":12,"sampleCount":4}
chromatic_emulator_step {"buttons":["right","a"],"frames":2,"sampleCount":2}
chromatic_emulator_step {"buttons":[],"frames":1,"sampleCount":1}
```

Every step supplies the **complete held-button set** and advances 1–3,600
frames. The set persists. Repeated buttons stay held without a new press. `[]`
releases all buttons but still advances frames. `chromatic_emulator_observe {}` is inert.
It reads the genuine 160 × 144 framebuffer without advancing frames, delivering
input, or changing a recording. Use short steps near uncertain timings and
consecutive samples for flicker. A sampled frame proves nothing about gaps.

If images fail, check `execution` separately from `imageDelivery`. The input may
have advanced even if no image arrived or transport left execution unknown. Do
not repeat it to recover evidence. Use inert observation or `chromatic_emulator_review`
of a retained interval. See [stepped playtesting](stepped-playtesting.md)
for execution status, contact sheets, cancellation, and cleanup.

Preserve the first failure and its inputs. After a source fix, build the new
cartridge and repeat the relevant button sets and frame counts from comparable
starting conditions. Inspect behavior separately from animation/hash changes.
An unchanged ROM reuses its session. Use `restart:true` for an intentional fresh
boot and `chromatic_emulator_close {}` before selecting another project. Enable
`recording:{}` on a fresh boot when the input history matters. For branching an
existing attempt, see [recordings and checkpoints](chromatic-recordings.md).
First send a neutral frame, and restore only into the identical ROM and runtime,
including the worker hash. A checkpoint from before a rebuild cannot be used for
the regression run.

## Diagnose and report

For named variables, the current scene, or authored collision/event references,
build with `captureDebugArtifacts:true`, start that exact ROM with
`debugMode:"source"`, and call `chromatic_emulator_debug` while paused. It requires
authenticated same-build artifacts and unchanged source. Unsupported or
optimized-out data stays unavailable. For bounded OAM/VRAM/WRAM/HRAM inspection,
use `chromatic_emulator_inspect`. See [hardware and source diagnostics](emulation-and-regression.md#bounded-hardware-and-source-diagnostics)
or [cartridge headers, hardware limits, and common failures](hardware-and-cartridge.md).

Distinguish authored source, typechecks or generated imagery, static dialogue or
art previews, a compiled native cartridge, and actual observed runtime frames.
Neither sampled images nor host-side throughput prove audio, saves, physical
hardware behavior, or cartridge CPU-cycle performance. Report what ran, what
the frames showed, and what remains unverified.
