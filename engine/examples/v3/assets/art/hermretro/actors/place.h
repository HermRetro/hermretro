/* Compiled beside each bank of placements. A group of zero initializes the
   room. Other calls revive at most one disabled slot in the selected wave. */
static uint8_t hr_place_rows(const hr_spawn_t *rows, uint16_t base, uint8_t count, uint8_t group) {
#ifdef HR_USE_waves
    if (!group) actor_count = count;
#else
    (void)group;
    actor_count = count;
#endif
    for (uint8_t i = 0; i < count; ++i) {
        hr_actor_t *a = &actors[i];
        const hr_spawn_t *s = rows + i;
#ifdef HR_USE_waves
        if (group) {
            if (a->wave != group || a->enabled) continue;
#if HR_FLIGHT_CONTACTS
            hr_forget_target(i);
#endif
            memset(a, 0, sizeof(*a));
        }
        a->wave = s->wave;
#endif
        a->id = base + i;
        /* Persistence is the low bit. Placement flags share the ROM byte. */
        a->persistent = s->flags & 1;
#ifdef HR_ACTOR_SURFACES
        a->surface = (s->flags >> 1) & 15u;
#endif
#if defined(HR_NAMED_SLOT) || defined(HR_KEEP_AWAKE)
        /* Bits 1..4 are initial surface flags, not runtime collision latches. */
        a->ignore = s->flags & 0xe0u;
#endif
#ifdef HR_PINNED
        if (HR_ON_SCREEN(a)) a->ignore |= HR_IGNORE_WORLD | HR_IGNORE_ACTORS;
#endif
        if (a->persistent && (collected[a->id >> 3] & (1u << (a->id & 7)))) continue;
        a->kind = s->kind;
#ifdef HR_USE_waves
        if (!group && s->wave) continue;
        if (group) {
            a->awake = 1;
#ifdef HR_USE_contact
            a->old_x = s->x;
            a->old_y = s->y;
#endif
        }
#endif
        a->enabled = 1;
        a->x = a->start_x = s->x;
        a->y = a->start_y = s->y;
        a->role = s->role;
        a->ai = s->ai;
#ifdef HR_REACTIONS
        a->base_ai = s->ai;
#endif
        a->pose = s->pose;
        a->w = s->w;
        a->h = s->h;
        a->health = a->max_health = s->health;
        a->damage = s->damage;
        a->speed = s->speed;
        a->distance = s->distance;
        a->delay = s->delay;
        a->dir = s->dir;
#ifdef HR_HAS_IDLE
        hr_start_clip(a);
#endif
#ifdef HR_USE_waves
        if (group) return 1;
#endif
    }
    return 0;
}
