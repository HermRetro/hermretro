# Build, play, fix, and retest

## When browser play is unavailable

If the player is unavailable, retain the URL and state. Continue with PyBoy on the exact ROM.
Use hermretro:setup for missing dependencies. A headless check leaves browser UI, annotation
and physical hardware unverified.

## Play the selected project

Select the actual project and check `chromatic_toolchain_doctor` when compiler or optional
PyBoy availability is uncertain. To select an existing project in an
unconfigured session, use its absolute path. A new project created with
`chromatic_project_create` still needs selection unless `select: true` was explicit.
See hermretro:game-development for project selection.

Describe the behavior you want to check, then build and play. These inputs are
illustrative; choose a route that exercises your own game.

```text
chromatic_project_select {"projectPath":"/absolute/path/to/MyGame/project.gbsproj"}
chromatic_rom_build {}
chromatic_rom_inspect {"romPath":"<returned ROM outputPath>"}
chromatic_emulator_run {"romPath":"<returned ROM outputPath>","restart":true,"initialFrames":120,"recording":{}}
chromatic_emulator_observe {}
chromatic_emulator_step {"buttons":["right"],"frames":12}
chromatic_emulator_step {"buttons":["right","a"],"frames":8,"sampleCount":4}
chromatic_emulator_step {"buttons":[],"frames":1}
```

Use the absolute paths returned by tools. Build output paths are relative to the
selected project; ROM and recording paths are relative to the authorized
workspace, which may be its parent.

`chromatic_emulator_run` initializes a fresh boot or reuses the same unchanged ROM,
preserving its current frame and held buttons. `initialFrames` applies only to
a fresh boot. Use `restart:true` for an intentional reboot; changed ROM bytes
or hardware mode start fresh automatically. Every boot is isolated from
adjacent cartridge battery-save and RTC files, with or without recording.
Recording is opt-in: omit `recording` when a retained attempt is unnecessary.

For monochrome compatibility checks, pass `cgb:false`, including for cartridges
that also support Game Boy Color. Omit `cgb` to follow the cartridge's default,
or pass `cgb:true` to request color hardware.

## Make each input explicit

`chromatic_emulator_step` accepts these fields:

| Field | Meaning |
| --- | --- |
| `buttons` | Required complete held set: any of `a`, `b`, `up`, `down`, `left`, `right`, `start`, `select`. Use `[]` for no buttons. |
| `frames` | Required positive frame count, 1–3,600. |
| `sampleCount` | Optional, 1–8; default 4. Returns up to this many real samples evenly across positive frame offsets, including the endpoint. |
| `includeImages` | Optional, default `true`. `false` omits inline images without changing input, frame advancement, or sampling. |
| `imageLayout` | Optional, `individual` (default) or `contact-sheet`. The sheet labels the same requested samples in memory; it adds no frames, captures, or file writes. |

The held set persists after the step. Sending the same set again does not
release and re-press those buttons. To release a button, leave it out of the
next step's set. A two-frame A press followed by one neutral frame is:

```text
chromatic_emulator_step {"buttons":["a"],"frames":2,"sampleCount":2}
chromatic_emulator_step {"buttons":[],"frames":1,"sampleCount":1}
```

The neutral step advances one frame; it is not a pause command. To stop and
discuss the result, simply stop sending steps. Use `buttons:["right"]` after a
right-and-A step when right should remain held and only A should be released.

Read the returned images and exact frame metadata before choosing the next
input. Use shorter steps near a landing, transition, or uncertain interaction.
For suspected flicker, request consecutive frames, for example `frames:8`
with `sampleCount:8`. Samples do not prove what happened in the gaps.

`chromatic_emulator_observe {}` returns the current genuine 160 × 144 PNG without
advancing a frame, delivering input, or changing the recording journal.
`chromatic_emulator_observe {"includeImages":false}` returns metadata without the inline
image. Optional `imageLayout:"contact-sheet"` labels the same current image in
memory; the individual PNG remains the default. Observation accepts no actions
or output path and writes no files.

Read `execution` separately from `imageDelivery`. An image-delivery error can
follow completed or partially completed input. Do not repeat a step just to
recover its images; use zero-tick observation or review its retained recording
span. A transport failure with unknown execution is not evidence of zero
advanced frames. Inspect surviving state before deciding whether to continue
or deliberately start a new attempt.
If cancellation cleanup also fails, `cleanup` reports that separately without
discarding the execution result. Resolve cleanup before starting more work in
that session.

## Diagnose, edit, and retest

Use `chromatic_emulator_inspect` for bounded OAM or allowlisted hardware-memory views.
For named variables or the current scene, build with
`captureDebugArtifacts:true`, start that exact ROM with `debugMode:"source"`,
then call `chromatic_emulator_debug`. Source diagnostics require the matching successful
build and unchanged authored source; addresses are not guessed.

Preserve the original attempt when it helps explain a failure. Record what the
frames showed and the exact button sets and frame counts. Apply the smallest
relevant native source edit, then build a new cartridge and repeat those steps:

```text
chromatic_emulator_close {}
chromatic_rom_build {}
chromatic_rom_inspect {"romPath":"<new ROM outputPath>"}
chromatic_emulator_run {"romPath":"<new ROM outputPath>","restart":true,"initialFrames":120,"recording":{}}
chromatic_emulator_step {"buttons":["right"],"frames":12}
chromatic_emulator_step {"buttons":["right","a"],"frames":8,"sampleCount":4}
chromatic_emulator_step {"buttons":[],"frames":1}
chromatic_emulator_close {}
```

Keep the starting condition and relevant input sequence comparable. Inspect the
functional result yourself: a changed animation hash is not automatically a
regression, and a completed tool call is not a gameplay pass. A rebuild cannot
reuse an opaque checkpoint from different ROM bytes or a different worker.

## Stop and retain only what you need

Reuse the active preview URL or emulator session for the same task. When temporary testing is complete, close only the session this task owns with `chromatic_web_preview_close`, `chromatic_emulator_close` or the approved hardware controls. Preserve user play (including paused games), ongoing recordings, and unresolved saves or commands; inspect status and retain recovery evidence before closing. Never scan processes, kill by name, claim an unfamiliar port, or clean up another task's session. An unknown action is not safe to replay.

`chromatic_emulator_status {}` reports the current session. `chromatic_emulator_close {}` stops
or cancels emulator work and waits for cleanup without deleting recordings.
Close before selecting another project. There is no paced/continuous play mode.
Recording `maxWallTimeMs` bounds cumulative emulator execution time, excluding
idle time between calls; frame and byte limits still apply.

See [recordings and checkpoints](chromatic-recordings.md) for retained-input
export, interval review, optional GIF clips, limits, and archive compatibility.
