#include "controls.h"
#include "handling.h"
#ifdef HR_MOTION_EVENTS
#include "states.h"
#endif
#ifdef HR_PLAYER_VARIANTS
#include "game_fields.h"
#endif

uint16_t abilities = HR_ABILITIES;
uint8_t grounded, facing, jumps, inverted, carrying, dashing, on_ladder, in_water;
uint8_t hanging, sliding, diving, gravity_dir, heading, thrown;
int16_t throttle;
hr_controls_t hr_controls;

void HR(enter)(void) BANKED {
    grounded = jumps = dashing = in_water = on_ladder = diving = 0;
#ifdef HR_MOTION_EVENTS
    reset_states();
#endif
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
    if (hr_arrival_face) {
        facing = hr_arrival_face & 15;
        heading = hr_arrival_face >> 4;
        if (facing == J_LEFT || facing == J_RIGHT) hero.dir = facing == J_LEFT ? -1 : 1;
        hr_arrival_face = 0;
    }
#if defined(HR_USE_shooter) && hrp_shooter_follow_arrival
    else if (hr_mode[stage] == CONTROL_SHOOTER) facing = HR_SCROLL_FACING;
#endif
}
#ifdef HR_MODE_GRID
#include "grid.h"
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
#ifdef HR_CLIP_FLOAT
    if (hr_controls.floating) {
        HR_CLIP(&hero, HR_CLIP_FLOAT);
        return;
    }
