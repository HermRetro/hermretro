static uint16_t distance(int16_t d) {
    return d < 0 ? -d : d;
}
static int16_t approach(int16_t d, int16_t step) {
    return d < -step ? -step : d > step ? step : d;
}

/* A bounded, tile-by-tile sight test, symmetrical in all four quadrants. */
uint8_t hr_sees(hr_actor_t *a, int16_t x, int16_t y) BANKED {
    if (distance(x - a->x) > a->distance || distance(y - a->y) > a->distance) return 0;
    int16_t from_x = (a->x + (a->w >> 1)) >> 3, from_y = (a->y + (a->h >> 1)) >> 3;
    x >>= 3;
    y >>= 3;
    int16_t dx = distance(x - from_x), dy = -distance(y - from_y);
    int16_t error = dx + dy;
    int8_t sx = from_x < x ? 1 : -1, sy = from_y < y ? 1 : -1;
    while (from_x != x || from_y != y) {
        int16_t e = error + error;
        if (e >= dy) {
            error += dy;
            from_x += sx;
        }
        if (e <= dx) {
            error += dx;
            from_y += sy;
        }
        if (hr_at(from_x << 3, from_y << 3) & MAT_SOLID) return 0;
    }
    return 1;
}

void hr_noise(int16_t x, int16_t y, uint8_t radius) BANKED {
    hr_actor_t *a = actors;
    for (uint8_t i = 0; i < actor_count; ++i, ++a) {
        if (!a->enabled || a->role != ROLE_ENEMY) continue;
        if (distance(a->x - x) <= radius && distance(a->y - y) <= radius) {
            a->target_x = x;
            a->target_y = y;
            a->alert = 90;
        }
    }
}

#ifdef HR_AI_SEEK
/* Share one 9 by 9 breadth-first search, four expansions per frame. Store
   the first move for each visited cell instead of backtracking a full path. */
hr_search_t hr_seek;
static const int8_t offsets[] = {-9, -1, 1, 9};

static void navigate(void) {
    hr_actor_t *a;
    uint8_t i;
    if (!hr_seek.tail) {
        for (i = 0; i < actor_count; ++i) {
            if (++hr_seek.turn >= actor_count) hr_seek.turn = 0;
            a = &actors[hr_seek.turn];
            if (a->enabled && a->awake && a->ai == AI_SEEK && distance(hero.x - a->x) <= a->distance &&
                distance(hero.y - a->y) <= a->distance &&
                (!a->state || (a->x == a->target_x && a->y == a->target_y) || a->hits))
                break;
        }
        if (i == actor_count) return;
        hr_seek.owner = hr_seek.turn;
        memset(hr_seek.first, 0, 81);
        hr_seek.origin_x = a->x;
        hr_seek.origin_y = a->y;
        hr_seek.target_x = hero.x;
        hr_seek.target_y = hero.y;
        hr_seek.nearest =
            distance(hr_seek.target_x - hr_seek.origin_x) + distance(hr_seek.target_y - hr_seek.origin_y);
        hr_seek.search[0] = 40;
        hr_seek.first[40] = 40;
        hr_seek.head = 0;
        hr_seek.best = 40;
        hr_seek.tail = 1;
    }
    a = &actors[hr_seek.owner];
    for (i = 0; i < 4 && hr_seek.head < hr_seek.tail && hr_seek.nearest > 4; ++i) {
        uint8_t here = hr_seek.search[hr_seek.head++];
        for (uint8_t k = 0; k < 4; ++k) {
            uint8_t n = here + offsets[k];
            if (n >= 81 || hr_seek.first[n] || (k == 1 && !(here % 9)) || (k == 2 && here % 9 == 8)) continue;
            int16_t x = hr_seek.origin_x + ((int16_t)(n % 9) - 4) * 8;
            int16_t y = hr_seek.origin_y + ((int16_t)(n / 9) - 4) * 8;
            hr_seek.first[n] = 255;
            if (y >= world_height || (hr_at(x, y) & (MAT_SOLID | MAT_HURT))) continue;
            hr_seek.first[n] = here == 40 ? n + 1 : hr_seek.first[here];
            hr_seek.search[hr_seek.tail++] = n;
            uint16_t d = distance(x - hr_seek.target_x) + distance(y - hr_seek.target_y);
            if (d < hr_seek.nearest) {
                hr_seek.nearest = d;
                hr_seek.best = n;
            }
        }
    }
    if (hr_seek.head < hr_seek.tail && hr_seek.nearest > 4) return;
    if (hr_seek.best != 40) {
        uint8_t n = hr_seek.first[hr_seek.best] - 1;
        a->target_x = hr_seek.origin_x + ((int16_t)(n % 9) - 4) * 8;
        a->target_y = hr_seek.origin_y + ((int16_t)(n / 9) - 4) * 8;
        a->state = 1;
    } else
        a->state = 0;
    hr_seek.tail = 0;
}
#endif

void HR(enter)(void) BANKED {
#ifdef HR_AI_SEEK
    hr_seek.turn = hr_seek.tail = 0;
#endif
}

#if defined(HR_AI_ORBIT) || defined(HR_AI_FORMATION)
static const int8_t wave[] = {0, 6,  12,  18,  23,  27,  30,  31,  32,  31,  30,  27,  23,  18,  12,  6,
                              0, -6, -12, -18, -23, -27, -30, -31, -32, -31, -30, -27, -23, -18, -12, -6};
static int16_t offset(uint8_t time, uint8_t scale) {
    return (wave[time & 31] * (int16_t)scale) >> 5;
}
#endif

