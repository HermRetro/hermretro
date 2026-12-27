#include "controls.h"

uint16_t abilities = HR_ABILITIES;
uint8_t grounded, facing, jumps, inverted, carrying, dashing, on_ladder, in_water;
uint8_t hanging, sliding, diving, gravity_dir, heading, thrown;
int16_t throttle;
hr_controls_t hr_controls;

void HR(enter)(void) BANKED {
    grounded = jumps = dashing = in_water = on_ladder = diving = 0;
    memset(&hr_controls, 0, sizeof(hr_controls));
    carrying = thrown = 255;
    facing = hero.dir < 0 ? J_LEFT : J_RIGHT;
    inverted = HR_INVERTED;
    gravity_dir = HR_FALL_DIRECTION;
#if defined(HR_MODE_PLATFORMER) || defined(HR_MODE_CLIMB)
    HR(reset_jump)();
#endif
#ifdef HR_MODE_VEHICLE
    HR(reset_steering)();
#endif
}
#ifdef HR_MODE_GRID
static void grid(int8_t x, int8_t y) {
    if (!hr_controls.grid_left) {
        if (hr_controls.grid_dir && !hero.hits &&
            (hr_at(hero.x + (hero.w >> 1), hero.y + (hero.h >> 1)) & MAT_ICE)) {
            x = (hr_controls.grid_dir == J_RIGHT) - (hr_controls.grid_dir == J_LEFT);
            y = (hr_controls.grid_dir == J_DOWN) - (hr_controls.grid_dir == J_UP);
        }
        if (!x && !y) {
            hero.vx = hero.vy = 0;
            return;
        }
        hr_controls.grid_dir = x ? (x > 0 ? J_RIGHT : J_LEFT) : (y > 0 ? J_DOWN : J_UP);
        facing = hr_controls.grid_dir;
        if ((!x && y > 0 && hero.y + hero.h > world_height - HR_GRID) || (!x && y < 0 && hero.y < HR_GRID)) {
            hr_controls.grid_dir = 0;
            return;
        }
        hr_controls.grid_left = HR_GRID;
    }
    uint8_t step = (HR_SPEED + 15) >> 4;
    if (step > hr_controls.grid_left) step = hr_controls.grid_left;
    hr_controls.grid_left -= step;
    facing = hr_controls.grid_dir;
    hero.vx =
        hr_controls.grid_dir == J_LEFT ? -(step << 4) : (hr_controls.grid_dir == J_RIGHT ? step << 4 : 0);
    hero.vy = hr_controls.grid_dir == J_UP ? -(step << 4) : (hr_controls.grid_dir == J_DOWN ? step << 4 : 0);
    hr_move(&hero);
    if (hero.hits) hr_controls.grid_left = 0;
}
#endif

static void pose(void) {
    hero.flip = (hero.dir < 0 ? S_FLIPX : 0) | (inverted ? S_FLIPY : 0);
#ifdef HR_CLIP_HURT
    if (hero.hurt) {
        HR_CLIP(&hero, HR_CLIP_HURT);
        return;
    }
#endif
#if defined(HR_USE_combat) && defined(HR_CLIP_ATTACK)
    if ((hero.windup || hero.cooldown || hero.active) && hero.clip == HR_CLIP_ATTACK) return;
#endif
#ifdef HR_CLIP_DASH
    if (dashing) {
        HR_CLIP(&hero, HR_CLIP_DASH);
        return;
    }
#endif
#ifdef HR_CLIP_HANG
    if (hanging) {
        HR_CLIP(&hero, HR_CLIP_HANG);
        return;
    }
#endif
#ifdef HR_CLIP_SLIDE
    if (sliding) {
        HR_CLIP(&hero, HR_CLIP_SLIDE);
        return;
    }
#endif
#ifdef HR_CLIP_CLIMB
    if (on_ladder) {
        HR_CLIP(&hero, HR_CLIP_CLIMB);
        return;
    }
#endif
#ifdef HR_CLIP_SWIM
    if (in_water) {
        HR_CLIP(&hero, HR_CLIP_SWIM);
        return;
    }
#endif
#ifdef HR_CLIP_JUMP
    if (hero.vy < 0) {
        HR_CLIP(&hero, HR_CLIP_JUMP);
        return;
    }
#endif
#ifdef HR_CLIP_FALL
    if (hero.vy > 0) {
        HR_CLIP(&hero, HR_CLIP_FALL);
        return;
    }
#endif
#ifdef HR_CLIP_RUN
    if (hero.vx || hero.vy) {
        HR_CLIP(&hero, HR_CLIP_RUN);
        return;
    }
#endif
#ifdef HR_CLIP_IDLE
    HR_CLIP(&hero, HR_CLIP_IDLE);
#endif
}

