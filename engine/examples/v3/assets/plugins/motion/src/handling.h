/* Read bindings once per simulation step. The input edge belongs to the
   action, while held state can still affect a second ability such as float. */
static void motion_buttons(void) {
#if HR_RUN_TOGGLE
    if (!(abilities & ABILITY_RUN)) hr_controls.running = 0;
    else if (pressed & HR_RUN_BUTTON) hr_controls.running ^= 1;
#else
    uint8_t buttons = held;
#ifdef HR_STUDIO_ADVENTURE_RUN
    /* Adventure updates movement before checking for a new run state. */
    if (hr_mode[stage] == CONTROL_TOPDOWN) buttons = (held & ~pressed) | released;
#endif
    hr_controls.running = !!((abilities & ABILITY_RUN) && (buttons & HR_RUN_BUTTON));
#endif
#if HR_DASH_SAMPLE
    hr_controls.dash_frame = 0;
#endif
    hr_controls.floating = 0;
    hr_controls.dropping = !!HR_DROP_ACTIVE;
#if HR_HAS_PUSH_DELAY
    if (!hr_controls.push_held) hr_controls.push_target = 0;
    hr_controls.push_held = 0;
#endif
}

#if HR_AXIS_PRIORITY
/* Eight-way walking can keep the first axis for facing. Four-way walking
   can turn on a fresh press without snapping back while both remain held. */
static uint8_t choose_horizontal(int8_t x, int8_t y) {
    if (!x || !y)
        hr_controls.horizontal = !!x;
#if HR_AXIS_PRIORITY == 2
    else if (pressed & (J_LEFT | J_RIGHT | J_UP | J_DOWN))
        hr_controls.horizontal = !!(pressed & (J_LEFT | J_RIGHT));
#endif
    return hr_controls.horizontal;
}
#endif

/* A vertical preference can change the pose without losing diagonal travel. */
static void face_input(int8_t x, int8_t y, uint8_t horizontal, uint8_t policy) {
    if (policy == 2) return;
    if (x && (horizontal || policy)) {
        facing = x < 0 ? J_LEFT : J_RIGHT;
        hero.dir = x;
    } else if (y && !policy) {
        facing = y < 0 ? J_UP : J_DOWN;
    }
}

#ifdef HR_RUN_STAGE
#define REPORT_RUN(value) do { if (hr_mode[stage] == CONTROL_PLATFORMER) HR_RUN_STAGE = (value); } while (0)
#else
#define REPORT_RUN(value) ((void)0)
#endif

static int16_t accelerate(int16_t now, int8_t input, int16_t speed, int16_t rate, uint8_t air) {
#if HR_STEERING_TUNED || HR_HAS_RUN_RAMP
    if (!input) return approach(now, 0, air ? HR_AIR_STOP_RATE : HR_STOP_RATE);
    uint8_t turning = (input < 0 && now > 0) || (input > 0 && now < 0);
    if (air && (!HR_AIR_CONTROL || (!HR_AIR_TURN && turning))) return now;
    if (turning) {
        REPORT_RUN(255);
        rate = air ? HR_AIR_TURN_RATE : HR_TURN_RATE;
#if HR_HAS_BRAKE_TURN
        if (HR_BRAKE_TURN) return approach(now, 0, rate);
#endif
    } else if (hr_controls.running) {
        REPORT_RUN(3);
#if HR_HAS_RUN_RAMP
        if (HR_RUN_RAMP == 2) return input * speed;
        if (HR_RUN_RAMP == 1 && now > -HR_SPEED && now < HR_SPEED) {
            REPORT_RUN(1);
            if (!now && rate < HR_MIN_SPEED) rate = HR_MIN_SPEED;
            return approach(now, input * speed, rate);
        }
        if (HR_RUN_RAMP == 1 && now > -speed && now < speed) REPORT_RUN(2);
#endif
        if (HR_RUN_ACCEL) rate = HR_RUN_ACCEL;
        else if (air) rate = HR_AIR_ACCEL;
    } else if (air) rate = HR_AIR_ACCEL;
    if (!now && rate < HR_MIN_SPEED) rate = HR_MIN_SPEED;
#else
    (void)air;
#endif
    return approach(now, input * speed, rate);
}
#undef REPORT_RUN

