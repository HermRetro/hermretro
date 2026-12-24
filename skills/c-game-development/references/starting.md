# Making a game in C

Follow the selected engine and conversation mode. A bound chat already has its project.
For a new game use `chromatic_project_create {"name":"Lantern Moth","template":"c","select":true}`.
Use the returned root. Keep the source in this project even if a feature is difficult.

## Build a playable loop

1. Read `gbdk.json` and `src/main.c`. Write C and headers under `src/`, included data such as
   `INCBIN` files under `assets/` (e.g. `assets/maps/level.bin`) and local helpers in `scratch/`.
   Group art sources by purpose under `art/` (e.g. `art/title/`). Use lowercase names with dashes.
   Keep regular files only. Never change generated
   `build/` files, `.hermretro/`, licence or managed card fields. For `write_file` and `patch` use absolute paths
   from `projectRoot`.
2. Get input, movement, one mechanic, failure, retry and a win working early. Use the pieces below
   selectively. Author controls and game state in C. Scene, event and asset-import tools are for other projects.
   Prefix file-scope names by purpose, e.g. `uint8_t game_state;` and `static uint8_t music_wait;`.
   `<gb/gb.h>` already declares `mode()` and `delay()`.
3. For art, keep PNGs under `assets/`. Run `chromatic_graphics_analyze` without `colorMode`, then
   `chromatic_graphics_to_c`. Follow the returned `use` instructions. Load a sprite sheet once, then show
   its frames. Convert again after changing a PNG.
   For [window HUD attributes](cartridge.md#palettes-and-attributes), call `set_win_tiles` with
   `VBK_REG = VBK_BANK_1`. Restore `VBK_REG = VBK_BANK_0` before writing tile IDs.
4. Use `chromatic_rom_build {}` or add [quickCheck](playing-and-faults.md#one-mechanic). Read the first diagnostic's `code` and `suggestedAction`, fix it
   and rebuild. See `logPath` for truncated diagnostics or compiler details. Changes to `gbdk.json`, `src/`
   or `assets/` need another build.
5. Play `chromatic_emulator_run {"romPath":"build/game.gbc","restart":true}`, step inputs and inspect frames.
   For a global use `chromatic_emulator_inspect {"view":"memory","symbol":"score","length":2}`.
   Use frame evidence for bindings. Skip scene predicates, web exports and script debugging.
## Pieces of C

Small, complete files in this skill's `templates/pieces/`, each doing one job and each built and played by
hermretro's own tests. Every header says how to use it.

| Piece | Files | What it does |
| --- | --- | --- |
| The frame loop and states | `main.c` | title, play, pause and over, a fresh run on every retry |
| Input | `input.c`, `input.h` | held buttons and presses (edges), once a frame |
| Movement and collision | `body.c`, `body.h` | fixed-point speed, two-axis collision against tiles |
| Sprites | `sprites.c`, `sprites.h` | metasprites (multi-tile actors), flipped, unused sprites hidden |
| Text and numbers | `hud.c`, `hud.h` | a font as tiles on the window layer |
| Fades | `fade.c`, `fade.h` | every palette to black and back |
| A map larger than the screen | `scroll.c`, `scroll.h` | a camera over a map up to 255 tiles a side |
| Banked data and code | `levels.c`, `levels.h`, `far.c`, `far.h` | data and a function in a bank the linker picks, read from anywhere |
| Saves | `save.c`, `save.h` | battery RAM with a version and a check sum |
| Sound | `sound.c`, `sound.h`, `tune.c`, `tune.h` | a frame-driven player for the four channels, a tune, two effects |
| Randomness | `random.c`, `random.h` | numbers seeded from when the player pressed |
| Steering and gravity | `motion.c`, `motion.h` | Independent axes, acceleration, drag and terminal speed |
| Jump timing | `jump_window.c`, `jump_window.h` | Buffered presses and coyote time |
| Collision response | `impact.c`, `impact.h` | Bounce and knockback |
| Animation | `animation.c`, `animation.h` | Timed frames, loops and one-shots |
| Facing | `facing.c`, `facing.h` | Direction and horizontal mirroring |
| Health | `health.c`, `health.h` | Damage, protection and healing |
| Timers | `countdown.c`, `countdown.h` | Cooldown or repeating period |
| Score | `score.c`, `score.h` | Add multiplied points without overflow |
| Combos | `combo.c`, `combo.h` | Streak window and multiplier |
| HUD updates | `hud_value.c`, `hud_value.h` | Redraw changed numbers only, needs hud |
| Camera | `camera.c`, `camera.h` | Follow a target inside bounds |
| States | `states.c`, `states.h` | Transitions, pause and restart |
| Checkpoints | `checkpoint.c`, `checkpoint.h` | Keep selected restart data in RAM |
| Pool | `pool.c`, `pool.h` | Reusable object slots |
| Overlap | `overlap.c`, `overlap.h` | Hitbox and hurtbox intersections |
| Projectile | `projectile.c`, `projectile.h` | Shot movement and lifetime |
| Patrol | `patrol.c`, `patrol.h` | Patrol between two bounds |
| Pursuit | `pursuit.c`, `pursuit.h` | Chase or flee a target |
| Spawn | `spawn.c`, `spawn.h` | Spawn delay and availability |
| Pickup | `pickup.c`, `pickup.h` | Collectibles and respawn |
| Particles | `particles.c`, `particles.h` | Particle motion and lifetime |
| Shake | `shake.c`, `shake.h` | Camera shake offsets |
| Flash | `flash.c`, `flash.h` | Sprite or palette flashes |
| Hitstop | `hitstop.c`, `hitstop.h` | Brief impact freezes |
| Palette cycle | `palette_cycle.c`, `palette_cycle.h` | Rotate selected colors |
| Transition | `transition.c`, `transition.h` | Timed screen changes |
| Tween | `tween.c`, `tween.h` | Linear and eased interpolation |
| Typewriter | `typewriter.c`, `typewriter.h` | Progressive dialogue text |
| Menu | `menu.c`, `menu.h` | Selection and held navigation |

Use [component tools](components.md) to copy files directly, then adapt them to the game.
For the complete Glimmer Hedge example see
[the sample game](pieces.md#the-sample-game). Copy only into a new project.
