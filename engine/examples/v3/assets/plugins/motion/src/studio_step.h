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
#ifdef HR_STUDIO_PLATFORM
    if (mode == CONTROL_PLATFORMER && gs_jump_phase == STUDIO_JUMP_AIR) {
        hero.hits = 0;
        return;
    }
#endif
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
#ifdef HR_STUDIO_PLATFORM
    if (mode == CONTROL_PLATFORMER) {
        if (hero.hits & (HR_LEFT | HR_RIGHT)) gs_plat_vel_x = 0;
        if (hero.hits & (HR_FLOOR | HR_CEILING)) gs_plat_vel_y = 0;
#ifdef HR_STUDIO_WALL_JUMP
        if (hero.hits & HR_FLOOR) gs_wall_grace = 0;
        else if (hero.hits & (HR_LEFT | HR_RIGHT)) {
            gs_wall_grace = HR_COYOTE + 1;
            hr_controls.launch = (hero.hits & HR_LEFT) ? 1 : -1;
        } else if (gs_wall_grace) --gs_wall_grace;
#endif
        if (gs_jump_phase == STUDIO_JUMP_AFTER_MOVE) {
            gs_jump_phase = STUDIO_JUMP_RISING;
            studio_air_jump(1);
        }
        if (gs_jump_phase == STUDIO_JUMP_RISING && (hero.hits & (HR_FLOOR | HR_CEILING)))
            gs_jump_phase = STUDIO_JUMP_NONE;
    }
#endif
}
#endif
