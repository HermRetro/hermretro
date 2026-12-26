# Play a standalone GBDK game

Build with `chromatic_rom_build {}`, then inspect the returned cartridge
with `chromatic_rom_inspect`. Check the header, size and checksums against
the [hardware limits](hardware-and-cartridge.md). Use the exact returned
`outputPath` as `romPath` in `chromatic_emulator_run`. After rebuilding,
boot the new ROM and repeat the inputs that exposed the problem.

Inspect the paused framebuffer with `chromatic_emulator_observe {}`.
Hold right with `chromatic_emulator_step {"buttons":["right"],"frames":12}`,
then release with `chromatic_emulator_step {"buttons":[],"frames":1}`.
Each step replaces the entire held set. Observe again if image delivery
fails and check the frame counter before sending another input.
Use `chromatic_emulator_inspect` for bounded memory, OAM or VRAM checks.

For repeated checks, [record the session](chromatic-recordings.md) and keep
checkpoints for that exact ROM. Close only temporary sessions you own.
Report what was built, what the observed frames demonstrate and what remains
untested on hardware.