#endif
#if HR_HAS_PUSH_DELAY && defined(HR_CLIP_PUSH)
    if (hr_controls.push_held) {
        HR_CLIP(&hero, HR_CLIP_PUSH);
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
    int16_t speed = HR_SPEED;
#if HR_HAS_RUN_TOP
    if (hr_controls.running) speed = HR_RUN_TOP;
#endif
#ifdef HR_STUDIO_ADVENTURE_RUN
    if (mode == CONTROL_TOPDOWN) {
        /* Releasing run lowers the limit before per-axis deceleration. */
        hero.vx = hero.vx > speed ? speed : (hero.vx < -speed ? -speed : hero.vx);
        hero.vy = hero.vy > speed ? speed : (hero.vy < -speed ? -speed : hero.vy);
    }
#endif
    int16_t accel = HR_ACCEL;
    uint8_t air = (mode == CONTROL_PLATFORMER || mode == CONTROL_CLIMB) && !grounded;
    if ((in_water && mode != CONTROL_SWIM) || (terrain & MAT_MUD)) speed = (speed + 1) >> 1;
#if !HR_HAS_RUN_TOP
    if (hr_controls.running) speed += speed >> 1;
#endif
#if HR_NORMALIZE_DIAGONAL
    if (mode == CONTROL_TOPDOWN && x && y) speed = (speed >> 1) + (speed >> 2);
#endif
    if (((terrain | under) & MAT_ICE) || mode == CONTROL_SWIM || mode == CONTROL_FLY) accel = HR_FRICTION;
    hero.vx = accelerate(hero.vx, x, speed, accel, air);
    if ((under | terrain) & MAT_LEFT) hero.vx -= 16;
    if ((under | terrain) & MAT_RIGHT) hero.vx += 16;
#if defined(HR_MODE_PLATFORMER) || defined(HR_MODE_CLIMB)
    if (mode == CONTROL_PLATFORMER || mode == CONTROL_CLIMB) {
        HR(platform)(y, terrain, under);
        return;
    }
#endif
    hero.vy = accelerate(hero.vy, y, speed, accel, 0);
#ifdef HR_MODE_SWIM
    if (mode == CONTROL_SWIM) {
        diving = (abilities & ABILITY_DIVE) && (held & HR_DIVE_BUTTON);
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
    if (HR_WORLD_BODY(&hero)) terrain = hr_at(mid, hero.y + (hero.h >> 1));
#endif
#if HR_TERRAIN_MASK & (MAT_ICE | MAT_LEFT | MAT_RIGHT | MAT_BOUNCE | MAT_LEDGE)
    if (HR_WORLD_BODY(&hero)) under = hr_at(mid, inverted ? hero.y - 1 : hero.y + hero.h);
#endif
    (void)mid;
    steer(mode, x, y, terrain, under);
}

void HR(before_movement)(void) BANKED {
    uint8_t mode = hr_mode[stage];
#if HR_TASK_WALKS
    if (HR_TASK_DRIVES(0)) {
#ifdef HR_CLIP_RUN
        if (hr_actor_task[0]) HR_CLIP(&hero, HR_CLIP_RUN);
        else pose();
#endif
        return;
    }
#endif
#ifdef HR_TASK_GATES
    if (HR_CONTROLLER_BLOCKED) return;
#endif
    if (won || lost || !hero.enabled || mode == CONTROL_NONE) return;
#ifdef HR_STUDIO_PLATFORM_RUN
    uint8_t was_running = hr_controls.running;
#endif
    motion_buttons();
#ifdef HR_USE_pointer
    if (mode == CONTROL_POINTER) {
        hr_pointer_step();
        return;
    }
#endif
#ifdef HR_USE_combat
    if (hero.condition == EFFECT_STUN || (hero.condition == EFFECT_SLOW && (updates & 1))) return;
#endif
#ifdef HR_MOTION_EVENTS
    hr_motion_push = 0;
    uint8_t requested = hr_motion_next;
#ifdef HR_LIVE_KNOCK_ENABLED
    if (requested == HR_MOTION_KNOCKBACK && !HR_KNOCK_ENABLED) requested = hr_motion_next = 255;
#endif
#ifdef HR_LIVE_BLANK_ENABLED
    if (requested == HR_MOTION_BLANK && !HR_BLANK_ENABLED) requested = hr_motion_next = 255;
#endif
    if (requested != 255) start_state(mode, requested);
    if (scripted_step(mode)) { pose(); return; }
#endif
    if (HR_RECOILING(&hero)) {
#ifdef HR_MOTION_EVENTS
        change_state(HR_MOTION_KNOCKBACK);
#endif
#ifdef HR_USE_shooter
        if (mode == CONTROL_SHOOTER) return;
#endif
        hr_move(&hero);
        return;
    }
#ifdef HR_USE_shooter
    if (mode == CONTROL_SHOOTER) {
        hr_shooter_step();
        pose();
        return;
    }
#endif
    int8_t x = !!(held & J_RIGHT) - !!(held & J_LEFT);
    int8_t y = !!(held & J_DOWN) - !!(held & J_UP);
    uint8_t horizontal = 1;
#if HR_AXIS_PRIORITY
    if (mode == CONTROL_TOPDOWN) horizontal = choose_horizontal(x, y);
#endif
#if HR_DIRECTIONS == 4
    if (x && y && mode == CONTROL_TOPDOWN) {
        if (horizontal) y = 0;
        else x = 0;
    }
#endif
    if (x && HR_FACING_POLICY != 2 && (horizontal || HR_FACING_POLICY)) {
        facing = x < 0 ? J_LEFT : J_RIGHT;
        hero.dir = x;
    } else if (y && !HR_FACING_POLICY)
        facing = y < 0 ? J_UP : J_DOWN;
#ifdef HR_LIVE_DASH_TAP
    uint8_t button = HR_DASH_TAP ? double_tap() : pressed & HR_DASH_BUTTON;
#elif HR_HAS_DASH_TAP
    uint8_t button = double_tap();
#else
    uint8_t button = pressed & HR_DASH_BUTTON;
#endif
    uint8_t dash_step = 0;
#ifdef HR_HAS_CRATE
    if (HR(interact)(x, y) && !HR_DASH_TAP && HR_OBJECT_BUTTON == HR_DASH_BUTTON) button = 0;
#endif
#ifdef HR_MODE_GRID
    if (mode == CONTROL_GRID)
        grid(x, y);
    else
#endif
    {
        dash_step = dash(button);
#ifdef HR_STUDIO_PLATFORM_RUN
        /* Studio spends this ground update changing state. A dash takes priority. */
        if (mode == CONTROL_PLATFORMER && grounded && !dash_step && was_running != hr_controls.running) {
            pose();
            return;
        }
#endif
#ifdef HR_RUN_STAGE
        if (mode == CONTROL_PLATFORMER) HR_RUN_STAGE = 0;
#endif
        if (!dash_step) free_move(mode, x, y);
        hr_controls.on_platform = 0;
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
#ifdef HR_MOTION_EVENTS
    if (requested == 255) change_state(observed_state(mode,dash_step));
#endif
    pose();
}