#if HR_HAS_DASH_TAP
/* A second press, not a held direction. Changing direction starts a new pair. */
static uint8_t double_tap(void) {
    uint8_t direction = held & (J_LEFT | J_RIGHT | J_UP | J_DOWN);
    if (hr_controls.tap_left) --hr_controls.tap_left;
    if (!(pressed & direction) || !(abilities & ABILITY_DASH)) return 0;
    if (hr_controls.tap_left && direction == hr_controls.tap_dir) {
        hr_controls.tap_left = 0;
        return 1;
    }
    hr_controls.tap_dir = direction;
    hr_controls.tap_left = 15;
    return 0;
}
#endif

static uint8_t can_dash(void) {
#ifdef HR_LIVE_DASH_ENABLED
    if (!HR_DASH_ENABLED) return 0;
#endif
#ifdef HR_LIVE_DASH_STATES
    if (!(HR_DASH_STATES & (on_ladder ? 4 : grounded ? 1 : 2))) return 0;
#elif HR_DASH_FROM == 1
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

#include "studio_dash.h"

static void begin_dash(void) {
    dashing = HR_DASH_TIME;
#ifdef HR_STUDIO_DASH
    if (!studio_dash()) {
        dashing = 0;
        return;
    }
#else
    hr_controls.wait_dash = HR_DASH_WAIT;
    hr_controls.dash_dir = facing;
#endif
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
#if HR_HAS_DASH_JUMP || defined(HR_LIVE_DASH_CANCEL)
#ifdef HR_LIVE_DASH_CANCEL
    uint8_t jump = HR_DASH_CANCEL & (grounded ? 1 : 2);
#else
    uint8_t jump = dashing && HR_DASH_TIME - dashing >= HR_DASH_JUMP;
#endif
    if (dashing && jump && (pressed & HR_JUMP_BUTTON)) {
        dashing = 0;
        hr_controls.grace = 1;
        hero.vx = hero.vy = 0;
        return 0;
    }
#endif
#ifdef HR_STUDIO_DASH
    if (gs_dash_pending) {
        begin_dash();
    } else if (button && !hr_controls.wait_dash && !dashing && (abilities & ABILITY_DASH) && can_dash()) {
        gs_dash_pending = facing;
    }
#else
    if (button && !hr_controls.wait_dash && !dashing && (abilities & ABILITY_DASH) && can_dash()) begin_dash();
#endif
    if (!dashing) return 0;
#if HR_DASH_SAMPLE
    hr_controls.dash_frame = 1;
#endif
    --dashing;
#ifdef HR_STUDIO_DASH
    int16_t speed = gs_dash_stride >> 1;
#else
    int16_t speed = HR_DASH;
#ifdef HR_LIVE_DASH
    if (speed > 512) speed = 512;
#endif
#endif
    hero.vx = hr_controls.dash_dir == J_LEFT ? -speed : (hr_controls.dash_dir == J_RIGHT ? speed : 0);
#if HR_HAS_DASH_GRAVITY
    if (hero.vx && HR_DASH_GRAVITY) {
#ifdef HR_STUDIO_PLATFORM_DASH
        hero.vy = HR_GRAVITY;
#else
        hero.vy = approach(hero.vy, inverted ? -HR_TERMINAL : HR_TERMINAL, HR_GRAVITY);
#endif
        return 1;
    }
#endif
    hero.vy = hr_controls.dash_dir == J_UP ? -speed : (hr_controls.dash_dir == J_DOWN ? speed : 0);
    return 1;
}
