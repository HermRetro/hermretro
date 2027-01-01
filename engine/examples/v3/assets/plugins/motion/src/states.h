/* Requested states are applied only on movement updates. Controller locks,
   scripted walks and a frozen simulation all leave the next edge pending. */
uint8_t motion_state, hr_motion_next, hr_motion_stun, hr_motion_push;
int16_t hr_motion_impulse;

static void reset_states(void) {
    motion_state = HR_MOTION_GROUND;
    hr_motion_next = 255;
    hr_motion_impulse = hr_motion_stun = 0;
#ifdef HR_MOTION_HOOKS
    hr_motion_bind();
#endif
}

static void change_state(uint8_t next) {
    if (motion_state == next) return;
    hr_motion_event(2 * motion_state + 1);
    motion_state = next;
    hr_motion_event(2 * next);
}

void hr_bounce(int16_t power) BANKED {
    hr_motion_next = HR_MOTION_JUMP;
    hr_motion_impulse = power;
}

#define HR_PLATFORM_MODE (mode == CONTROL_PLATFORMER || mode == CONTROL_CLIMB)

static void start_state(uint8_t mode, uint8_t next) {
#ifdef HR_STUDIO_SOLID_CONTACT
    hr_controls.touch_slot = 0;
#endif
#ifdef HR_STUDIO_DASH
    gs_dash_pending = 0;
#endif
#ifdef HR_STUDIO_PLATFORM
    gs_jump_phase = STUDIO_JUMP_NONE;
#ifdef HR_STUDIO_WALL_JUMP
    gs_wall_grace = hr_controls.kick = 0;
#endif
#endif
    int16_t impulse = hr_motion_impulse;
    hr_motion_next = 255;
    hr_motion_impulse = hr_motion_stun = dashing = 0;
    grounded = on_ladder = sliding = 0;
    hr_controls.buffer = hr_controls.grace = hr_controls.rising = hr_controls.hold_left = 0;
    switch (next) {
        case HR_MOTION_GROUND:
            grounded = 1;
            hero.vy = 0;
            break;
        case HR_MOTION_JUMP:
            if (!impulse) impulse = HR_JUMP;
            hero.vy = inverted ? impulse : -impulse;
            hero.ys = 0;
            break;
        case HR_MOTION_DASH:
            begin_dash();
            break;
        case HR_MOTION_LADDER:
            on_ladder = 1;
            break;
        case HR_MOTION_WALL:
            sliding = 1;
            break;
        case HR_MOTION_KNOCKBACK:
            hr_motion_stun = HR_KNOCK_TIME;
            if (HR_PLATFORM_MODE) {
                hero.vx = hero.dir > 0 ? -HR_KNOCK_X : HR_KNOCK_X;
                hero.vy = inverted ? HR_KNOCK_Y : -HR_KNOCK_Y;
            } else {
                hero.vx = facing == J_LEFT ? HR_KNOCK_X : facing == J_RIGHT ? -HR_KNOCK_X : 0;
                hero.vy = facing == J_UP ? HR_KNOCK_Y : facing == J_DOWN ? -HR_KNOCK_Y : 0;
            }
            break;
        case HR_MOTION_BLANK:
            hero.vx = hero.vy = hero.xs = hero.ys = 0;
            break;
        case HR_MOTION_RUN:
            hr_controls.running = 1;
            break;
        case HR_MOTION_FLOAT:
            hero.vy = inverted ? -HR_FLOAT_SPEED : HR_FLOAT_SPEED;
            break;
        case HR_MOTION_FALL:
            if ((inverted && hero.vy > 0) || (!inverted && hero.vy < 0)) hero.vy = 0;
            break;
    }
    change_state(next);
}

static uint8_t scripted_step(uint8_t mode) {
    if (motion_state == HR_MOTION_BLANK) {
#ifdef HR_LIVE_BLANK_GRAVITY
        hero.vy = approach(hero.vy, inverted ? -HR_TERMINAL : HR_TERMINAL, HR_BLANK_GRAVITY);
        if (hero.vx || hero.vy) hr_move(&hero);
#endif
        return 1;
    }
    if (!hr_motion_stun) return 0;
    --hr_motion_stun;
    hr_move(&hero);
    if (mode == CONTROL_PLATFORMER || mode == CONTROL_CLIMB) {
        grounded = !!(hero.hits & (inverted ? HR_CEILING : HR_FLOOR));
        hero.vy = approach(hero.vy,inverted ? -HR_TERMINAL : HR_TERMINAL,HR_GRAVITY);
    }
    return 1;
}

static uint8_t observed_state(uint8_t mode, uint8_t dash_step) {
    if (dash_step) return HR_MOTION_DASH;
    if (mode == CONTROL_PLATFORMER || mode == CONTROL_CLIMB) {
        if (on_ladder) return HR_MOTION_LADDER;
        if (sliding || hanging) return HR_MOTION_WALL;
        if (hr_controls.floating) return HR_MOTION_FLOAT;
        if (!grounded) {
            if (inverted ? hero.vy > 0 : hero.vy < 0) return HR_MOTION_JUMP;
            /* At spawn, gravity can take several updates to move one pixel.
               Do not fire fall and landing edges while standing on a floor. */
            if (motion_state == HR_MOTION_GROUND && !hr_clear(&hero,hero.x,hero.y + (inverted ? -1 : 1)))
                return HR_MOTION_GROUND;
            return HR_MOTION_FALL;
        }
    }
    if (hr_motion_push) return HR_MOTION_PUSH;
#ifdef HR_STUDIO_POSES
    if (hr_controls.running) return HR_MOTION_RUN;
#else
    if (hr_controls.running && (hero.vx || hero.vy)) return HR_MOTION_RUN;
#endif
    return HR_MOTION_GROUND;
}
