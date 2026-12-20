# The pieces

Each piece is in this skill's `templates/pieces/`: a `.c` to copy into the game's `src/` with its `.h`. Its header
says how to call it. They share no hidden state and need no framework: take one, several or none, and change them
as the game needs. hermretro's tests build each one with GBDK 4.5.0 and play it.

Copy only the pieces you want with [component tools](components.md). Read a copied header for its API.

## The frame loop and states

`main.c`: a `main()` with a title, play, pause and an ending, each entered through `enter()`, and `new_round()`,
which every run starts from. Its play state only counts presses of A for ten seconds: put the game there. Needs
`input`.

## Input

`input.c`, `input.h`: `input_update()` once a frame after `vsync()`, then `input_held`, `input_pressed` and
`input_released`; `input_clear()` on changing screens.
For slow frames, opt into `input_buffer(1)` before play. It uses one VBlank handler.
Call `input_update()` as usual. Both edges can arrive together and repeated taps of one button coalesce.
`input_buffer(0)` returns to direct polling. Switching modes clears queued edges.

## Movement and collision

`body.c`, `body.h`: a `body_t` box with position and speed in sixteenths of a pixel, `body_move(&body, solid)`
moving it along x then y against your `solid(tx, ty)` tile test, returning the sides that hit; `approach()` for
acceleration and drag. The world may be up to 255 tiles (2040 pixels) a side, its edge solid; keep speeds within
`BODY_MAX_SPEED`.

## Sprites

