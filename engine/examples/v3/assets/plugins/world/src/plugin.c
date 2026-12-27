
/* Four decompressed regions cover a 32x32-tile neighborhood. Direct mapping
   avoids a search on every collision. Reversing direction reloads just the
   regions that were evicted. Changes survive eviction and scene transitions. */
static uint8_t cache[4][256];
static uint16_t cached[4];
hr_progress_t hr_progress;
#if defined(HR_USE_materials) || defined(HR_USE_tactics)
uint16_t hr_terrain_revision;
#endif
static uint8_t next_room = 255;
static int16_t next_x, next_y;
static uint16_t row_width, start;
static int16_t shown_x, shown_y;
uint8_t stage, previous_stage, room_changed;
int16_t world_width, world_height, spawn_x = -1, spawn_y = -1;
static uint8_t *region(uint16_t x, uint16_t y) {
    /* Tags are local region coordinates. Enter and restore invalidate the
       cache, so only a miss needs a multiply and the global change-log id. */
    uint8_t rx = x >> 4, ry = y >> 4;
    uint8_t slot = (rx & 1) | ((ry & 1) << 1);
    uint16_t tag = ((uint16_t)ry << 8) | rx;
    uint8_t *data = cache[slot];
    if (cached[slot] != tag) {
        uint16_t id = start + (uint16_t)ry * row_width + rx;
        hr_region(id, data);
        cached[slot] = tag;
#if hrp_world_changes
        for (uint8_t i = 0; i < hr_progress.changed; ++i) {
            if (hr_progress.changes[i].region == id)
                data[hr_progress.changes[i].offset] = hr_progress.changes[i].tile;
        }
#endif
    }
    return data;
}
static uint8_t offset(uint16_t x, uint16_t y) {
    return (uint8_t)(y << 4) | (x & 15);
}
static uint8_t *hr_tile_ptr(uint16_t x, uint16_t y) {
#ifdef HR_RESIDENT_MAPS
    /* A 2x2 region room fits without eviction. Restores and room changes
       invalidate all four slots before the first lookup. */
    uint8_t slot = ((uint8_t)x >> 4) | (((uint8_t)y & 16) >> 3);
    if (cached[slot] != 0xffffu) return cache[slot] + offset(x, y);
#endif
    return region(x, y) + offset(x, y);
}

uint8_t hr_get(int16_t x, int16_t y) BANKED {
    if ((uint16_t)x >= world_width || (uint16_t)y >= world_height) return 0;
    return *hr_tile_ptr((uint16_t)x >> 3, (uint16_t)y >> 3);
}
uint16_t hr_at(int16_t x, int16_t y) BANKED {
    if ((uint16_t)x >= world_width || y < 0) return MAT_SOLID;
#if !HR_TERRAIN_MASK
    return 0;
#else
    if (y >= world_height) return 0;
    return hr_kinds[*hr_tile_ptr((uint16_t)x >> 3, (uint16_t)y >> 3)];
#endif
}

#ifdef HR_USE_bodies
/* Validate a complete placement in one bank call. A tile-aligned 16px
   grid square starting on an even tile cannot cross a region boundary. */
uint8_t hr_terrain_clear(int16_t x, int16_t y, uint8_t w, uint8_t h) BANKED {
    if (x < 0 || y < 0 || x > world_width - w || y > world_height - h) return 0;
#ifdef HR_TERRAIN_SOLID
    if (w == 16 && h == 16 && !((x | y) & 15)) {
        const uint8_t *top = hr_tile_ptr(x >> 3, y >> 3);
        return !((hr_kinds[top[0]] | hr_kinds[top[1]] | hr_kinds[top[16]] | hr_kinds[top[17]]) & MAT_SOLID);
    }
    int16_t last_col = (x + w - 1) >> 3, last_row = (y + h - 1) >> 3;
    for (int16_t row = y >> 3; row <= last_row; ++row)
        for (int16_t col = x >> 3; col <= last_col; ++col)
            if (hr_kinds[*hr_tile_ptr(col, row)] & MAT_SOLID) return 0;
#endif
    return 1;
}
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
}
void hr_push(uint8_t room, int16_t x, int16_t y) BANKED {
    hr_return_t *back;
    if (hr_progress.depth == HR(stack) || room >= HR_ROOMS || next_room != 255) {
        overflow |= 8;
        return;
    }
    back = &hr_progress.stack[hr_progress.depth++];
    back->stage = stage;
#ifdef HR_PLAYER
    back->x = hero.x;
    back->y = hero.y;
#else
    back->x = camera_x;
    back->y = camera_y;
#endif
    hr_go(room, x, y);
}
void hr_pop(void) BANKED {
    hr_return_t *back;
    if (!hr_progress.depth || next_room != 255) {
        overflow |= 8;
        return;
    }
    back = &hr_progress.stack[--hr_progress.depth];
    hr_go(back->stage, back->x, back->y);
}

void hr_reset_world(void) BANKED {
#if hrp_world_changes
    if (hr_progress.changed) shown_x = shown_y = -32;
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
    memset(cached, 255, sizeof(cached));
    shown_x = shown_y = -32;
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

#ifdef HR_USE_transition
/* Save recovery and same-room restarts commit immediately. Defer only a
   normal room change, so its spawn coordinates and stack entry stay paired. */
void hr_change_room(void) BANKED {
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
    if (!world_width || stage != previous_stage) shown_x = shown_y = -32;
    world_width = r->width;
    world_height = r->height;
    row_width = r->columns;
    start = r->start;
    camera_x = camera_y = 0;
#ifndef HR_PLAYER
    if (spawn_x >= 0) camera_x = spawn_x;
    if (spawn_y >= 0) camera_y = spawn_y;
#endif
    memset(cached, 255, sizeof(cached));
    room_changed = 1;
}

#include "stream.h"

void HR(render)(void) BANKED {
    scroll_view();
}
