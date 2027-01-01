/* One latch selects the first matching region in this room. Coordinates
   are half-open pixel intervals and never need an actor or a sprite. */
typedef struct {
    int16_t left, top, right, bottom;
    uint8_t id, key, camera;
} hr_zone_t;

#include "game_zones.h"

uint8_t hr_zone;

static uint8_t in_zone(const hr_zone_t *zone) {
    if (zone->camera)
        return camera_x < zone->right && camera_x > zone->left - 160 &&
               camera_y < zone->bottom && camera_y > zone->top - 144;
    if (!hero.enabled || !HR_CONTACT_BODY(&hero)) return 0;
    return hero.x < zone->right && hero.x > zone->left - hero.w &&
           hero.y < zone->bottom && hero.y > zone->top - hero.h;
}

static void update_zone(void) {
#ifdef HR_TASK_GATES
    if (HR_CONTROLLER_BLOCKED) return;
#endif
#ifdef HR_LIVE_DASH_MASK
    if (HR_DASH_IGNORES(8)) return;
#endif
    uint8_t previous = hr_zone, next = 0, repeat = 0;
    uint8_t i = hr_zone_offsets[stage], end = hr_zone_offsets[stage + 1];
    const hr_zone_t *zone = hr_zones + i;
    for (; i < end; ++i, ++zone) {
        if (!in_zone(zone)) continue;
        next = zone->id;
        repeat = pressed & zone->key;
        break;
    }
    if (previous == next && !repeat) return;
    hr_zone = next;
    if (next) hr_zone_event(next, 1);
    if (previous && previous != next) hr_zone_event(previous, 0);
}
