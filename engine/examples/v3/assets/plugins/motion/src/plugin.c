uint16_t abilities = HR_ABILITIES;
uint8_t grounded, facing, jumps, inverted, carrying, dashing, on_ladder, in_water;
static uint8_t grace, buffer, wait_dash, grid_left, grid_dir, rising;

static int16_t approach(int16_t value, int16_t target, int16_t step) {
    if (target - value > step) return value + step;
    if (value - target > step) return value - step;
    return target;
}

void HR(enter)(void) BANKED {
    grounded = jumps = dashing = in_water = on_ladder = 0;
    wait_dash = grace = buffer = grid_left = rising = 0;
    carrying = 255;
    facing = hero.dir < 0 ? J_LEFT : J_RIGHT;
    inverted = HR_INVERTED;
}

#ifdef HR_MODE_GRID
static void grid(int8_t x, int8_t y) {
    if (!grid_left) {
        if (!x && !y) {
            hero.vx = hero.vy = 0;
            return;
        }
        grid_dir = x ? (x > 0 ? J_RIGHT : J_LEFT) : (y > 0 ? J_DOWN : J_UP);
        grid_left = HR_GRID;
    }
    uint8_t step = (HR_SPEED + 15) >> 4;
    if (step > grid_left) step = grid_left;
    grid_left -= step;
    facing = grid_dir;
    hero.vx = grid_dir == J_LEFT ? -(step << 4) : (grid_dir == J_RIGHT ? step << 4 : 0);
    hero.vy = grid_dir == J_UP ? -(step << 4) : (grid_dir == J_DOWN ? step << 4 : 0);
    hr_move(&hero);
    if (hero.hits) grid_left = 0;
}
#endif

#ifdef HR_HAS_CRATE
static uint8_t carry(void) {
    if (!(abilities & ABILITY_CARRY)) return 0;
    if (carrying == 255) {
        if (!(pressed & J_B)) return 0;
        hr_actor_t *a = actors + 1;
        for (uint8_t i = 1; i < HR_CAPACITY; ++i, ++a) {
            if (!a->enabled || a->role != ROLE_CRATE) continue;
            if (a->x + a->w + 2 >= hero.x && hero.x + hero.w + 2 >= a->x && a->y + a->h + 2 >= hero.y &&
                hero.y + hero.h + 2 >= a->y) {
                carrying = i;
                return 1;
            }
        }
    } else if (pressed & J_B) {
        hr_actor_t *a = &actors[carrying];
        int16_t x = hero.dir < 0 ? hero.x - a->w : hero.x + hero.w;
        if (!(hr_at(x, hero.y) & MAT_SOLID) && !(hr_at(x + a->w - 1, hero.y + a->h - 1) & MAT_SOLID)) {
            a->x = x;
            a->y = hero.y;
            carrying = 255;
        }
        return 1;
    }
    return 0;
}
#endif

