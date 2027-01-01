uint8_t puzzle_waiting, puzzle_refused;
#if HR_TIMERS
uint8_t hr_puzzle_on[HR_TIMERS], hr_puzzle_off[HR_TIMERS];

/* A short false start never arms the release delay. */
uint8_t hr_debounce(uint8_t id, uint8_t on, uint8_t delay, uint8_t hold) BANKED {
    if (id >= HR_TIMERS) return 0;
    if (on) {
        if (hr_puzzle_on[id] < delay)
            ++hr_puzzle_on[id];
        else {
            hr_puzzle_off[id] = hold;
            return 1;
        }
    } else
        hr_puzzle_on[id] = 0;
    if (!hr_puzzle_off[id]) return 0;
    --hr_puzzle_off[id];
    return 1;
}
#endif

void HR(enter)(void) BANKED {
    puzzle_waiting = puzzle_refused = 0;
#if HR_GATES
    hr_sync_gates();
#endif
#if HR_TIMERS
    memset(hr_puzzle_on, 0, sizeof(hr_puzzle_on));
    memset(hr_puzzle_off, 0, sizeof(hr_puzzle_off));
#endif
}

#if HR_PLATES
uint8_t hr_weight(int16_t x, int16_t y, uint16_t roles) BANKED {
    uint8_t count = 0;
    const hr_actor_t *a = actors;
    for (uint8_t i = 0; i < actor_count; ++i, ++a) {
        if (!a->enabled || a->hidden || !HR_CONTACT_BODY(a) ||
            a->role >= 16 || !(roles & (1u << a->role))) continue;
#ifdef HR_PLAYER
        if (i == carrying || i == thrown) continue;
#endif
        if ((uint16_t)(a->x - x + (a->w >> 1)) < 8 && (uint16_t)(a->y - y + (a->h >> 1)) < 8) ++count;
    }
    return count;
}
#endif

#if HR_SWITCHES
uint8_t hr_near_switch(int16_t x, int16_t y, uint8_t reach) BANKED {
    int16_t dx = hero.x + (hero.w >> 1) - x;
    int16_t dy = hero.y + (hero.h >> 1) - y;
    return hero.enabled && !hero.hidden && HR_CONTACT_BODY(&hero) &&
           (uint16_t)(dx < 0 ? -dx : dx) + (uint16_t)(dy < 0 ? -dy : dy) <= reach;
}
#endif

#if HR_GATES
uint8_t hr_obstructed(int16_t x, int16_t y, uint8_t w, uint8_t h) BANKED {
#ifdef HR_USE_actors
    const hr_actor_t *a = actors;
    for (uint8_t i = 0; i < actor_count; ++i, ++a) {
        if (!a->enabled || a->hidden || !HR_WORLD_BODY(a) ||
            a->role == ROLE_TRIGGER || a->role == ROLE_DOOR ||
            a->role == ROLE_PICKUP || a->role == ROLE_CHECKPOINT)
            continue;
        if (a->x < x + w && a->y < y + h && a->x + a->w > x && a->y + a->h > y) return 1;
    }
#else
    (void)x;
    (void)y;
    (void)w;
    (void)h;
#endif
    return 0;
}
#endif

void HR(after_collision)(void) BANKED {
    hr_signals();
}
