/* Reject actors outside the swept box before visiting pixels along the ray.
   Overlapping candidates are resolved by distance, then placement order. */
static uint8_t inside(hr_actor_t *a, const projectile_t *p, int16_t x, int16_t y) {
#ifdef HR_CUSTOM_HITS
    return hr_intersects(a, x, y, p->w, p->h);
#else
    return x - a->x < a->w && a->x - x < p->w && y - a->y < a->h && a->y - y < p->h;
#endif
}

static uint8_t first_hit(hr_actor_t *a, const projectile_t *p, int16_t x, int16_t y,
                         int8_t dx, int8_t dy, uint8_t limit) {
    uint8_t mx = dx < 0 ? -dx : dx, my = dy < 0 ? -dy : dy;
    uint8_t steps = mx > my ? mx : my;
    uint8_t sx = steps >> 1, sy = sx;
    for (uint8_t k = 0; k <= steps && k < limit; ++k) {
        if (inside(a,p,x,y)) return k;
        sx += mx;
        sy += my;
        if (sx >= steps) { sx -= steps; x += dx < 0 ? -1 : 1; }
        if (sy >= steps) { sy -= steps; y += dy < 0 ? -1 : 1; }
    }
    return 255;
}

static uint8_t impact(hr_flight_t *s, const projectile_t *p, int8_t dx, int8_t dy) {
    int16_t x = s->x - dx + p->left, y = s->y - dy + p->top;
    int16_t left = dx < 0 ? x + dx : x, right = (dx > 0 ? x + dx : x) + p->w;
    int16_t top = dy < 0 ? y + dy : y, bottom = (dy > 0 ? y + dy : y) + p->h;
    uint8_t nearest = 255;
    hr_actor_t *receiver = NULL;
    hr_actor_t *a = actors;
    for (uint8_t i = 0; i < actor_count; ++i, ++a) {
        uint8_t group = hr_groups[a->kind];
#if HR_FLIGHT_CONTACTS
        /* Clear stale contacts even for a target that left the group,
           moved away or became inactive since the previous check. */
        uint8_t *touching = &s->touching[i >> 3];
        uint8_t bit = hr_group_bits[i & 7];
        uint8_t previous = *touching & bit;
        *touching &= ~bit;
#endif
        if (group > 7 || !(p->mask & hr_group_bits[group])) continue;
        if (a->x >= right || a->y >= bottom || left - a->x >= a->w || top - a->y >= a->h) continue;
        if (!a->enabled || !a->awake || !HR_CONTACT_BODY(a)) continue;
        /* For a stationary rectangle the swept box is already exact. */
#ifdef HR_CUSTOM_HITS
        uint8_t distance = first_hit(a,p,x,y,dx,dy,nearest);
#else
        uint8_t distance = (dx || dy) ? first_hit(a,p,x,y,dx,dy,nearest) : 0;
#endif
        if (distance == 255) continue;
        if (p->pierce) {
#if HR_FLIGHT_CONTACTS
            if (p->pierce == 1) {
                if (inside(a,p,x+dx,y+dy)) *touching |= bit;
                if (previous && !distance) continue;
            }
#endif
            hr_impact(a,p->group);
        } else {
            nearest = distance;
            receiver = a;
            if (!distance) break;
        }
    }
    if (!receiver) return 0;
    hr_impact(receiver,p->group);
    return 1;
}

static inline uint8_t next_frame(hr_flight_t *s, const projectile_t *p) {
#ifdef HR_SYNC_SHOTS
    /* Studio checks projectile masks even at 255, so they advance when
       the low byte of the scene clock wraps. */
    if (p->flags & SHOT_SYNC) return !(hr_clip_tick & p->period);
#endif
    if (!p->period || ++s->clock != p->period) return 0;
    s->clock = 0;
    return 1;
}

static uint8_t advance(hr_flight_t *s, const projectile_t *p, uint8_t slot) {
    int8_t dx = 0, dy = 0;
    if (s->dx || s->dy) {
        int16_t x = s->fx + s->dx, y = s->fy + s->dy;
        s->fx = x & 15;
        s->fy = y & 15;
        dx = x >> 4;
        dy = y >> 4;
        s->x += dx;
        s->y += dy;
    }
    uint8_t outside = (uint16_t)(s->x - camera_x + 16) >= 192u ||
                      (uint16_t)(s->y - camera_y + 16) >= 176u;
#if HR_IMPACT_SPREAD > 1
    /* Stable slots keep a shot's phase when another shot expires. Speed is
       under 16 px/update, so four updates fit in signed bytes on each axis. */
    s->travel_x += dx;
    s->travel_y += dy;
    if (outside || s->life == 1 || !((updates + slot) & (HR_IMPACT_SPREAD - 1))) {
        if (p->mask && impact(s,p,s->travel_x,s->travel_y)) return 0;
        s->travel_x = s->travel_y = 0;
    }
#else
    (void)slot;
    if (p->mask && impact(s,p,dx,dy)) return 0;
#endif
    if (outside) return 0;
    --s->life;
    if (next_frame(s,p)) {
        if (s->frame + 1 < p->tracks[s->dir].count) ++s->frame;
        else if (p->flags & SHOT_LOOP) s->frame = 0;
    }
    return 1;
}
