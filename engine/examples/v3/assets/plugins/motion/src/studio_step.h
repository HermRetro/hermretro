#ifdef HR_STUDIO_MOTION
/* V3 collision uses sixteenths. Keep the extra Studio position bit between
   updates so an odd dash stride or the platform speed cap never drifts. */
static int16_t step_units(uint8_t mode, int16_t velocity) {
    if (mode == CONTROL_PLATFORMER) {
        if (velocity >= 64) return 127;
        if (velocity <= -64) return -127;
    }
    return velocity * 2;
}

static void studio_move(uint8_t mode, uint8_t dash_step) {
    if (mode != CONTROL_PLATFORMER && mode != CONTROL_TOPDOWN) {
        hr_move(&hero);
        return;
    }
    int16_t vx = hero.vx, vy = hero.vy;
    int16_t dx = step_units(mode, vx), dy = step_units(mode, vy);
#ifdef HR_STUDIO_DASH
    if (dash_step) {
        switch (hr_controls.dash_dir) {
            case J_LEFT:  dx = -gs_dash_stride; break;
            case J_RIGHT: dx = gs_dash_stride; break;
            case J_UP:    dy = -gs_dash_stride; break;
            case J_DOWN:  dy = gs_dash_stride; break;
        }
    }
#else
    (void)dash_step;
#endif
    dx += gs_half_x;
    dy += gs_half_y;
    gs_half_x = dx & 1;
    gs_half_y = dy & 1;
    hero.vx = dx >> 1;
    hero.vy = dy >> 1;
    hr_move(&hero);
    if (hero.hits & (HR_LEFT | HR_RIGHT)) gs_half_x = 0;
    else hero.vx = vx;
    if (hero.hits & (HR_FLOOR | HR_CEILING)) gs_half_y = 0;
    else hero.vy = vy;
}
#endif
