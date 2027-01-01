/* An axis-aligned shot visits a single interval. Compare
   once per target, preserving the first hit and the actor order on ties.
   Diagonals, parries and multipart shapes still use the pixel sweep. */
#define STRAIGHT_FLIGHT
#if defined(HR_TERRAIN_SOLID) || defined(HR_TERRAIN_BREAKABLE)
/* Query the first pixel and each subsequent tile boundary up to and
   including the first hit. Walls win a tie. A shot that hits a target
   before a breakable tile cannot destroy that tile as a side effect. */
static uint8_t travel(hr_shot_t *s, uint8_t vertical, int8_t step) {
    int16_t *position = vertical ? &s->y : &s->x;
    int16_t end = *position + step;
    *position += step < 0 ? -1 : 1;
    for (;;) {
        uint16_t material = hr_at(s->x, s->y);
#ifdef HR_TERRAIN_BREAKABLE
        if (material & MAT_BREAKABLE) {
            hr_put(s->x, s->y, 0);
            return 0;
        }
#endif
        if (material & MAT_SOLID) return 0;
        if (((*position ^ end) & ~7) == 0) break;
        *position = (*position & ~7) + (step < 0 ? -1 : 8);
    }
    *position = end;
    return 1;
}
#endif

static uint8_t straight(hr_shot_t *s, uint8_t vertical) {
    const int8_t speed = (vertical ? s->dy : s->dx) < 0 ? -s->speed : s->speed;
    const int16_t origin = vertical ? s->y : s->x;
    const int16_t lane = vertical ? s->x : s->y;
    uint8_t closest = (speed > 0 ? speed : -speed) + 1;
    hr_actor_t *target = NULL;
    hr_actor_t *a = actors;
    uint8_t count = s->target == ROLE_PLAYER ? 1 : actor_count;
    for (uint8_t i = 0; i < count; ++i, ++a) {
        if (a->role != s->target) continue;
        if (vertical ? (uint16_t)(lane - a->x) >= a->w : (uint16_t)(lane - a->y) >= a->h) continue;
        int16_t distance = (vertical ? a->y : a->x) - origin;
        int16_t size = vertical ? a->h : a->w;
        if (speed < 0) distance = 1 - size - distance;
        if (distance + size <= 1) continue;
        if (distance < 1) distance = 1;
        if (distance >= closest || !a->enabled || !a->awake || !HR_CONTACT_BODY(a)) continue;
        closest = distance;
        target = a;
    }
    int8_t step = target ? (speed > 0 ? closest : -closest) : speed;
#if defined(HR_TERRAIN_SOLID) || defined(HR_TERRAIN_BREAKABLE)
    if (!travel(s, vertical, step)) return 0;
#else
    if (vertical)
        s->y += step;
    else
        s->x += step;
#endif
    if ((uint16_t)s->x >= world_width || (uint16_t)s->y >= world_height) return 0;
    if (!target) return s->life - 1;
    HR(connect)(target, s->source, s->power);
    return 0;
}
