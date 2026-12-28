#include "controls.h"
#if defined(HR_MODE_PLATFORMER) || defined(HR_MODE_CLIMB)

void HR(reset_jump)(void) BANKED {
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
        if (y < 0 || (pressed & J_A)) {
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

void HR(platform)(int8_t y, uint16_t terrain, uint16_t under) BANKED {
    int8_t sign;
    uint8_t wall = hero.hits & (HR_LEFT | HR_RIGHT);
    if ((abilities & ABILITY_INVERT) && (pressed & J_SELECT)) {
        inverted ^= 1;
        grounded = hr_controls.grace = 0;
    }
    sign = inverted ? -1 : 1;
    if ((abilities & ABILITY_LEDGE_GRAB) && ledge(y)) return;
    if (hr_controls.kick) {
        --hr_controls.kick;
        hero.vx = hr_controls.launch * HR_SPEED;
    }
    sliding = (abilities & ABILITY_SLIDE) && !grounded && wall && hero.vy * sign > 0;
    if (hero.hits & (HR_CEILING | HR_FLOOR) || (released & J_A) || in_water || hero.hurt)
        hr_controls.rising = 0;
    if (pressed & J_A) hr_controls.buffer = HR_BUFFER + 1;
    if (grounded) {
        hr_controls.grace = HR_COYOTE + 1;
        jumps = 0;
    }
    if (!(terrain & (MAT_ROPE | MAT_LADDER)))
        on_ladder = 0;
    else if (y && ((abilities & ABILITY_CLIMB) || hr_mode[stage] == CONTROL_CLIMB))
        on_ladder = 1;
    if (on_ladder && !hr_controls.buffer) {
        hero.vy = y * HR_SPEED;
        grounded = 0;
        return;
    }
    if (grounded && (under & MAT_BOUNCE)) {
        hero.vy = -(HR_JUMP + (HR_JUMP >> 1)) * sign;
        grounded = hr_controls.grace = 0;
    } else if (hr_controls.buffer &&
               (hr_controls.grace || on_ladder || in_water || (wall && (abilities & ABILITY_WALL_JUMP)) ||
                (jumps < 2 && (abilities & ABILITY_DOUBLE_JUMP)))) {
        if (wall && !hr_controls.grace && (abilities & ABILITY_WALL_JUMP)) {
            hr_controls.launch = hero.dir = (wall & HR_LEFT) ? 1 : -1;
            hero.vx = hero.dir * HR_SPEED;
            hr_controls.kick = 4;
            sliding = 0;
        }
        if (!hr_controls.grace && !jumps) jumps = 1;
        if (jumps < 2) ++jumps;
        hr_controls.buffer = hr_controls.grace = grounded = on_ladder = 0;
        hero.vy = -(in_water ? HR_JUMP / 2 : HR_JUMP) * sign;
#ifdef HR_APEX
        if (!in_water) {
            hr_controls.rising = 1;
            hero.vy = -hr_ascent[0] * sign;
        }
    } else if (hr_controls.rising) {
        if (hr_controls.rising < HR_APEX)
            hero.vy = -hr_ascent[hr_controls.rising++] * sign;
        else {
            hr_controls.rising = 0;
            hero.vy = 0;
        }
#endif
    } else {
        int16_t terminal = (in_water || sliding) ? 16 : HR_TERMINAL;
        if ((abilities & ABILITY_FLOAT) && (held & J_A)) terminal = 12;
        if ((released & J_A) && hero.vy * sign < -(HR_JUMP / 2)) hero.vy = -(HR_JUMP / 2) * sign;
        if (grounded)
            hero.vy = sign * 16;
        else
            hero.vy = approach(hero.vy, sign * terminal, HR_GRAVITY);
    }
    if (hr_controls.grace) --hr_controls.grace;
    if (hr_controls.buffer) --hr_controls.buffer;
}
#endif