`sprites.c`, `sprites.h`: once a frame, `sprites_begin(first)`, a `sprites_draw()` or `sprites_draw_flipped()` for
each thing at its screen position, then `sprites_end()`, which hides the sprites from `first` on that were not used
this frame. Draws metasprites written by hand, or a sheet `chromatic_graphics_to_c` made at the first tile and
palette its `load_<name>` was given (a banked sheet with `sprites_draw_banked()`, from any bank): frames that reach at
most 16 pixels from their pivot (`chromatic_graphics_to_c`'s up to 32 × 32), skipping one off the screen or past the
40. A larger frame, or an actor that is always there, is drawn by the sheet's own `show_<name>` in slots below
`first` ([art](art.md#from-a-picture-to-the-screen)). It takes the hardware position in a byte, which wraps at 256: for
one that can leave the screen, pass it `x + 8, y + 16` from the signed screen position, then `sprites_clip(sheet_first,
objects, x, y)` the same frame, which hides each of its sprites that is not truly on the screen (`sheet_first` is the
slot given to its `show_<name>`). `sprites_end()` leaves those slots alone: an actor not shown this frame is hidden with
`hide_sprites_range(sheet_first, sheet_first + objects)`.

## Text and numbers

`hud.c`, `hud.h`: `hud_init(rows)` loads a 43-character font (A to Z, 0 to 9, `! ? : - . /`, space) into VRAM bank
1 tiles 0 to 42 and shows the window over the bottom `rows` rows; `hud_text(x, y, "LIT")`, `hud_number(x, y,
value, digits)`. It uses background palette 7 (`HUD_PALETTE`): load `hud_colors` there, or your own colours, and
leave bank 0's 256 tiles to the game.

## Fades

`fade.c`, `fade.h`: `fade_colors()` takes the game's palettes at full brightness, `fade_set(0)` makes them black,
`fade_in()` and `fade_out()` start a fade of 16 frames, `fade_update()` moves it on once a frame and says whether it
is still fading. For sky or damage effects, queue four colours with `fade_palette(slot, colors)`.
Slots 0–7 are background and 8–15 sprites. Only configured, changed palettes upload on the next
`fade_update()` after `vsync()`. Keep the full fade for scene transitions.

## A map larger than the screen

`scroll.c`, `scroll.h`: `scroll_map(bank, map, attributes, width, height)` draws the view at the map's top-left;
`scroll_to(x, y)` once a frame moves the camera (kept inside the map) and draws the column or row that came into
view. Maps up to 255 tiles a side, the map and its attributes in one bank (or in RAM); without attributes every
cell takes palette 0. Their tiles and palettes are loaded first: a background
`chromatic_graphics_to_c` made is loaded by its `use` and scrolled with its `_map`, `_map_attributes` and size, as
the header shows. `scroll_x` and `scroll_y` are the camera, for drawing sprites at world position minus camera.

## Banked data and code

`levels.c`, `levels.h`: a `#pragma bank 255` file with two 20 × 18 rooms and two `BANKED` functions that read them,
`level_tile()` and `level_count_tiles()`: the pattern for any banked data with its own code. `far.c`, `far.h`:
`far_copy(destination, bank, source, length)` and `far_byte(bank, source)`, which read another bank's data from
anywhere ([banks](banks-and-saves.md)).

## Saves

`save.c`, `save.h`: `save_load(&data, sizeof data)` answers 1 with the last save or 0 when there is none to trust;
`save_store(&data, sizeof data)` writes it. Up to 255 bytes, in the cartridge RAM `saveKiB` asks for (8 or more).
Check it by reading `data` and the answer by name ([saves](banks-and-saves.md#saves)).

## Sound

`sound.c`, `sound.h`: `sound_init()` once, `sound_update()` once a frame, `music_play(tune)`, `music_stop()`,
`sfx_play(channel, effect)`. `tune.c`, `tune.h`: an example tune on all four channels and two effects, to replace
with the game's own ([sound](sound.md)).

## Randomness

`random.c`, `random.h`: `random_tick()` every frame of a waiting screen, `random_seed()` when the player presses,
then `rand()`, `randw()` or `random_below(n)`.

## Steering and contact

- `motion.c`, `motion.h` — steer one axis with `motion_steer`. Zero drag preserves momentum.
  Apply `motion_gravity` independently on another axis. Choose units and speed limits for your movement code.
- `jump_window.c`, `jump_window.h` — `jump_take` consumes one fresh or buffered press on contact or during
  ledge grace. Set either extra window to zero to disable it. Choose the impulse yourself.
- `impact.c`, `impact.h` — pass the incoming speed of a blocked axis to `impact_bounce` before discarding it.
  Apply `impact_push` on either axis for bounded knockback.

## Animation and orientation

- `animation.c`, `animation.h` — choose a clip from your own state. Each `animation_tick` returns an image
  index. Changing clips starts immediately. Check `done` to leave a one-shot or hold its final frame.
- `facing.c`, `facing.h` — `facing_turn` picks a directional clip index. For mirrored art use
  `facing_flip` to select the regular or flipped draw call. Either works without the animation piece.

## Gameplay and feedback

- `health.c`, `health.h` — tick before hits. Use HP lost to trigger your own response.
- `countdown.c`, `countdown.h` — arm a counter by assigning its duration. Reload with zero for a one-shot.
- `score.c`, `score.h` — add points with a multiplier of 1 or your own multiplier.
- `combo.c`, `combo.h` — tick before awards. Feed the returned streak multiplier to any scoring rule.
- `hud_value.c`, `hud_value.h` — after `hud_init`, cache each number separately. Invalidate on layout changes.
- `camera.c`, `camera.h` — follow a target per axis with a dead zone and speed limit.
  Pass the resulting coordinates to `scroll_to` or subtract them from world coordinates when drawing.
- `states.c`, `states.h` — choose state IDs. While paused skip updates that should freeze.
  On restart reset the state and decide which game data carries over.
- `checkpoint.c`, `checkpoint.h` — keep a RAM copy of just the fields to restore. Reuse the same data type
  on both calls. For progress across power cycles see [saves](banks-and-saves.md#saves).

## Entities and interactions

- `pool.c`, `pool.h` — Reserve one link byte per object. On `POOL_NONE` choose whether to defer, skip or recycle.
- `overlap.c`, `overlap.h` — Test two boxes in the same coordinate space. Empty boxes and edge contact miss.
- `projectile.c`, `projectile.h` — Set position, velocity and life in moves. Test hits on each successful step, including the last.
- `patrol.c`, `patrol.h` — Advance one coordinate and turn on reaching either endpoint. Choose how to react there.
- `pursuit.c`, `pursuit.h` — Choose speed per axis. Approach to a gap with positive speed or retreat with negative speed.
- `spawn.c`, `spawn.h` — Check capacity and game rules before calling. A blocked spawn stays due.
- `pickup.c`, `pickup.h` — Pass a contact result each tick. Delay zero keeps the item collected until reset.
- `particles.c`, `particles.h` — Supply velocities and lifetimes. Tick with signed gravity and choose how to render each live particle.

## Presentation and polish

- `shake.c`, `shake.h` — Set duration and a seed per axis. Add offsets to the current base view to avoid drift.
- `flash.c`, `flash.h` — Use the alternate appearance on 1. Keep the original available for 0.
- `hitstop.c`, `hitstop.h` — Tick once per frame. Skip the affected updates on 1 and let other systems continue.
- `palette_cycle.c`, `palette_cycle.h` — Rotate a writable color range on your own schedule. Upload through your existing palette code.
- `transition.c`, `transition.h` — Draw each phase using your own effect. Check the returned SWAP and DONE bits independently.
- `tween.c`, `tween.h` — Reuse one progress value across several signed ranges, including reversed endpoints.
- `typewriter.c`, `typewriter.h` — Draw each nonzero byte. Keep the text accessible until the cursor clears.
- `menu.c`, `menu.h` — Supply −1, 0 or +1 from your controls. Use the selected index for your own confirm action.

## The sample game

`templates/game/` is Glimmer Hedge, a complete game made only from the pieces: a spark crosses a hedge garden twice
the screen's width, lighting its eight lanterns with A while three moths patrol; a moth's touch costs one of three
sparks. Light all eight to win; the fastest time is saved. Start pauses; after a win or a loss, A plays again.

| File | What it is |
| --- | --- |
| `gbdk.json` | `saveKiB: 8` for the record |
| `src/main.c` | the states, the spark, the moths, the lanterns, the HUD, the fades |
| `src/art.c`, `src/art.h` | tiles, palettes and metasprites written by hand |
| `src/garden.c`, `src/garden.h` | the garden's map and the moths' lanes, in a switchable bank |

It uses the pieces `input`, `body`, `sprites`, `hud`, `fade`, `scroll`, `far`, `save`, `sound`, `tune` and
`random`: copy `templates/game/` into a new game's folder and those pieces' `.c` and `.h` into its `src/`, and it
builds and plays.
