#include "projectile.h"

static uint8_t fits(int16_t position, int8_t speed) {
    return speed > 0 ? position <= INT16_MAX - speed : position >= INT16_MIN - speed;
}

uint8_t projectile_step(projectile_t *shot) {
    if (!shot->life) return 0;
    if (!fits(shot->x, shot->vx) || !fits(shot->y, shot->vy)) {
        shot->life = 0;
        return 0;
    }
    shot->x += shot->vx;
    shot->y += shot->vy;
    shot->life--;
    return 1;
}
