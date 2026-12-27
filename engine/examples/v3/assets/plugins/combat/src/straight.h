/* In open terrain an axis-aligned shot visits a single interval. Compare
   once per target, preserving the first hit and the actor order on ties.
   Diagonals, parries and multipart shapes still use the pixel sweep. */
#define STRAIGHT_FLIGHT
static uint8_t straight(hr_shot_t *s, uint8_t vertical) {
    const int8_t speed = (vertical ? s->dy : s->dx) < 0 ? -s->speed : s->speed;
    const int16_t origin = vertical ? s->y : s->x;
    uint8_t closest = (speed > 0 ? speed : -speed) + 1;
    hr_actor_t *target = NULL;
    hr_actor_t *a = actors;
    uint8_t count = s->target == ROLE_PLAYER ? 1 : actor_count;
    for (uint8_t i = 0; i < count; ++i, ++a) {
        if (a->role != s->target || !a->enabled || !a->awake) continue;
        if (vertical ? (uint16_t)(s->x - a->x) >= a->w : (uint16_t)(s->y - a->y) >= a->h) continue;
        int16_t distance = (vertical ? a->y : a->x) - origin;
        int16_t size = vertical ? a->h : a->w;
        if (speed < 0) distance = 1 - size - distance;
        if (distance + size <= 1) continue;
        if (distance < 1) distance = 1;
        if (distance >= closest) continue;
        closest = distance;
        target = a;
    }
    int8_t step = target ? (speed > 0 ? closest : -closest) : speed;
    if (vertical)
        s->y += step;
    else
        s->x += step;
    if ((uint16_t)s->x >= world_width || (uint16_t)s->y >= world_height) return 0;
    if (!target) return s->life - 1;
    HR(connect)(target, s->source, s->power);
    return 0;
}
