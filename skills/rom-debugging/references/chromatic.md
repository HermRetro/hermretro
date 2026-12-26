# ModRetro Chromatic ROM debugging

Work from the user's actual cartridge and project. Check the selection before editing.
If compiler or optional PyBoy availability is uncertain, use `chromatic_toolchain_doctor`.
For missing dependencies follow hermretro:setup. Preserve existing saves and evidence.

## Browser previews

Use `chromatic_web_preview` to open the [studio player](player.md) in Build It.
If unavailable, retain its state and continue with the [headless fallback](stepped-playtesting.md#when-browser-play-is-unavailable).
Close only temporary sessions you own. Preserve unresolved saves, recordings and commands.

## Build and choose the right evidence

- Build the selected project with `chromatic_rom_build` and inspect its returned cartridge
  with `chromatic_rom_inspect`. Preserve compiler stderr and exit status on failures. A
  classified official-CLI `DEP0190` is a known deprecation; a failed process,
  missing/invalid ROM, or mismatched artifact is not a successful build.
- For direct model playtesting, use the optional PyBoy `chromatic_emulator_*` tools. The
  model making the change should choose each bounded input, inspect the actual
  returned frames, and decide what to do next; the emulator stays paused between
  calls.
- A browser export, a native `chromatic_rom_build`, PyBoy and physical hardware each establish
  different facts. For physical Chromatic play or flashing use hermretro:deployment.

## Direct play and regression checks

Example: hold right, add A for two frames, then release every button:

```text
chromatic_emulator_run {"romPath":"<absolute ROM outputPath returned by the build>","restart":true,"initialFrames":120}
chromatic_emulator_observe {}
chromatic_emulator_step {"buttons":["right"],"frames":12,"sampleCount":4}
chromatic_emulator_step {"buttons":["right","a"],"frames":2,"sampleCount":2}
chromatic_emulator_step {"buttons":[],"frames":1,"sampleCount":1}
```

Every step supplies the **complete held-button set** and advances 1–3,600
frames. The set persists: repeated buttons stay held without a new press; `[]`
releases all buttons but still advances frames. `chromatic_emulator_observe {}` is inert:
it reads the genuine 160 × 144 framebuffer without advancing frames, delivering
input, or changing a recording. Use short steps near uncertain timings and
consecutive samples for flicker; a sampled frame proves nothing about gaps.

If images fail, check `execution` separately from `imageDelivery`. The input may
have advanced even if no image arrived or transport left execution unknown. Do
not repeat it to recover evidence; use inert observation or `chromatic_emulator_review`
of a retained interval. See [stepped playtesting](stepped-playtesting.md)
for execution status, contact sheets, cancellation, and cleanup.

Preserve the first failure and its inputs. After a source fix, build the new
cartridge and repeat the relevant button sets and frame counts from comparable
starting conditions; inspect behavior separately from animation/hash changes.
An unchanged ROM reuses its session; use `restart:true` for an intentional fresh
boot and `chromatic_emulator_close {}` before selecting another project. Enable
`recording:{}` on a fresh boot when the input history matters. For branching an
existing attempt, see [recordings and checkpoints](chromatic-recordings.md):
first send a neutral frame, and restore only into the identical ROM and runtime,
including the worker hash. A checkpoint from before a rebuild cannot be used for
the regression run.

## Diagnose and report

For named variables, the current scene, or authored collision/event references,
build with `captureDebugArtifacts:true`, start that exact ROM with
`debugMode:"source"`, and call `chromatic_emulator_debug` while paused. It requires
authenticated same-build artifacts and unchanged source; unsupported or
optimized-out data stays unavailable. For bounded OAM/VRAM/WRAM/HRAM inspection,
use `chromatic_emulator_inspect`. See [hardware and source diagnostics](emulation-and-regression.md#bounded-hardware-and-source-diagnostics)
or [cartridge headers, hardware limits, and common failures](hardware-and-cartridge.md).

Distinguish authored source, typechecks or generated imagery, static dialogue or
art previews, a compiled native cartridge, and actual observed runtime frames.
Neither sampled images nor host-side throughput prove audio, saves, physical
hardware behavior, or cartridge CPU-cycle performance. Report what ran, what
the frames showed, and what remains unverified.
