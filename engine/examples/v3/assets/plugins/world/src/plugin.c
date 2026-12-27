
/* Four decompressed regions cover a 32x32-tile neighborhood. Direct mapping
   avoids a search on every collision. Reversing direction reloads just the
   regions that were evicted. Changes survive eviction and scene transitions. */
static uint8_t cache[4][256];
static uint16_t cached[4];
hr_progress_t hr_progress;
static uint8_t next_room = 255;
static int16_t next_x, next_y;
static uint16_t row_width, start;
static int16_t shown_x, shown_y;
uint8_t stage, previous_stage, room_changed;
int16_t world_width, world_height, spawn_x = -1, spawn_y = -1;
static uint8_t *region(uint16_t x, uint16_t y) {
    uint8_t slot = ((x >> 4) & 1) | ((y >> 3) & 2);
    uint16_t id = start + (y >> 4) * row_width + (x >> 4);
    uint8_t *data = cache[slot];
    if (cached[slot] != id) {
        hr_region(id, data);
        cached[slot] = id;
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
static uint8_t tile_at(uint16_t x, uint16_t y) {
    return region(x, y)[offset(x, y)];
}

uint8_t hr_get(int16_t x, int16_t y) BANKED {
    if ((uint16_t)x >= world_width || (uint16_t)y >= world_height) return 0;
    return tile_at((uint16_t)x >> 3, (uint16_t)y >> 3);
}
uint16_t hr_at(int16_t x, int16_t y) BANKED {
    if ((uint16_t)x >= world_width || y < 0) return MAT_SOLID;
    if (y >= world_height) return 0;
    return hr_kinds[tile_at((uint16_t)x >> 3, (uint16_t)y >> 3)];
}

#if hrp_world_changes
static uint8_t change_index(uint16_t id, uint8_t at) {
    for (uint8_t i = 0; i < hr_progress.changed; ++i)
        if (hr_progress.changes[i].region == id && hr_progress.changes[i].offset == at) return i;
    return hr_progress.changed;
}
#endif

#ifdef HR_USE_machine
uint8_t hr_written(int16_t x, int16_t y) BANKED {
#if hrp_world_changes
    x >>= 3;
    y >>= 3;
    uint16_t id = start + (y >> 4) * row_width + (x >> 4);
    return change_index(id, offset(x, y)) != hr_progress.changed;
#else
    (void)x;
    (void)y;
    return 0;
#endif
}
#endif

uint8_t hr_put(int16_t x, int16_t y, uint8_t tile) BANKED {
#if hrp_world_changes
    uint16_t id;
    uint8_t i, at;
    if ((uint16_t)x >= world_width || (uint16_t)y >= world_height || tile >= HR_TERRAIN) return 0;
    x >>= 3;
    y >>= 3;
    id = start + (y >> 4) * row_width + (x >> 4);
    at = offset(x, y);
    i = change_index(id, at);
    if (i == HR(changes)) {
        overflow |= 4;
        return 0;
    }
#if defined(HR_USE_rewind) && !hrp_rewind_terrain
    hr_forget();
#endif
    if (i == hr_progress.changed) ++hr_progress.changed;
    hr_progress.changes[i].region = id;
    hr_progress.changes[i].offset = at;
    hr_progress.changes[i].tile = tile;
    region(x, y)[at] = tile;
    if ((uint16_t)(x - shown_x) < 21 && (uint16_t)(y - shown_y) < 19) {
        hr_cell(x, y, hr_tiles[tile], hr_colors[tile]);
    }
    return 1;
#else
    (void)x;
    (void)y;
    (void)tile;
    return 0;
#endif
}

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
#endif
    hr_progress.depth = 0;
    hr_go(0, -1, -1);
}

void hr_restore_world(void) BANKED {
    memset(cached, 255, sizeof(cached));
    shown_x = shown_y = -32;
    if (hr_progress.depth > HR(stack)) hr_progress.depth = 0;
#if hrp_world_changes
    if (hr_progress.changed > HR(changes)) hr_progress.changed = 0;
    for (uint8_t i = 0; i < hr_progress.changed; ++i) {
        if (hr_progress.changes[i].tile >= HR_TERRAIN) hr_progress.changed = 0;
    }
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
