#include "game_lights.h"

/* Switching tints passes through the original palette. A temporary flash
   leaves the requested lighting and progress of its fade untouched. */
uint8_t light_id, light_level, flash_left, light_dirty;
static uint8_t target, period, step_delay, flash_id;
#if HR_DAY_PARTS
static uint8_t part;
static uint16_t left;
#endif

void hr_set_light(uint8_t id, uint8_t every) BANKED {
    if (id > HR_LIGHTS) return;
    target = id;
    step_delay = period = every;
    if (!every) {
        light_id = id;
        light_level = id ? 8 : 0;
        light_dirty = 1;
    }
}
void hr_flash(uint8_t id, uint8_t duration) BANKED {
    if (!id || id > HR_LIGHTS || !duration) return;
    flash_id = id;
    flash_left = duration;
    light_dirty = 1;
}

void HR(init)(void) BANKED {
#if HR_DAY_PARTS
    left = durations[0];
    hr_set_light(ids[0], 0);
#endif
}
void HR(update)(void) BANKED {
#if HR_DAY_PARTS
    if (!--left) {
        if (++part == HR_DAY_PARTS) part = 0;
        left = durations[part];
        hr_set_light(ids[part], HR_DAY_INTERVAL);
    }
#endif
}

static void advance(void) {
    if (step_delay && --step_delay) return;
    step_delay = period;
    if (light_id != target && light_level) {
        if (!--light_level) light_id = 0;
    } else if (target && light_level < 8) {
        light_id = target;
        ++light_level;
    } else
        return;
    light_dirty = 1;
}

void HR(render)(void) BANKED {
    if (flash_left) {
        if (light_dirty) apply(flash_id, 8);
        light_dirty = !--flash_left;
        return;
    }
    if (period) advance();
    if (light_dirty) {
        apply(light_id, light_level);
        light_dirty = 0;
    }
}
