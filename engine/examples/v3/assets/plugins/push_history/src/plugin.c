#if HR_PUSH_FIELDS
#include "game_push_fields.h"
#endif

hr_push_t hr_pushes[HR(steps)];
uint8_t hr_next_push, push_depth, push_started, push_undone;
static uint8_t hr_track_push;

void HR(enter)(void) BANKED {
    hr_next_push = push_depth = push_started = push_undone = hr_track_push = 0;
}

void HR(load)(void) BANKED {
    HR(enter)();
}

static void hr_restore_cell(hr_actor_t *a, int16_t x, int16_t y) {
    a->x = a->old_x = x;
    a->y = a->old_y = y;
    a->xs = a->ys = a->vx = a->vy = a->hits = 0;
}

/* Restore before motion and contacts. Plates and gates will sample the
   restored positions this tick, with no false swept contact along the way. */
void HR(update)(void) BANKED {
    hr_track_push = push_started = push_undone = 0;
    if (hr_mode[stage] != CONTROL_GRID || won || lost || !hero.enabled) return;
    if (!(pressed & HR_UNDO_BUTTON)) {
        hr_track_push = !(held & HR_UNDO_BUTTON) && !hr_controls.grid_left;
        return;
    }
    if (!push_depth) return;
    if (!hr_next_push) hr_next_push = HR(steps);
    const hr_push_t *prior = &hr_pushes[--hr_next_push];
    hr_actor_t *box = actors + prior->box;
    if (prior->box >= actor_count || !box->enabled || box->role != ROLE_CRATE) {
        hr_next_push = push_depth = 0;
        return;
    }
    hr_restore_cell(&hero, prior->x, prior->y);
    hr_restore_cell(box, prior->box_x, prior->box_y);
    hr_controls.grid_left = hr_controls.grid_dir = 0;
#if HR_GRID_DELAY || HR_TURN_BUFFER
    memset(&hr_controls.grid_input, 0, sizeof(hr_controls.grid_input));
#endif
#if HR_PUSH_FIELDS
    for (uint8_t i = 0; i < HR_PUSH_FIELDS; ++i)
        *hr_push_fields[i] = prior->fields[i];
#endif
    --push_depth;
    push_undone = 1;
}

/* This hook runs immediately after grid motion. Only the first moving
   frame of a step can start a push, even when the player holds a direction. */
void HR(before_movement)(void) BANKED {
    if (!hr_track_push || (hero.x == hero.old_x && hero.y == hero.old_y)) return;
    const hr_actor_t *box = actors + 1;
    for (uint8_t i = 1; i < actor_count; ++i, ++box) {
        if (!box->enabled || !box->awake || box->role != ROLE_CRATE) continue;
        if (box->x - box->old_x != hero.x - hero.old_x || box->y - box->old_y != hero.y - hero.old_y)
            continue;
        hr_push_t *slot = &hr_pushes[hr_next_push];
        slot->box = i;
        slot->x = hero.old_x;
        slot->y = hero.old_y;
        slot->box_x = box->old_x;
        slot->box_y = box->old_y;
#if HR_PUSH_FIELDS
        for (uint8_t j = 0; j < HR_PUSH_FIELDS; ++j)
            slot->fields[j] = *hr_push_fields[j];
#endif
        if (++hr_next_push == HR(steps)) hr_next_push = 0;
        if (push_depth < HR(steps)) ++push_depth;
        push_started = 1;
        return;
    }
}
