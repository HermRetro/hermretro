# Standalone C with GBDK

Keep an existing game's format. For a new game that needs direct control of
the hardware, create one editable C project with
`chromatic_project_create {"name":"Night Garden","template":"c","select":true}`.
The studio supplies the folder. Confirm it with `chromatic_session_status {}`
and inspect the sources with `chromatic_project_inspect {}`.

Edit `src/main.c` and the other source files in `src/`. Set the game's color
mode in `gbdk.json`. Keep original art and conversion scripts in the project.
Use hermretro:pixel-art for palette, tile and sprite limits. Check the compiler
with `chromatic_toolchain_doctor {"tasks":["cBuild"],"probes":["gbdk-version"]}`.

Build the game with `chromatic_rom_build {}`. Inspect the returned cartridge
with `chromatic_rom_inspect` and test its actual frames using hermretro:rom-debugging.
Show an early playable build with `chromatic_present_game` and an `unfinished` reason.
Keep the player's progress, recordings and saves intact.

## Compile one file separately

In either kind of project, use a standalone source file for an independent
experiment. For example, write `scratch/probe.c` in the current project, then use
`chromatic_rom_build {"sourcePath":"scratch/probe.c","colorMode":"gbc-only","outputPath":"build/probe.gbc"}`.
Choose `dmg`, `gbc` or `gbc-only` for the target hardware. Omit `projectPath` and
debug capture. Inspect or run the returned ROM directly. This leaves the game's
cartridge and library entry alone. Build the selected project for delivery.