static void steer(uint8_t mode, int8_t x, int8_t y, uint16_t terrain, uint16_t under) {
    in_water = !!(terrain & MAT_WATER);
#ifdef HR_MODE_VEHICLE
    if (mode == CONTROL_VEHICLE) {
        HR(steer)(x, terrain);
        return;
    }
#endif
#ifdef HR_MODE_GRAVITY
    if (mode == CONTROL_GRAVITY) {
        HR(attract)(x, y);
        return;
    }
#endif
    int16_t speed = HR_SPEED, accel = HR_ACCEL;
    if ((in_water && mode != CONTROL_SWIM) || (terrain & MAT_MUD)) speed = (speed + 1) >> 1;
    if ((abilities & ABILITY_RUN) && (held & J_B)) speed += speed >> 1;
    if (((terrain | under) & MAT_ICE) || mode == CONTROL_SWIM || mode == CONTROL_FLY) accel = HR_FRICTION;
    hero.vx = approach(hero.vx, x * speed, accel);
    if ((under | terrain) & MAT_LEFT) hero.vx -= 16;
    if ((under | terrain) & MAT_RIGHT) hero.vx += 16;
#if defined(HR_MODE_PLATFORMER) || defined(HR_MODE_CLIMB)
    if (mode == CONTROL_PLATFORMER || mode == CONTROL_CLIMB) {
        HR(platform)(y, terrain, under);
        return;
    }
#endif
    hero.vy = approach(hero.vy, y * speed, accel);
#ifdef HR_MODE_SWIM
    if (mode == CONTROL_SWIM) {
        diving = (abilities & ABILITY_DIVE) && (held & J_A);
        if (diving)
            hero.vy = speed + (speed >> 1);
        else if (!y)
            hero.vy = approach(hero.vy, -6, 2);
    }
#endif
}

static void free_move(uint8_t mode, int8_t x, int8_t y) {
    int16_t mid = hero.x + (hero.w >> 1);
    /* The mask includes tiles a script can insert later, even if no room
       starts with them. Plain floors only need the body collision queries. */
    uint16_t terrain = 0, under = 0;
#if HR_TERRAIN_MASK & (MAT_WATER | MAT_ICE | MAT_LEFT | MAT_RIGHT | MAT_MUD | MAT_ROPE | MAT_LADDER)
    terrain = hr_at(mid, hero.y + (hero.h >> 1));
#endif
#if HR_TERRAIN_MASK & (MAT_ICE | MAT_LEFT | MAT_RIGHT | MAT_BOUNCE)
    under = hr_at(mid, inverted ? hero.y - 1 : hero.y + hero.h);
#endif
    (void)mid;
    steer(mode, x, y, terrain, under);
}

static uint8_t dash(uint8_t button) {
    if (hr_controls.wait_dash) --hr_controls.wait_dash;
    if (button && !hr_controls.wait_dash && !dashing && (abilities & ABILITY_DASH)) {
        dashing = HR_DASH_TIME;
        hr_controls.wait_dash = HR_DASH_WAIT;
        hr_controls.dash_dir = facing;
#if defined(HR_MODE_PLATFORMER) || defined(HR_MODE_CLIMB)
        HR(reset_jump)();
#endif
    }
    if (!dashing) return 0;
    --dashing;
    hero.vx = hr_controls.dash_dir == J_LEFT ? -HR_DASH : (hr_controls.dash_dir == J_RIGHT ? HR_DASH : 0);
    hero.vy = hr_controls.dash_dir == J_UP ? -HR_DASH : (hr_controls.dash_dir == J_DOWN ? HR_DASH : 0);
    return 1;
}

void HR(before_movement)(void) BANKED {
    uint8_t mode = hr_mode[stage];
    if (won || lost || !hero.enabled || mode == CONTROL_NONE) return;
#ifdef HR_USE_combat
    if (hero.condition == EFFECT_STUN || (hero.condition == EFFECT_SLOW && (updates & 1))) return;
#endif
    if (hero.hurt >= 30) {
        hr_move(&hero);
        return;
    }
    int8_t x = !!(held & J_RIGHT) - !!(held & J_LEFT);
    int8_t y = !!(held & J_DOWN) - !!(held & J_UP);
#if HR_DIRECTIONS == 4
    if (x && mode == CONTROL_TOPDOWN) y = 0;
#endif
    if (x) {
        facing = x < 0 ? J_LEFT : J_RIGHT;
        hero.dir = x;
    } else if (y)
        facing = y < 0 ? J_UP : J_DOWN;
    uint8_t button = pressed & J_B;
#ifdef HR_HAS_CRATE
    if (HR(interact)(x, y)) button = 0;
#endif
#ifdef HR_MODE_GRID
    if (mode == CONTROL_GRID)
        grid(x, y);
    else
#endif
    {
        uint8_t dash_step = dash(button);
        if (!dash_step) free_move(mode, x, y);
        hr_move(&hero);
        if (dash_step && !dashing) hero.vx = hero.vy = hero.xs = hero.ys = 0;
        if (mode != CONTROL_PLATFORMER && mode != CONTROL_CLIMB && hero.y > world_height - hero.h) {
            hero.y = world_height - hero.h;
            hero.vy = hero.ys = 0;
            hero.hits |= HR_FLOOR;
        }
        grounded = !!(hero.hits & (inverted ? HR_CEILING : HR_FLOOR));
        if (mode == CONTROL_GRAVITY) {
            uint8_t surface = gravity_dir == J_LEFT    ? HR_LEFT
                              : gravity_dir == J_RIGHT ? HR_RIGHT
                              : gravity_dir == J_UP    ? HR_CEILING
                                                       : HR_FLOOR;
            grounded = !!(hero.hits & surface);
        }
    }
#ifdef HR_HAS_CRATE
    HR(objects)();
#endif
    pose();
}
