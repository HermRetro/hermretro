#pragma bank 255
#include "core.h"

/* Fill all 3840 map bytes. Leave a ledge, a wall and the bottom right
   marker far enough apart to catch aliasing, wrap and diagonal updates. */
BANKREF(world)
BANKREF_EXTERN(world)
static const uint8_t layout[119 * 32] = {0};
static const uint8_t tiles[48] = {0};
static const uint8_t blocks[] = {
    0,0,0,0, 0,0,0,0,
    1,1,1,1, 1,1,1,1,
    2,2,2,2, 2,2,2,2
};
static const uint8_t flags[256] = {0, SOLID, LEDGE, [254] = SOLID};
static const uint8_t under[] = {0, 0, 0};
static const uint16_t palette[28] = {0, 31, 992, 32767};
static const scene_t test_map = {
    BANK(world), 119, 32, 3, 3, layout, tiles, blocks, flags, under, 0, palette
};
volatile uint8_t __at(0xCC00) step;
thing_t hero, other;

/* Two full register writes spaced 16 ticks apart. Check the APU itself.
   An effect must finish while a paused score retains its position. */
static const uint8_t pulse[] = {
    0x9e, 0, 0x11, 0, 0x80, 15,
    0x9e, 0, 0x21, 0, 0x80, 15,
    0x9e, 0, 0x31, 0, 0x80, 15, 0x80
};
static const sound_t probe = {1, 0, {{1, BANK(world), pulse}}};

static uint8_t audio(void) {
    music_play(&probe);
    wait(2);
    if (NR22_REG != 0x11) return 0;
    music_pause(1);
    sfx_play(&sfx_blip);
    wait(2);
    if (NR22_REG != 0xa0) return 0;
    wait(28);
    if (NR22_REG != 8) return 0;
    music_pause(0);
    music_layers(0);
    wait(18);
    if (NR22_REG != 8) return 0;
    music_layers(15);
    wait(16);
    if (NR22_REG != 0x31) return 0;
    music_stop();
    return NR22_REG == 8;
}

static void check_motion(void) {
    step = 1;
    block_put(3, 1, 1);
    block_put(0, 4, 2);
    block_put(0, 0, 1);
    block_put(118, 31, 2);
    block_put(119, 0, 1);
    block_put(255, 255, 1);
    block_put(0, 4, 255);
    block_clear(0, 255);
    if (block(0, 64) != 2 || block(0, -1) != 255 || block(-1, 8) != 254 || block(1903, 511) != 2) return;
    step = 2;
    hero.x = hero.y = 16;
    hero.w1 = hero.h1 = 15;
    hero.vx = 68 * 256;
    if (move(&hero) != HIT_RIGHT || hero.x != 32 || hero.vx) return;
    step = 3;
    hero.vx = -127 * 256;
    if (move(&hero) != HIT_LEFT || hero.x != 0 || hero.vx) return;
    step = 4;
    hero.vy = 84 * 256;
    if (move(&hero) != HIT_DOWN || hero.y != 48 || hero.vy) return;
    if (move(&hero) != HIT_DOWN || touching(&hero)) return;
    step = 5;
    hero.y = 80;
    hero.vy = -48 * 256;
    if (move(&hero) || hero.y != 32) return;
    if (move(&hero) != HIT_UP || hero.y != 16 || hero.vy) return;
    step = 6;
    other = hero;
    other.x = 16;
    if (overlap(&hero, &other)) return;
    hero.vx = 128;
    move(&hero);
    if (hero.x || hero.xs != 128) return;
    move(&hero);
    if (hero.x != 1 || !overlap(&hero, &other)) return;
    other.x = 32767;
    if (touching(&other) || move(&other) || overlap(&hero, &other)) return;
    block_clear(3, 1);
    if (at(48, 16)) return;
    step = 7;
}

void game(void) BANKED {
    uint8_t i;
    scene(&test_map);
    check_motion();
    if (step != 7) for (;;) frame();
    fade(4);
    for (i = 0; i < 64; ++i) {
        cam(i * 16, i * 8);
        if (i == 5) {
            strips[0].line = 0;
            strips[1].line = 80;
            strip_count = 2;
        }
        if (i == 32) strip_count = 0;
        frame();
    }
    step = 8;
    cam(4000, 4000);
    frame();
    if (cam_x != 1744 || cam_y != 368) for (;;) frame();
    step = 9;
    text(1, WIN, "42");
    text(5, WIN + 4, "X");
    text(250, WIN + 4, "write past row?");
    text(0, 31, "ok\nspill");
    window(128);
    say("The light bends at the ridge.\fFly on.");
    if (get_win_tile_xy(1, 0) != 128 + '4' || get_win_tile_xy(5, 4) != 128 + 'X') for (;;) frame();
    step = 10;
    if (choose(1, WIN, "Fly\nLand", 0) != 0) for (;;) frame();
    window(144);
    step = 11;
    if (!audio()) for (;;) frame();
    step = 0x5A;
    for (;;) frame();
}
