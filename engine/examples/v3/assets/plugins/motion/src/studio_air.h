#ifdef HR_STUDIO_PLATFORM
/* A falling player checks jump before moving. A rising player checks it
   after collision, and stays in the same jump without refilling hold time. */
static uint8_t studio_air_impulse(uint8_t rising) {
#ifdef HR_STUDIO_WALL_JUMP
    if (gs_wall_grace && (abilities & ABILITY_WALL_JUMP) && hr_controls.wall_jumps < HR_WALL_LIMIT) {
        uint16_t impulse = (uint16_t)HR_PLAT_WALK_VEL + HR_PLAT_WALL_KICK;
        if (hr_controls.launch < 0) impulse = 0u - impulse;
        if (!rising) impulse += (uint16_t)gs_plat_vel_x;
        gs_plat_vel_x = (int16_t)impulse;
        hero.vx = gs_plat_vel_x >> 8;
        hr_controls.kick = 15;
        ++hr_controls.wall_jumps;
        gs_wall_grace = sliding = 0;
        return 1;
    }
#endif
    if (hr_controls.grace && !rising) {
        jumps = 1;
        return 1;
    }
    /* Walking off a ledge spends no ground jump. The allowance counts
       only additional launches, even when jumps is still zero. */
    if (!(abilities & ABILITY_DOUBLE_JUMP) || !HR_EXTRA_JUMPS || jumps > HR_EXTRA_JUMPS) return 0;
    if (!jumps) jumps = 1;
    ++jumps;
    if (gs_plat_vel_y > -HR_PLAT_JUMP_VEL) gs_plat_vel_y = -HR_PLAT_JUMP_VEL;
    hero.vy = gs_plat_vel_y >> 8;
    return 1;
}

static uint8_t studio_air_jump(uint8_t rising) {
    if (!studio_air_impulse(rising)) return 0;
    hr_controls.grace = hr_controls.buffer = 0;
    if (!rising) gs_jump_phase = STUDIO_JUMP_AIR;
    return 1;
}

static uint8_t studio_fall_press(void) {
    return !grounded && !on_ladder && !in_water && gs_jump_phase == STUDIO_JUMP_NONE &&
           (pressed & HR_JUMP_BUTTON) && studio_air_jump(0);
}
#endif
