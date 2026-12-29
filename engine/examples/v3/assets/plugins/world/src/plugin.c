hr_progress_t hr_progress;
#if defined(HR_USE_materials) || defined(HR_USE_tactics)
uint16_t hr_terrain_revision;
#endif
static uint8_t next_room = 255;
#ifdef HR_USE_motion
uint8_t hr_arrival_face, hr_return_faces[HR(stack)];
#endif
static int16_t next_x, next_y;
static uint16_t row_width, start;
static int16_t shown_x, shown_y;
uint8_t stage, previous_stage, room_changed;
int16_t world_width, world_height, spawn_x = -1, spawn_y = -1;

#include "terrain.h"
#ifdef HR_ROOM_CHECKS
#include "arrival.h"
#endif
#include "changes.h"

void hr_go(uint8_t room, int16_t x, int16_t y) BANKED {
    if (room >= HR_ROOMS) {
        overflow |= 8;
        return;
    }
    next_room = room;
    next_x = x;
    next_y = y;
#ifdef HR_USE_motion
    hr_arrival_face = 0;
#endif
}

uint8_t hr_remember_room(void) BANKED {
    hr_return_t *back;
    if (hr_progress.depth >= HR(stack) || next_room != 255) {
        overflow |= 8;
        return 0;
    }
#ifdef HR_USE_motion
    hr_return_faces[hr_progress.depth] = facing | (heading << 4);
#endif
    back = &hr_progress.stack[hr_progress.depth++];
    back->stage = stage;
#ifdef HR_PLAYER
    back->x = HR_ANCHOR_X(&hero);
    back->y = HR_ANCHOR_Y(&hero);
#else
    back->x = camera_x;
    back->y = camera_y;
#endif
    return 1;
}

void hr_push(uint8_t room, int16_t x, int16_t y) BANKED {
    if (room >= HR_ROOMS) {
        overflow |= 8;
        return;
    }
    if (hr_remember_room()) hr_go(room, x, y);
}

/* Keep the stack intact if another transition owns this frame. */
static void return_to(uint8_t index) {
    if (index >= hr_progress.depth || index >= HR(stack) || next_room != 255) {
        overflow |= 8;
        return;
    }
    hr_return_t *back = &hr_progress.stack[index];
    if (back->stage >= HR_ROOMS) {
        overflow |= 8;
        return;
    }
    hr_progress.depth = index;
    hr_go(back->stage, back->x, back->y);
#ifdef HR_USE_motion
    hr_arrival_face = hr_return_faces[index];
#endif
}

void hr_pop(void) BANKED {
    return_to(hr_progress.depth - 1);
}

void hr_pop_all(void) BANKED {
    return_to(0);
}

void hr_clear_returns(void) BANKED {
    hr_progress.depth = 0;
}

uint8_t hr_drop_return(void) BANKED {
    if (!hr_progress.depth) return 0;
    --hr_progress.depth;
    return 1;
}

/* Region tags are local to this room. Keep decoded terrain on a retry
   unless changing rooms or replacing the map's edit history. */
static void invalidate_map(void) {
    memset(cached, 255, sizeof(cached));
    shown_x = shown_y = -32;
}

void hr_reset_world(void) BANKED {
#if hrp_world_changes
    if (hr_progress.changed) invalidate_map();
    hr_progress.changed = 0;
    reindex();
#endif
    hr_progress.depth = 0;
    hr_go(0, -1, -1);
}

void hr_restore_world(void) BANKED {
#if defined(HR_USE_materials) || defined(HR_USE_tactics)
    ++hr_terrain_revision;
#endif
    invalidate_map();
    if (hr_progress.depth > HR(stack)) hr_progress.depth = 0;
#if hrp_world_changes
    if (hr_progress.changed > HR(changes)) hr_progress.changed = 0;
    for (uint8_t i = 0; i < hr_progress.changed; ++i) {
        if (hr_progress.changes[i].tile >= HR_TERRAIN) hr_progress.changed = 0;
    }
    reindex();
#endif
}

void hr_transition(void) BANKED {
    room_changed = 0;
    if (next_room == 255) return;
    hr_leave();
    previous_stage = stage;
    stage = next_room;
    spawn_x = next_x;
    spawn_y = next_y;
    next_room = 255;
    hr_enter();
}

#if hrp_transition_automatic
/* A reset fade takes precedence over a door reached on the same tick.
   Save recovery calls hr_transition directly and never waits on a fade. */
void hr_change_room(void) BANKED {
#if hrp_transition_retries
    if (transition_phase) return;
#endif
    if (next_room == 255 || stage == next_room || hr_locks) {
        hr_transition();
        return;
    }
    room_changed = 0;
    hrp_transition_begin();
}
#endif

void HR(enter)(void) BANKED {
    const hr_area_t *r = &hr_rooms[stage];
#ifdef HR_SCENERY
    hr_load_scenery();
#endif
    if (!world_width || stage != previous_stage) invalidate_map();
    world_width = r->width;
    world_height = r->height;
    row_width = r->columns;
    start = r->start;
    camera_x = camera_y = 0;
#ifndef HR_PLAYER
    if (spawn_x >= 0) camera_x = spawn_x;
    if (spawn_y >= 0) camera_y = spawn_y;
#endif
    room_changed = 1;
}

#include "stream.h"

void HR(render)(void) BANKED {
#if HR_DRAW_WORLD
    int16_t old_x = shown_x, old_y = shown_y;
    if (hr_draw_dirty == 2) shown_x = shown_y = -32;
#endif
    scroll_view();
#if HR_DRAW_WORLD
    if (hr_draw_dirty || old_x != shown_x || old_y != shown_y) hr_draw_map(shown_x, shown_y);
#endif
}
