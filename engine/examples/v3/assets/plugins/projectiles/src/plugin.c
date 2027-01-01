/* A launch snapshots the definition index. Slot changes only affect future shots. */
#include "pose_draw.h"

#ifdef HR_FLIGHTS
#include "flight.h"
#include "impacts.h"
#endif

#ifdef HR_GROUP_CONTACTS
uint8_t hr_contact_grace;

static void touch(void) {
    if (hr_contact_grace) { --hr_contact_grace; return; }
    if (!hero.enabled || !HR_CONTACT_BODY(&hero)) return;
#if defined(HR_USE_shooter) && hrp_shooter_wall_group
    if (hr_mode[stage] == CONTROL_SHOOTER && scroll_wall) {
        hr_contact_grace = HR(grace);
        hr_impact(&hero, hrp_shooter_wall_group);
        return;
    }
#endif
    hr_actor_t *a = actors + 1;
    for (uint8_t i = 1; i < actor_count; ++i, ++a) {
        uint8_t group = hr_groups[a->kind];
        if (group == 255 || !a->awake || !a->enabled || !HR_CONTACT_BODY(a)) continue;
        if (hero.x - a->x >= a->w || a->x - hero.x >= hero.w ||
            hero.y - a->y >= a->h || a->y - hero.y >= hero.h) continue;
        hr_contact_grace = HR(grace);
        hr_impact(&hero, group);
        hr_impact(a, 0);
        return;
    }
}
#endif

void HR(enter)(void) BANKED {
#ifdef HR_GROUP_CONTACTS
    hr_contact_grace = 0;
#endif
#ifdef HR_FLIGHTS
    memset(hr_flights, 0, sizeof(hr_flights));
    flights = flight_drops = 0;
#if HR_LAUNCHERS
    memset(hr_launchers, 0, sizeof(hr_launchers));
#endif
#endif
    hr_bind_targets();
}

void HR(after_collision)(void) BANKED {
#ifdef HR_GROUP_CONTACTS
    touch();
#endif
#ifdef HR_FLIGHTS
    if (!flights) return;
    updating = 1;
    uint8_t count = flights;
    hr_flight_t *s = hr_flights;
    for (uint8_t i = 0; count && i < HR_FLIGHTS; ++i, ++s) {
        if (!s->kind || (s->kind & PENDING)) continue;
        --count;
        const projectile_t *p = SHOT_TYPE(s->kind);
        if (!s->life || !advance(s,p,i)) {
            s->kind = 0;
            --flights;
        }
    }
    updating = 0;
    /* A callback may fire another shot into any empty slot. Its first
       advance belongs to the next update, independent of allocation order. */
    if (pending) {
        for (uint8_t i = 0; i < HR_FLIGHTS; ++i) hr_flights[i].kind &= ~PENDING;
        pending = 0;
    }
#endif
}

void HR(render)(void) BANKED {
#ifdef HR_FLIGHTS
    uint8_t count = flights;
    hr_flight_t *s = hr_flights;
    for (uint8_t i = 0; count && i < HR_FLIGHTS; ++i, ++s) {
        if (!s->kind) continue;
        --count;
        const projectile_t *p = SHOT_TYPE(s->kind);
#ifdef HR_SHARED_TRACK
        uint8_t pose = poses[s->frame];
#else
        uint8_t pose = poses[p->tracks[s->dir].offset + s->frame];
#endif
        hr_draw_pose(pose, s->x - camera_x + p->ox, s->y - camera_y + p->oy, 0);
    }
#endif
}
