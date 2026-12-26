# Play a standalone GBDK game

Work from the user's actual cartridge and project. Check `chromatic_session_status {}`
and select this game's absolute `gbdk.json` path with `chromatic_project_select` if
needed. Follow [project selection](../../game-development/SKILL.md).
If compiler or optional PyBoy availability is uncertain, use
`chromatic_toolchain_doctor`. Report unavailable checks. Never substitute a sample
ROM or silently install a runtime. Preserve existing user saves and evidence.

If MCP cannot start or dependencies are missing, use the [setup skill](../../setup/SKILL.md).
Select build and/or emulator components for the requested checks. ROM inspection
alone needs only the runtime.

## Build and choose the right evidence

- Build the selected project with `chromatic_rom_build {}` and inspect its returned
  cartridge with `chromatic_rom_inspect`. Check the header, size and checksums
  against the [hardware limits](hardware-and-cartridge.md). Preserve compiler
  stderr and exit status on failures. A GBDK `sourcePath` probe proves only
  its C source compiled. Use the selected project's build for delivery.
- For direct model playtesting, use the optional PyBoy `chromatic_emulator_*` tools. The
  model making the change should choose each bounded input, inspect the actual
  returned frames, and decide what to do next. The emulator stays paused between
  calls.
- For interactive human play, show the selected game's cartridge with
  `chromatic_present_game`. For a requested level review give an `unfinished`
  reason. Preserve user play, saves, and recordings. If the player is unavailable,
  retain its state, report the concrete limitation and continue gameplay
  checks with PyBoy on the intended exact ROM. Never launch an external browser.
- For physical Chromatic play or flashing, use
  [Chromatic deployment](../../deployment/SKILL.md).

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
of a retained interval.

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

Use `chromatic_emulator_inspect` for bounded OAM/VRAM/WRAM/HRAM inspection.
Inspect the C source before attributing observed behavior to a particular
routine. Close only temporary sessions you own.

Distinguish authored source, typechecks or generated imagery, static dialogue or
art previews, a compiled native cartridge, and actual observed runtime frames.
Neither sampled images nor host-side throughput prove audio, saves, physical
hardware behavior, or cartridge CPU-cycle performance. Report what ran, what
the frames showed, and what remains unverified.
