/* Share one 9 by 9 breadth-first search, a bounded number of expansions per frame. Store
   the first move for each visited cell instead of backtracking a full path. */
hr_search_t hr_seek;
static const int8_t offsets[] = {-9, -1, 1, 9};

/* Fixed offsets avoid division and remainder in the inner loop. */
#define STEP_ROW -32, -24, -16, -8, 0, 8, 16, 24, 32
#define STEP_COL(v) v, v, v, v, v, v, v, v, v
static const int8_t x_step[] = {STEP_ROW, STEP_ROW, STEP_ROW, STEP_ROW, STEP_ROW,
                                STEP_ROW, STEP_ROW, STEP_ROW, STEP_ROW};
static const int8_t y_step[] = {STEP_COL(-32), STEP_COL(-24), STEP_COL(-16), STEP_COL(-8), STEP_COL(0),
                                STEP_COL(8),   STEP_COL(16),  STEP_COL(24),  STEP_COL(32)};
#undef STEP_ROW
#undef STEP_COL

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
        /* Clearing the frontier and selecting a new owner has its own cost.
           Begin terrain reads on the next update, within the same budget. */
        a->state = 0;
        return;
    }
    a = &actors[hr_seek.owner];
    if (!a->enabled || !a->awake || a->ai != AI_SEEK || a->x != hr_seek.origin_x ||
        a->y != hr_seek.origin_y) {
        hr_seek.tail = 0;
        return;
    }
    for (i = 0; i < HR(expansions) && hr_seek.head < hr_seek.tail && hr_seek.nearest > 4; ++i) {
        uint8_t here = hr_seek.search[hr_seek.head++];
        for (uint8_t k = 0; k < 4; ++k) {
            uint8_t n = here + offsets[k];
            if (n >= 81 || hr_seek.first[n] || (k == 1 && x_step[here] == -32) ||
                (k == 2 && x_step[here] == 32))
                continue;
            int16_t x = hr_seek.origin_x + x_step[n];
            int16_t y = hr_seek.origin_y + y_step[n];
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
        a->target_x = hr_seek.origin_x + x_step[n];
        a->target_y = hr_seek.origin_y + y_step[n];
        a->state = 1;
    } else
        a->state = 0;
    hr_seek.tail = 0;
}
