#include "controls.h"
#if defined(HR_MODE_PLATFORMER) || defined(HR_MODE_CLIMB)
#include "studio_jump.h"

void HR(reset_jump)(void) BANKED {
#ifdef HR_STUDIO_PLATFORM
    gs_jump_phase = STUDIO_JUMP_NONE;
#ifdef HR_STUDIO_WALL_JUMP
    gs_wall_grace = 0;
#endif
#endif
    hr_controls.hold_left = 0;
    hr_controls.grace = hr_controls.buffer = hr_controls.rising = hr_controls.kick = hanging = sliding = 0;
}

static uint8_t ledge(int8_t y) {
    if (!HR_WORLD_BODY(&hero)) {
        hanging = 0;
        return 0;
    }
    /* A catch needs a free pocket above a solid, vertical edge. */
    if (hanging) {
        if (y > 0 || hero.hurt) {
            hanging = 0;
            return 0;
        }
        if (y < 0 || (pressed & HR_JUMP_BUTTON)) {
            int16_t x = hero.x + hr_controls.lip * hero.w;
            if (hr_clear(&hero, x, hero.y - hero.h)) {
                hero.x = x;
                hero.y -= hero.h;
                hanging = 0;
                grounded = 1;
                hr_controls.grace = HR_COYOTE + 1;
            }
        }
        hero.vx = hero.vy = hero.xs = hero.ys = 0;
        return 1;
    }
    if (grounded || inverted || y > 0 || hero.vy < 0 || !(hero.hits & (HR_LEFT | HR_RIGHT))) return 0;
    hr_controls.lip = hero.hits & HR_LEFT ? -1 : 1;
    int16_t edge = hr_controls.lip < 0 ? hero.x - 1 : hero.x + hero.w;
    int16_t top = (hero.y + 3) & ~7;
    if (top < hero.h || !(hr_at(edge, top) & MAT_SOLID)) return 0;
    if (!hr_clear(&hero, hero.x + hr_controls.lip * hero.w, top - hero.h) || !hr_clear(&hero, hero.x, top))
        return 0;
    hanging = 1;
    hero.y = top;
    hero.vx = hero.vy = hero.xs = hero.ys = 0;
    hr_controls.rising = 0;
    return 1;
}

static uint8_t ladder(int8_t y, uint16_t terrain, int8_t sign) {
    (void)sign;
    if (!(terrain & (MAT_ROPE | MAT_LADDER))) {
#if HR_CLIMB_HOP || defined(HR_CLIMB_USES_JUMP)
        if (on_ladder && y < 0) {
            on_ladder = 0;
#ifdef HR_CLIMB_USES_JUMP
            hero.vy = -sign * HR_JUMP;
#else
            hero.vy = -sign * HR_CLIMB_HOP;
#endif
            return 1;
        }
#endif
        on_ladder = 0;
    } else if (y && ((abilities & ABILITY_CLIMB) || hr_mode[stage] == CONTROL_CLIMB))
        on_ladder = 1;
    if (!on_ladder) return 0;
#if HR_CLIMB_DROP
    if (y > 0 && (held & HR_JUMP_BUTTON)) {
        on_ladder = hr_controls.grace = hr_controls.buffer = 0;
        hero.vy = sign * 16;
        return 1;
    }
#endif
#if HR_CLIMB_JUMP
    if (hr_controls.buffer) return 0;
#endif
#if !HR_CLIMB_WALK
    hero.vx = hero.xs = 0;
#endif
    hero.vy = y * (HR_CLIMB_SPEED ? HR_CLIMB_SPEED : HR_SPEED);
    grounded = hr_controls.rising = hr_controls.hold_left = hr_controls.buffer = 0;
    return 1;
}

static uint8_t launch(uint8_t wall, int8_t sign) {
    if (!hr_controls.buffer) return 0;
    uint8_t kick = wall && !hr_controls.grace && (abilities & ABILITY_WALL_JUMP);
#if HR_HAS_WALL_LIMIT
    if (hr_controls.wall_jumps >= HR_WALL_LIMIT) kick = 0;
#endif
    uint8_t extra = !hr_controls.grace && !on_ladder && !in_water && !kick;
    if (extra && (!(abilities & ABILITY_DOUBLE_JUMP) || jumps > HR_EXTRA_JUMPS)) return 0;
#ifdef HR_STUDIO_PLATFORM
    /* Studio resolves air jumps on the correct side of collision. */
    if (extra && hr_mode[stage] == CONTROL_PLATFORMER) return 0;
#endif
    if (kick) {
        hr_controls.launch = hero.dir = (wall & HR_LEFT) ? 1 : -1;
        hero.vx = hero.dir * (HR_WALL_KICK ? HR_WALL_KICK : HR_SPEED);
        hr_controls.kick = HR_WALL_FRAMES;
        if (hr_controls.wall_jumps < 255) ++hr_controls.wall_jumps;
        sliding = 0;
    }
    if (!hr_controls.grace && !jumps) jumps = 1;
    if (jumps <= HR_EXTRA_JUMPS) ++jumps;
    hr_controls.buffer = hr_controls.grace = grounded = on_ladder = 0;
    hr_controls.rising = 0;
    hr_controls.hold_left = HR_JUMP_HOLD;
#ifdef HR_STUDIO_PLATFORM
    if (hr_mode[stage] == CONTROL_PLATFORMER) {
        studio_launch();
        return 1;
    }
#endif
    int16_t power = HR_JUMP;
#if HR_HAS_EXTRA_IMPULSE
    if (extra) power = HR_EXTRA_IMPULSE;
#endif
#ifdef HR_LIVE_JUMP_REDUCTION
    if (extra && jumps > 1) {
        uint16_t loss = (uint16_t)(jumps - 1) * HR_JUMP_REDUCTION;
        power = loss < (uint16_t)power ? power - loss : 0;
    }
#endif
#if HR_HAS_RUN_BOOST
    if (hr_controls.running) power += HR_RUN_BOOST;
#endif
    hero.vy = -(in_water ? HR_JUMP / 2 : power) * sign;
#if defined(HR_APEX) && !HR_HAS_JUMP_HOLD
#if HR_HAS_EXTRA_IMPULSE || HR_HAS_RUN_BOOST
    if (power != HR_JUMP) return 1;
#endif
    if (!in_water) {
        hr_controls.rising = 1;
        hero.vy = -hr_ascent[0] * sign;
    }
#endif
    return 1;
}

