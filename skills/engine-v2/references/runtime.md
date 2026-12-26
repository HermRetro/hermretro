# An editable C game

With `foundation:"bare"`, write `void main(void)` in `src/main.c` and include `<gb/gb.h>`. Use GBDK's input, interrupt, palette, background and sprite APIs directly. Add your own C modules under `src/`. Keep `"hermretro":2` in `gbdk.json` for V2 build and test support. No scene, sprite, asset script, `game()` or shared C state is required.

With `foundation:"runtime"`, `src/core.h` is the optional API. The empty `game()` in `src/main.c` is yours. You can use raw GBDK calls alongside helpers. Coordinate access to the LCD, VRAM and interrupt handlers with `src/core.c`. For full control over those registers use your own frame code. Hold masks are `held`, `pressed` and `hr_released` at the latest `frame()`. Read them with `J_*` bits.

One possible loop using the included example art before you replace it

```c
#pragma bank 255
#include "core.h"

thing_t hero;

void game(void) BANKED {
    scene(&coast);
    hero.x = 24;
    hero.y = 64;
    hero.w1 = 15;
    hero.h1 = 11;
    fade(4);
    for (;;) {
        hero.vx = (held & J_RIGHT) ? 384 : (held & J_LEFT) ? -384 : 0;
        if (pressed & J_A) hero.vy = -768;
        if (hero.vy < 768) hero.vy += 36;
        move(&hero);
        if (hero.y > 144) {
            hero.y = 64;
            hero.ys = hero.vy = 0;
        }
        cam(hero.x - 72, 0);
        spr(pose(ship_fly, tick, 8), hero.x, hero.y, hero.vx < 0 ? FLIP : 0);
        frame();
    }
}
```

## Frames and movement

* Read `held` and `pressed` for held buttons and new presses. Draw every visible actor each tick in priority order. `frame()` presents the result, waits and samples input. `wait(n)` holds sprites. `tick` wraps at 256. `roll()` returns 0–255 and `rnd(n)` returns 0 through n−1 for positive n.
* A `thing_t` uses pixel coordinates and speeds in 1/256 pixel per update. Set `w1` and `h1` to dimensions minus one. Clear `xs` and `ys` on a teleport. `move` sweeps across block boundaries, stops at solids, lands on ledges from above and sets `hits`. Check `HIT_LEFT`, `HIT_RIGHT`, `HIT_UP` and `HIT_DOWN`. `touching` combines block flags under the box. `overlap` tests two boxes. The sides are walls, the top and bottom are open. Decide what happens on a fall.
* `scene(&coast)` loads tiles, map, colours and collision, then resets camera and strips. Work in world pixels. `cam(left,top)` clamps a view. Choose the framing and lead distance. `at(x,y)` gives flags and `block(x,y)` gives a block number. `block_put(column,row,id)` and `block_clear(column,row)` use 16-pixel cells. Keep persistent room changes yourself. A new scene reloads its map.
* `spr` places a pose by its top left corner. `pose(table,tick,delay)` cycles through the frames in an array declared in `baked/art.h`. `FLIP` mirrors left to right. `FLIP_Y` mirrors top to bottom. Combine them for both axes. To reflect across a waterline at `y=72`, draw `spr(pic,x,144-sprite_height(pic)-y,FLIP_Y)`. Both `sprite_height(pic)` and `sprite_width(pic)` use the original drawing size. `BEHIND` lets background colours 1–3 cover it. `burst(x,y,table,n)` uses the first four frames for up to eight particles over 16 ticks. Account for all layers against the hardware limits.
* For a title, board or manually scrolled picture call `clear()`. Change `cells[y*32+x]` and `attrs[y*32+x]`, then set `cells_changed=1`. For split scrolling, give up to eight `strips` individual line, x and y values in pixels. The first starts at 0. Leave two lines between starts. Set `strip_count` to the count, or zero to use the camera. Under strips, updates alternate between halves. Allow a second frame to finish both.
* Edit `colors` and set `colors_changed=1`. Slots 0–27 belong to the background, 28–31 to text and 32–63 to sprites. `fade_out()`, change the room and draw, then `fade_in()`. `fade(4)` shows the original colours.

## Text and menus

`text(1,WIN,"Score")`, `num(8,WIN,score,4)` and `window(128)` show a 16-pixel HUD. Coordinates are in tiles. Omit `WIN` to write on the background. `clear_window()` blanks the window and `window(144)` hides it. `say("Ready?\fGo!")` wraps proportional text across pages. A advances and B speeds up. It restores the window's top six rows. Heavy background lettering can force a narrower choice of glyphs and a two-line fixed-width mode. Use printable ASCII or draw icons in the font.

`choose(1,WIN,"Play\nOptions",0)` returns a zero-based choice, or 255 for B. Show enough window rows first. A short menu spaces its entries two rows apart. Pass a drawing function as the fourth argument to animate behind it.

## Storage and timing

Both foundations accept `saveKiB` in `gbdk.json`. Choose 0 for no cartridge RAM, or 8, 32 or 128 for 1, 4 or 16 banks of 8 KiB. Budget for the intended history before dropping records. You can store seeds and decisions and regenerate detail. Test retracing, crossing banks, filling the archive and restarting.

For your own layout use `ENABLE_RAM`, `SWITCH_RAM(bank)` starting at 0, volatile accesses at `0xA000` through `0xBFFF`, then `DISABLE_RAM`. Select the right bank before using a pointer again.

The runtime's optional journal needs at least 8 KiB. It selects bank 0 and disables RAM after access. Keep a plain struct of up to 504 bytes in work RAM with no pointers. `save_load(&progress,sizeof progress,1)` returns zero on empty, corrupt or incompatible data and leaves the destination alone. Supply defaults. `save_store(&progress,sizeof progress,1)` alternates two checksummed records in the first 1024 bytes of SRAM bank 0. Check its return before displaying a record. Store at meaningful changes and test restarting. Bump the final argument for an incompatible layout.

Keep callbacks, pointers to constant data and the current ROM bank in mind. Banked code can use RAM or fixed data freely. Copy a descriptor before switching away from its bank. Use `#pragma bank 255` with `BANKED` on declarations and definitions. Inline assembly and `__at` placements need care. Bank 1 of work RAM holds the stack. The top 512 bytes are reserved. The runtime stores map data in bank 2. For your own deliberate overlays, `wramBanks` maps placed names to banks 1–7. Never switch out the stack in ordinary C.

Leave hardware transfers to the runtime or checked GBDK calls. `send` queues aligned 16-byte blocks from ROM or work RAM. Check for refusal and keep the source stable through `frame()`. Transfers can consume extra blanks. Check `late` during real action, profile busy scenes and trim work before changing the scheduler.
