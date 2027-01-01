#include "controls.h"

#ifdef HR_MODE_VEHICLE
/* 16 headings, clockwise. Acceleration follows the nose while tire grip
   turns velocity toward it. A low grip gives a long, controllable slide. */
static const int8_t wheel[] = {16, 15, 11, 6, 0, -6, -11, -15, -16, -15, -11, -6, 0, 6, 11, 15};

void HR(reset_steering)(void) BANKED {
    throttle = hr_controls.steering = 0;
    heading = hero.dir < 0 ? 8 : 0;
}

void HR(steer)(int8_t x, uint16_t terrain) BANKED {
    if (hero.hits) throttle = 0;
    if (!x)
        hr_controls.steering = 0;
    else if (!hr_controls.steering) {
        heading = (heading + x) & 15;
        hr_controls.steering = HR_STEERING - 1;
    } else
        --hr_controls.steering;
    uint16_t top = HR_SPEED;
    if (terrain & MAT_MUD) top >>= 1;
    int16_t target = (held & J_DOWN) ? -(int16_t)(top >> 1) : ((held & (J_A | J_UP)) ? top : 0);
    uint8_t braking = held & J_B;
    if (braking) target = 0;
    throttle = approach(throttle, target, braking ? HR_FRICTION * 3 : target ? HR_ACCEL : HR_FRICTION);
    int16_t grip = terrain & MAT_ICE ? 2 : (braking && x ? 3 : HR_GRIP);
#if HR_FAST_GRIP
    if (!braking && throttle > HR_SPEED * 3 / 4 && grip > HR_FAST_GRIP) grip = HR_FAST_GRIP;
#endif
    hero.vx = approach(hero.vx, (throttle * wheel[heading]) >> 4, grip);
    hero.vy = approach(hero.vy, (throttle * wheel[(heading - 4) & 15]) >> 4, grip);
    if (hero.vx) hero.dir = hero.vx < 0 ? -1 : 1;
    facing = heading <= 2 || heading >= 14 ? J_RIGHT : heading < 6 ? J_DOWN : heading <= 10 ? J_LEFT : J_UP;
}
#endif

#ifdef HR_MODE_GRAVITY
void HR(attract)(int8_t x, int8_t y) BANKED {
    if ((abilities & ABILITY_INVERT) && (pressed & HR_INVERT_BUTTON)) {
        gravity_dir = gravity_dir == J_DOWN   ? J_LEFT
                      : gravity_dir == J_LEFT ? J_UP
                      : gravity_dir == J_UP   ? J_RIGHT
                                              : J_DOWN;
        grounded = 0;
    }
    uint8_t horizontal = gravity_dir == J_LEFT || gravity_dir == J_RIGHT;
    int8_t sign = gravity_dir == J_LEFT || gravity_dir == J_UP ? -1 : 1;
    int16_t normal = horizontal ? hero.vx : hero.vy;
    if (grounded && (pressed & HR_JUMP_BUTTON))
        normal = -sign * HR_JUMP;
    else if (grounded)
        normal = sign * 16;
    else
        normal = approach(normal, sign * HR_TERMINAL, HR_GRAVITY);
    hero.vx = horizontal ? normal : approach(hero.vx, x * HR_SPEED, HR_ACCEL);
    hero.vy = horizontal ? approach(hero.vy, y * HR_SPEED, HR_ACCEL) : normal;
}
#endif
