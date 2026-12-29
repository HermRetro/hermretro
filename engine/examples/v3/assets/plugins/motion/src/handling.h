/* Read bindings once per simulation step. The input edge belongs to the
   action, while held state can still affect a second ability such as float. */
static void motion_buttons(void) {
#if HR_RUN_TOGGLE
    if (!(abilities & ABILITY_RUN)) hr_controls.running = 0;
    else if (pressed & HR_RUN_BUTTON) hr_controls.running ^= 1;
#else
    hr_controls.running = !!((abilities & ABILITY_RUN) && (held & HR_RUN_BUTTON));
#endif
    hr_controls.floating = 0;
    hr_controls.dropping = !!HR_DROP_ACTIVE;
#if HR_PUSH_DELAY
    if (!hr_controls.push_held) hr_controls.push_target = 0;
    hr_controls.push_held = 0;
#endif
}

static int16_t accelerate(int16_t now, int8_t input, int16_t speed, int16_t rate, uint8_t air) {
#if HR_STEERING_TUNED
    uint8_t turning = (input < 0 && now > 0) || (input > 0 && now < 0);
    if (!input) rate = air ? HR_AIR_STOP_RATE : HR_STOP_RATE;
    else if (air && (!HR_AIR_CONTROL || (!HR_AIR_TURN && turning))) return now;
    else if (turning) rate = air ? HR_AIR_TURN_RATE : HR_TURN_RATE;
    else if (hr_controls.running && HR_RUN_ACCEL) rate = HR_RUN_ACCEL;
    else if (air) rate = HR_AIR_ACCEL;
    if (!now && input && rate < HR_MIN_SPEED) rate = HR_MIN_SPEED;
#else
    (void)air;
#endif
    return approach(now, input * speed, rate);
}

static uint8_t can_dash(void) {
#if HR_DASH_FROM == 1
    if (!grounded) return 0;
#elif HR_DASH_FROM == 2
    if (grounded) return 0;
#endif
#if HR_DASH_INPUT
    if (!(held & (J_LEFT | J_RIGHT | J_UP | J_DOWN))) return 0;
#endif
#if HR_DASH_AXIS == 1
    if (facing != J_LEFT && facing != J_RIGHT) return 0;
#elif HR_DASH_AXIS == 2
    if (facing != J_UP && facing != J_DOWN) return 0;
#endif
    return 1;
}

static void begin_dash(void) {
    dashing = HR_DASH_TIME;
    hr_controls.wait_dash = HR_DASH_WAIT;
    hr_controls.dash_dir = facing;
#if defined(HR_MODE_PLATFORMER) || defined(HR_MODE_CLIMB)
    HR(reset_jump)();
#endif
}

static uint8_t dash(uint8_t button) {
    if (hr_controls.wait_dash) {
        --hr_controls.wait_dash;
#ifdef HR_MOTION_HOOKS
        if (!hr_controls.wait_dash) hr_motion_event(HR_MOTION_READY);
#endif
    }
#if HR_DASH_JUMP
    if (dashing && HR_DASH_TIME - dashing >= HR_DASH_JUMP && (pressed & HR_JUMP_BUTTON)) {
        dashing = 0;
        hr_controls.grace = 1;
        hero.vx = hero.vy = 0;
        return 0;
    }
#endif
    if (button && !hr_controls.wait_dash && !dashing && (abilities & ABILITY_DASH) && can_dash()) begin_dash();
    if (!dashing) return 0;
    --dashing;
    hero.vx = hr_controls.dash_dir == J_LEFT ? -HR_DASH : (hr_controls.dash_dir == J_RIGHT ? HR_DASH : 0);
#if HR_DASH_GRAVITY
    if (hero.vx) {
        hero.vy = approach(hero.vy, inverted ? -HR_TERMINAL : HR_TERMINAL, HR_GRAVITY);
        return 1;
    }
#endif
    hero.vy = hr_controls.dash_dir == J_UP ? -HR_DASH : (hr_controls.dash_dir == J_DOWN ? HR_DASH : 0);
    return 1;
}
