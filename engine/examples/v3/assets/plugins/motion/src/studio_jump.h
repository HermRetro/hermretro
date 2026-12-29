#ifdef HR_STUDIO_WALL_JUMP
#define STUDIO_WALL_CONTROL (hr_mode[stage] == CONTROL_PLATFORMER)
#else
#define STUDIO_WALL_CONTROL 0
#endif

#ifdef HR_STUDIO_PLATFORM
/* The launch edge is queued at ground contact. A held jump receives a
   separate impulse for its first frames and lower gravity until the apex. */
static void studio_fall(void) {
    if (grounded && !hero.vy) {
        /* Probe the floor with gravity unless a script has set a launch
           velocity since landing. Keep the fractional step off a ledge. */
        gs_plat_vel_y = HR_PLAT_GRAV;
        hero.vy = gs_plat_vel_y >> 8;
        return;
    }
    int16_t velocity = velocity_word(gs_plat_vel_y, hero.vy);
    if (velocity >= 0 && gs_jump_phase == STUDIO_JUMP_RISING) gs_jump_phase = STUDIO_JUMP_NONE;
    uint8_t holding = (held & HR_JUMP_BUTTON) && velocity < 0;
    int16_t limit = sliding ? HR_PLAT_WALL_SLIDE_VEL : HR_PLAT_MAX_FALL_VEL;
    if (hr_controls.floating && velocity >= 0) velocity = HR_PLAT_FLOAT_VEL;
    else if (holding && hr_controls.hold_left) {
#ifdef HR_PLAT_RUN_BOOST
        int16_t force = gs_jump_force;
#else
        int16_t force = HR_PLAT_JUMP_HOLD_VEL;
#endif
        --hr_controls.hold_left;
        velocity = velocity < (-32767 - 1) + force ? (-32767 - 1) : velocity - force;
        if (jumps > 1 && HR_PLAT_JUMP_REDUCTION) {
            uint16_t loss = (uint16_t)(jumps - 1) * HR_PLAT_JUMP_REDUCTION;
            velocity = loss < (uint16_t)(0u - velocity) ? velocity + loss : 0;
        }
    } else {
        int16_t gravity = holding ? HR_PLAT_HOLD_GRAV : HR_PLAT_GRAV;
        velocity = velocity > limit - gravity ? limit : velocity + gravity;
    }
    gs_plat_vel_y = velocity;
    hero.vy = velocity >> 8;
}

#ifdef HR_PLAT_RUN_BOOST
static void studio_charge_jump(void) {
    /* Capture the horizontal contribution once, before the player can
       reverse in midair. Studio uses seven fractional bits for this ratio. */
#ifdef HR_STUDIO_PLATFORM_RUN
    uint16_t unit = HR_PLAT_RUN_VEL >> 7;
#else
    uint16_t unit = HR_PLAT_WALK_VEL >> 7;
#endif
    uint16_t speed = gs_plat_vel_x < 0 ? 0u - gs_plat_vel_x : gs_plat_vel_x;
    uint16_t boost = unit ? (uint8_t)(speed / unit) * (uint16_t)(HR_PLAT_RUN_BOOST >> 7) : 0;
    gs_jump_force = HR_PLAT_JUMP_HOLD_VEL;
    if (boost > 32767u - gs_jump_force) gs_jump_force = 32767;
    else gs_jump_force += boost;
}
#endif

static void studio_launch(void) {
    gs_jump_phase = STUDIO_JUMP_RISING;
    if (gs_plat_vel_y > -HR_PLAT_JUMP_VEL) gs_plat_vel_y = -HR_PLAT_JUMP_VEL;
    hero.vy = gs_plat_vel_y >> 8;
    studio_fall();
}

/* A new ground jump still moves on the ground this frame. An air
   jump has already consumed that frame before horizontal input. */
static uint8_t studio_prepare_jump(void) {
    if (gs_jump_phase == STUDIO_JUMP_AIR) {
#ifdef HR_PLAT_RUN_BOOST
        studio_charge_jump();
#endif
        hr_controls.hold_left = HR_JUMP_HOLD;
        studio_launch();
        return 1;
    }
    if (gs_jump_phase == STUDIO_JUMP_GROUND) {
        hr_controls.grace = hr_controls.buffer = 1;
    } else if (grounded && hr_controls.buffer) {
#ifdef HR_PLAT_RUN_BOOST
        studio_charge_jump();
#endif
        gs_jump_phase = STUDIO_JUMP_GROUND;
        hr_controls.buffer = 0;
    } else if (!grounded && !on_ladder && !in_water && (pressed & HR_JUMP_BUTTON)) {
        if (gs_jump_phase == STUDIO_JUMP_RISING) {
            gs_jump_phase = STUDIO_JUMP_AFTER_MOVE;
            hr_controls.buffer = 0;
        } else {
            /* A falling press consumes the first tick of the buffer now. */
            hr_controls.buffer = HR_STUDIO_BUFFER;
        }
    }
    return 0;
}
#endif