static void act(hr_actor_t *a) {
    int16_t dx = 0, dy = 0;
    int16_t speed = a->speed;
    if (a->alert) --a->alert;
#ifdef HR_USE_combat
    if (a->condition == EFFECT_STUN || (a->condition == EFFECT_SLOW && (updates & 1))) return;
#endif
    if (a->hurt >= 30) {
        hr_move(a);
        return;
    }
    if (++a->timer < a->delay) return;
    a->timer = 0;
    switch (a->ai) {
    case AI_PATROL:
    case AI_VERTICAL: {
        uint8_t vertical = a->ai == AI_VERTICAL;
        int16_t position = vertical ? a->y - a->start_y : a->x - a->start_x;
        if (a->hits || (a->dir > 0 ? position >= a->distance : position <= -(int16_t)a->distance))
            a->dir = -a->dir;
        int16_t step = approach(a->dir * (int16_t)a->distance - position, speed);
        if (vertical)
            dy = step;
        else
            dx = step;
        break;
    }
#ifdef HR_AI_ORBIT
    case AI_ORBIT:
        ++a->state;
        dx = a->start_x + offset(a->state, a->distance) - a->x;
        dy = a->start_y + offset(a->state + 8, a->distance) - a->y;
        break;
#endif
#ifdef HR_AI_FORMATION
    case AI_FORMATION:
        dx = a->start_x + offset(updates >> 2, a->distance) - a->x;
        dy = a->start_y + offset((updates >> 2) + 8, a->distance >> 2) - a->y;
        break;
#endif
#ifdef HR_AI_WANDER
    case AI_WANDER:
        if (a->hits || !a->state || (a->x == a->target_x && a->y == a->target_y)) {
            a->target_x = a->start_x + (int16_t)hr_random(a->distance) - (a->distance >> 1);
            a->target_y = a->start_y + (int16_t)hr_random(a->distance) - (a->distance >> 1);
            a->state = 1;
        }
        dx = a->target_x - a->x;
        dy = a->target_y - a->y;
        break;
#endif
#ifdef HR_AI_PATH
    case AI_PATH:
        hr_path(a);
        dx = a->target_x - a->x;
        dy = a->target_y - a->y;
        break;
#endif
#ifdef HR_PLAYER
#ifdef HR_AI_SEEK
    case AI_SEEK:
        if (!a->state) return;
        dx = a->target_x - a->x;
        dy = a->target_y - a->y;
        break;
#endif
#ifdef HR_AI_TURRET
    case AI_TURRET:
        a->dir = hero.x < a->x ? -1 : 1;
        a->flip = a->dir < 0 ? S_FLIPX : 0;
        return;
#endif
#ifdef HR_AI_BOSS
    case AI_BOSS:
        a->phase = 0;
        if (a->health <= a->max_health / 3)
            a->phase = 2;
        else if (a->health <= a->max_health / 2)
            a->phase = 1;
        speed += a->phase;
        dx = hero.x - a->x;
        dy = a->phase ? hero.y - a->y : 0;
        break;
#endif
#ifdef HR_AI_FOLLOW
    case AI_FOLLOW:
        dx = hero.x - a->x;
        dy = hero.y - a->y;
        if (distance(dx) + distance(dy) <= a->distance) return;
        break;
#endif
#if defined(HR_AI_CHASE) || defined(HR_AI_FLEE)
    case AI_CHASE:
    case AI_FLEE:
        dx = hero.x - a->x;
        dy = hero.y - a->y;
        if (distance(dx) > a->distance || distance(dy) > a->distance) return;
        if (a->ai == AI_FLEE) {
            dx = -dx;
            dy = -dy;
        }
        break;
#endif
#if defined(HR_AI_AMBUSH) || defined(HR_AI_GUARD) || defined(HR_AI_INVESTIGATE)
    case AI_AMBUSH:
    case AI_GUARD:
    case AI_INVESTIGATE:
        if (hr_sees(a, hero.x, hero.y)) {
            a->target_x = hero.x;
            a->target_y = hero.y;
            a->alert = 90;
        }
        if (a->ai == AI_AMBUSH) a->hidden = !a->alert;
        if (!a->alert || (a->ai == AI_GUARD && (distance(a->target_x - a->start_x) > a->distance ||
                                                distance(a->target_y - a->start_y) > a->distance))) {
            a->target_x = a->start_x;
            a->target_y = a->start_y;
        }
        dx = a->target_x - a->x;
        dy = a->target_y - a->y;
        break;
#endif
#endif
    default:
        return;
    }
    dx = approach(dx, speed);
    dy = approach(dy, speed);
    if (dx) {
        a->dir = dx < 0 ? -1 : 1;
        a->flip = dx < 0 ? S_FLIPX : 0;
    }
    if (a->y + dy + a->h > world_height) dy = world_height - a->h - a->y;
#ifdef HR_PLAYER
    int16_t x = a->x, y = a->y;
    uint8_t ride = a->role == ROLE_PLATFORM && hero.y + hero.h == y && hero.x < x + a->w &&
                   hero.x + hero.w > x && !(held & J_DOWN);
#endif
    a->hits = hr_slide(a, dx, dy);
#ifdef HR_PLAYER
    if (ride) hr_slide(&hero, a->x - x, a->y - y);
#endif
}

void HR(update)(void) BANKED {
    if (won || lost) return;
#ifdef HR_AI_SEEK
    navigate();
#endif
    hr_actor_t *a = actors;
    for (uint8_t i = 0; i < actor_count; ++i, ++a) {
        if (a->enabled && a->awake && a->ai != AI_STILL) act(a);
    }
}