static void fall(int8_t sign) {
#ifdef HR_APEX
    if (hr_controls.rising) {
        if (hr_controls.rising < HR_APEX)
            hero.vy = -hr_ascent[hr_controls.rising++] * sign;
        else {
            hr_controls.rising = 0;
            hero.vy = 0;
        }
        return;
    }
#endif
    int16_t terminal = sliding ? HR_SLIDE_SPEED : (in_water ? 16 : HR_TERMINAL);
    hr_controls.floating = !!((abilities & ABILITY_FLOAT) && (held & HR_FLOAT_BUTTON) && !grounded);
#ifdef HR_LIVE_FLOAT_ENABLED
    if (!HR_FLOAT_ENABLED) hr_controls.floating = 0;
#endif
    if (hr_controls.floating) terminal = HR_FLOAT_SPEED;
#ifdef HR_STUDIO_PLATFORM
    if (hr_mode[stage] == CONTROL_PLATFORMER) {
        studio_fall();
        return;
    }
#endif
#if HR_HAS_JUMP_HOLD
    if (hr_controls.hold_left && (held & HR_JUMP_BUTTON) && hero.vy * sign < 0) {
        --hr_controls.hold_left;
#ifdef HR_LIVE_HOLD_SPEED
        hero.vy = HR_HOLD_SPEED ? -HR_HOLD_SPEED * sign : approach(hero.vy, sign * terminal, HR_HOLD_GRAVITY);
#elif HR_HAS_HOLD_SPEED
        hero.vy = -HR_HOLD_SPEED * sign;
#else
        hero.vy = approach(hero.vy, sign * terminal, HR_HOLD_GRAVITY);
#endif
        return;
    }
#endif
    if (released & HR_JUMP_BUTTON) {
        int16_t cut = HR_JUMP_RELEASE;
        if (hero.vy * sign < -cut) hero.vy = -cut * sign;
    }
    if (grounded) hero.vy = sign * 16;
    else hero.vy = approach(hero.vy, sign * terminal, HR_GRAVITY);
}

void HR(platform)(int8_t y, uint16_t terrain, uint16_t under) BANKED {
    uint8_t wall = hero.hits & (HR_LEFT | HR_RIGHT);
    if ((abilities & ABILITY_INVERT) && (pressed & HR_INVERT_BUTTON)) {
        inverted ^= 1;
        grounded = hr_controls.grace = 0;
    }
    int8_t sign = inverted ? -1 : 1;
    if ((abilities & ABILITY_LEDGE_GRAB) && ledge(y)) return;
    if (hr_controls.kick && !STUDIO_WALL_CONTROL) {
        --hr_controls.kick;
        hero.vx = hr_controls.launch * (HR_WALL_KICK ? HR_WALL_KICK : HR_SPEED);
    }
#ifdef HR_LIVE_WALL_SLIDE
    sliding = HR_WALL_SLIDE && !grounded && wall && hero.vy * sign > 0;
#else
    sliding = (abilities & ABILITY_SLIDE) && !grounded && wall && hero.vy * sign > 0;
#endif
    if (hero.hits & (HR_CEILING | HR_FLOOR) || (released & HR_JUMP_BUTTON) || in_water || hero.hurt)
        hr_controls.rising = hr_controls.hold_left = 0;
    if (pressed & HR_JUMP_BUTTON) hr_controls.buffer = HR_BUFFER + 1;
    if (grounded) {
        hr_controls.grace = HR_COYOTE + 1;
        jumps = hr_controls.wall_jumps = 0;
#if HR_DROP_JUMP
        if (hr_controls.dropping && ((under & MAT_LEDGE) || hr_controls.on_platform))
            hr_controls.grace = hr_controls.buffer = 0;
#endif
    }
    if (ladder(y, terrain, sign)) return;
#ifdef HR_STUDIO_PLATFORM
    if (hr_mode[stage] == CONTROL_PLATFORMER) {
        if (studio_prepare_jump()) return;
        wall = 0;  /* The Studio controller handles wall jumps independently. */
    }
#endif
    if (grounded && (under & MAT_BOUNCE)) {
        hero.vy = -(HR_JUMP + (HR_JUMP >> 1)) * sign;
        grounded = hr_controls.grace = 0;
    } else if (!launch(wall, sign))
        fall(sign);
    if (hr_controls.grace) --hr_controls.grace;
    if (hr_controls.buffer) --hr_controls.buffer;
}
#endif
