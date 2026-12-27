#pragma bank 255
#include "core.h"

#ifndef HR_STUDIO
/* Fly with the pad. A bursts forward. Light all four stars, then fly back. */
int16_t x = 24, y = 58;
uint8_t stars, boost, facing, trips, on_star;

static void fly(void) {
    uint8_t speed;
    if (pressed & J_A) {
        boost = 8;
        sfx_play(&sfx_jet);
    }
    speed = boost ? 4 : 1;
    if (held & J_LEFT) facing = FLIP;
    if (held & J_RIGHT) facing = 0;
    if (boost || (held & (J_LEFT | J_RIGHT))) x += facing ? -(int16_t)speed : speed;
    if (held & J_UP) y -= 2;
    if (held & J_DOWN) y += 2;
    if (x < 0) x = 0;
    if (x > 304) x = 304;
    if (y < 2) y = 2;
    if (y > 130) y = 130;
    if (boost) --boost;
    cam(x - 72, 0);
    spr(pose(ship_fly, tick, 8), x, y, facing);
}

static void collect(void) {
    static const int16_t px[] = {80, 140, 206, 280};
    static const uint8_t py[] = {60, 34, 84, 60};
    uint8_t i, contact = 0;
    for (i = 0; i < 4; ++i) {
        uint8_t bit = 1u << i;
        if ((uint16_t)(px[i] - x + 6) < 22 && (uint16_t)(py[i] - y + 6) < 18) {
            contact = 1;
            if (!on_star && !(stars & bit)) {
                if (!stars) music_layers(7);
                stars |= bit;
                sfx_play(&sfx_blip);
            }
        }
        if (stars & bit) spr(star_glow[0], cam_x + 5 + 9 * i, 5, 0);
        else spr(star_glow[0], px[i], py[i] + ((tick >> 4) & 1), 0);
    }
    on_star = contact;
}

void game(void) BANKED {
    scene(&coast);
    frame();                 /* finish loading the coast while the palette is black */
    music_layers(5);        /* pulse and bass, with harmony after a pickup */
    music_play(&song_afterglow);
    fade(4);
    for (;;) {
        fly();
        collect();
        frame();
        if (stars == 15) {
            ++trips;
            wait(15);
            stars = 0;
            music_layers(5);
        }
    }
}
#endif