#if defined(HR_MODE_PLATFORMER) || defined(HR_MODE_CLIMB)
static void platform(int8_t y, uint16_t terrain, uint16_t under) {
    int8_t sign;
    uint8_t wall = hero.hits & (HR_LEFT | HR_RIGHT);
    if ((abilities & ABILITY_INVERT) && (pressed & J_SELECT)) {
        inverted ^= 1;
        grounded = grace = 0;
    }
    sign = inverted ? -1 : 1;
    if (hero.hits & (HR_CEILING | HR_FLOOR) || (released & J_A) || in_water || hero.hurt) rising = 0;
    if (pressed & J_A) buffer = HR_BUFFER + 1;
    if (grounded) {
        grace = HR_COYOTE + 1;
        jumps = 0;
    }
    if (!(terrain & (MAT_ROPE | MAT_LADDER)))
        on_ladder = 0;
    else if (y && ((abilities & ABILITY_CLIMB) || hr_mode[stage] == CONTROL_CLIMB))
        on_ladder = 1;
    if (on_ladder && !buffer) {
        hero.vy = y * HR_SPEED;
        grounded = 0;
        return;
    }
    if (grounded && (under & MAT_BOUNCE)) {
        hero.vy = -(HR_JUMP + (HR_JUMP >> 1)) * sign;
        grounded = grace = 0;
    } else if (buffer && (grace || on_ladder || in_water || (wall && (abilities & ABILITY_WALL_JUMP)) ||
                          (jumps < 2 && (abilities & ABILITY_DOUBLE_JUMP)))) {
        if (wall && !grace && (abilities & ABILITY_WALL_JUMP))
            hero.vx = wall & HR_LEFT ? HR_SPEED : -HR_SPEED;
        if (!grace && !jumps) jumps = 1;
        if (jumps < 2) ++jumps;
        buffer = grace = grounded = on_ladder = 0;
        hero.vy = -(in_water ? HR_JUMP / 2 : HR_JUMP) * sign;
#ifdef HR_APEX
        if (!in_water) {
            rising = 1;
            hero.vy = -hr_ascent[0] * sign;
        }
    } else if (rising) {
        if (rising < HR_APEX)
            hero.vy = -hr_ascent[rising++] * sign;
        else {
            rising = 0;
            hero.vy = 0;
        }
#endif
    } else {
        int16_t terminal = in_water ? 16 : HR_TERMINAL;
        if ((abilities & ABILITY_FLOAT) && (held & J_A)) terminal = 12;
        if ((released & J_A) && hero.vy * sign < -(HR_JUMP / 2)) hero.vy = -(HR_JUMP / 2) * sign;
        if (grounded)
            hero.vy = sign * 16;
        else
            hero.vy = approach(hero.vy, sign * terminal, HR_GRAVITY);
    }
    if (grace) --grace;
    if (buffer) --buffer;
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
#ifdef HR_CLIP_DASH
    if (dashing) {
        HR_CLIP(&hero, HR_CLIP_DASH);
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

void HR(before_movement)(void) BANKED {
    uint8_t mode = hr_mode[stage];
    if (won || lost || !hero.enabled || mode == CONTROL_NONE) return;
#ifdef HR_USE_combat
    if (hero.condition == EFFECT_STUN || (hero.condition == EFFECT_SLOW && (ticks & 1))) return;
#endif
    if (hero.hurt >= 30) {
        hr_move(&hero);
        return;
    }
    int8_t x = !!(held & J_RIGHT) - !!(held & J_LEFT);
    int8_t y = !!(held & J_DOWN) - !!(held & J_UP);
    if (x) {
        facing = x < 0 ? J_LEFT : J_RIGHT;
        hero.dir = x;
    } else if (y)
        facing = y < 0 ? J_UP : J_DOWN;
#ifdef HR_MODE_GRID
    if (mode == CONTROL_GRID) {
        grid(x, y);
        pose();
        return;
    }
#endif
    uint8_t dash_button = pressed & J_B;
#ifdef HR_HAS_CRATE
    if (carry()) dash_button = 0;
#endif
    if (wait_dash) --wait_dash;
    if (dash_button && !wait_dash && !dashing && (abilities & ABILITY_DASH)) {
        dashing = HR_DASH_TIME;
        wait_dash = HR_DASH_WAIT;
    }
    uint8_t dash_step = dashing;
    if (dashing) {
        --dashing;
        rising = 0;
        hero.vx = facing == J_LEFT ? -HR_DASH : (facing == J_RIGHT ? HR_DASH : 0);
        hero.vy = facing == J_UP ? -HR_DASH : (facing == J_DOWN ? HR_DASH : 0);
    } else {
        int16_t mid = hero.x + (hero.w >> 1);
        uint16_t terrain = hr_at(mid, hero.y + (hero.h >> 1));
        uint16_t under = hr_at(mid, inverted ? hero.y - 1 : hero.y + hero.h);
        in_water = !!(terrain & MAT_WATER);
        int16_t speed = HR_SPEED;
        int16_t accel = HR_ACCEL;
        if (in_water || (terrain & MAT_MUD)) speed = (speed + 1) >> 1;
        if ((abilities & ABILITY_RUN) && (held & J_B)) speed += speed >> 1;
        if ((terrain | under) & MAT_ICE) accel = HR_FRICTION;
        if (mode == CONTROL_SWIM || mode == CONTROL_FLY || mode == CONTROL_VEHICLE) accel = HR_FRICTION;
        hero.vx = approach(hero.vx, x * speed, accel);
        if (under & MAT_LEFT) hero.vx -= 16;
        if (under & MAT_RIGHT) hero.vx += 16;
#if defined(HR_MODE_PLATFORMER) || defined(HR_MODE_CLIMB)
        if (mode == CONTROL_PLATFORMER || mode == CONTROL_CLIMB)
            platform(y, terrain, under);
        else
#endif
        {
            hero.vy = approach(hero.vy, y * speed, accel);
            if (mode == CONTROL_SWIM && !y) hero.vy = 4;
            if (mode == CONTROL_VEHICLE && (held & J_A)) hero.vx = hero.dir * speed * 2;
            if (hero.y + hero.h + (hero.vy >> 4) > world_height) {
                hero.y = world_height - hero.h;
                hero.vy = hero.ys = 0;
            }
        }
    }
    hr_move(&hero);
    if (dash_step && !dashing) hero.vx = hero.vy = hero.xs = hero.ys = 0;
    grounded = !!(hero.hits & (inverted ? HR_CEILING : HR_FLOOR));
#ifdef HR_HAS_CRATE
    if (carrying != 255) {
        actors[carrying].x = hero.x;
        actors[carrying].y = hero.y - actors[carrying].h;
    }
#endif
    pose();
}
