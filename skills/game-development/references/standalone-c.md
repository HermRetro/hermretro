# Standalone C with GBDK

Keep an existing game's format. For a standalone Game Boy C file in a new Build It
chat, use the private workspace supplied in that chat. Write `main.c` with
`write_file` at its absolute path inside the workspace. Compile it directly
with GBDK.

```text
chromatic_rom_build {"sourcePath":"main.c"}
chromatic_rom_inspect {"romPath":"<returned absolute outputPath>"}
```

The default is `dmg` for the original Game Boy. Set `colorMode` to `gbc` for
enhanced color with a monochrome fallback or `gbc-only` for Game Boy Color
only. The first build binds this source to the new game. The workspace
is now the game's `src/` folder. Keep editing the same `src/main.c` and
rebuild the selected game with `chromatic_rom_build {}`, including after reopening.

## Multi-file project

For a new multi-file game, create one editable C project with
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

## Recover a keyed sprite for C

In a selected game, copy the exact blank chart with
`chromatic_graphics_grid {"action":"template","outputPath":"art/blank.png"}`.
For a generated edit, use `action:"stage"` with this chat's local image result
as `sourcePath` and a fresh `art/chart.png` as `outputPath`. For an unscaled
1024 × 1024 chart using the original swatches, run
`chromatic_graphics_grid {"sourcePath":"art/chart.png","outputPath":"art/sprite.png","cells":32,"grid":"32,32,30,30","guide":"black","palette":"transparent=#ff00ff,ink=#22303a,green=#86c06c,cream=#e0f8cf"}`.
Check the overlay, all 1,024 acquired cells, `strict.status` and flagged
coordinates. Review the candidate at native size before mapping each 8 × 8
tile to two bitplanes for GBDK. Use index zero for transparency.

## Compile one file separately

In an existing project, use a separate source file for an independent
experiment. For example, write `scratch/probe.c` in the current project, then use
`chromatic_rom_build {"sourcePath":"scratch/probe.c","colorMode":"gbc-only","outputPath":"build/probe.gbc"}`.
Choose `dmg`, `gbc` or `gbc-only` for the target hardware. Omit `projectPath` and
debug capture. Inspect or run the returned ROM directly. This leaves the game's
cartridge and library entry alone. Build the selected project for delivery.
