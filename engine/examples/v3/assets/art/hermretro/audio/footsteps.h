/* One timer per player, on the simulation clock. A slow subpixel walk can
   spend several updates on one pixel. Keep its cadence across those gaps. */
uint8_t hr_step_wait;

static uint8_t hr_walking(void) {
    if (!hero.enabled || won || lost) return 0;
    uint8_t mode = hr_mode[stage];
    if (mode == CONTROL_GRAVITY) {
        if (!grounded) return 0;
        return gravity_dir == J_LEFT || gravity_dir == J_RIGHT ? hero.vy != 0 : hero.vx != 0;
    }
    if ((mode == CONTROL_PLATFORMER || mode == CONTROL_CLIMB) && !on_ladder) return grounded && hero.vx;
    return hero.vx || hero.vy;
}

static uint16_t hr_step_surface(void) {
    int16_t x = hero.x + (hero.w >> 1), y = hero.y + (hero.h >> 1);
    uint8_t mode = hr_mode[stage];
    if (grounded && mode == CONTROL_GRAVITY) {
        if (gravity_dir == J_LEFT)
            x = hero.x - 1;
        else if (gravity_dir == J_RIGHT)
            x = hero.x + hero.w;
        else
            y = gravity_dir == J_UP ? hero.y - 1 : hero.y + hero.h;
    } else if (grounded && !on_ladder && (mode == CONTROL_PLATFORMER || mode == CONTROL_CLIMB)) {
        y = inverted ? hero.y - 1 : hero.y + hero.h;
    }
    return hr_at(x, y);
}
