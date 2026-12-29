/* The tip of the cursor is the player's top-left world pixel. Hotspots
   use no OAM, actor slots or WRAM rectangles. */
typedef struct {
    uint8_t room, priority, kind;
    int16_t x, y, w, h;
} Target;
typedef struct {
    int16_t x, y, w, h;
} Rect;
#include "game_hotspots.h"

uint8_t pointer_focus;
static uint8_t changing;

static uint8_t bounds(const Target *target, Rect *rect) {
    if (target->room != stage) return 0;
    if (target->kind == 255) {
        rect->x = target->x;
        rect->y = target->y;
        rect->w = target->w;
        rect->h = target->h;
        return 1;
    }
    for (uint8_t i = 1; i < actor_count; ++i) {
        hr_actor_t *a = actors + i;
        if (a->kind == target->kind && a->enabled && !a->hidden) {
            rect->x = a->x + (HR_ON_SCREEN(a) ? camera_x : 0);
            rect->y = a->y + (HR_ON_SCREEN(a) ? camera_y : 0);
            rect->w = a->w;
            rect->h = a->h;
            return 1;
        }
    }
    return 0;
}

static uint8_t hit(int16_t x, int16_t y) {
    uint8_t best = 0, priority = 0;
    const Target *target = targets;
    for (uint8_t id = 1; id <= HR_HOT_COUNT; ++id, ++target) {
        Rect r;
        if (best && target->priority <= priority) continue;
        if (!bounds(target, &r) || x < r.x || y < r.y || x - r.x >= r.w || y - r.y >= r.h) continue;
        if (!hr_pointer_event(id, HR_POINT_TEST)) continue;
        best = id;
        priority = target->priority;
    }
    return best;
}

static void change(uint8_t id) {
    uint8_t previous = pointer_focus;
    if (previous == id) return;
    changing = 1;
    pointer_focus = id;
    if (previous) hr_pointer_event(previous, HR_POINT_LEAVE);
    if (id) hr_pointer_event(id, HR_POINT_ENTER);
    changing = 0;
}

void HR(enter)(void) BANKED {
    pointer_focus = 0;
    if (hr_mode[stage] == CONTROL_POINTER) hr_collisions(&hero, 0, 0);
}

void HR(leave)(void) BANKED {
    change(0);
}

static uint8_t focus_target(uint8_t id) {
    Rect r;
    if (!id || id > HR_HOT_COUNT || !bounds(targets + id - 1, &r)) return 0;
    int16_t x = r.x + (r.w >> 1), y = r.y + (r.h >> 1);
    if (x < 0 || x >= world_width || y < 0 || y >= world_height || hit(x, y) != id) return 0;
    hero.x = x;
    hero.y = y;
    change(id);
    return 1;
}

uint8_t hr_focus(uint8_t id) BANKED {
    if (changing || hr_mode[stage] != CONTROL_POINTER) return 0;
    return focus_target(id);
}

static int16_t adjust(int16_t at, int8_t input, int16_t limit) {
    const uint8_t step = (HR_SPEED + 15) >> 4;
    if (input < 0) return at <= step ? 0 : at - step;
    if (input > 0) return at >= limit - step ? limit - 1 : at + step;
    return at;
}

void hr_pointer_step(void) BANKED {
    hero.vx = hero.vy = hero.xs = hero.ys = 0;
    if (pressed & HR_POINT_KEY_CANCEL) {
        hr_consume(HR_POINT_KEY_CANCEL);
        hr_pointer_event(0, HR_POINT_CANCEL);
        return;
    }
    if (pressed & HR_POINT_KEY_CYCLE) {
        hr_consume(HR_POINT_KEY_CYCLE);
        uint8_t id = pointer_focus;
        for (uint8_t n = 0; n < HR_HOT_COUNT; ++n) {
            if (++id > HR_HOT_COUNT) id = 1;
            if (focus_target(id)) return;
        }
        change(0);
        return;
    }
    hero.x = adjust(hero.x, !!(held & J_RIGHT) - !!(held & J_LEFT), world_width);
    hero.y = adjust(hero.y, !!(held & J_DOWN) - !!(held & J_UP), world_height);
    change(hit(hero.x, hero.y));
    if ((pressed & HR_POINT_KEY_CONFIRM) && !hr_locks) {
        hr_consume(HR_POINT_KEY_CONFIRM);
        if (pointer_focus) hr_pointer_event(pointer_focus, HR_POINT_PRESS);
    }
}
