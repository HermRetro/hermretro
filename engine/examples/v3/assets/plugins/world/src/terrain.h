
/* Four decompressed regions cover a 32x32-tile neighborhood. Direct mapping
   avoids a search on every collision. Reversing direction reloads just the
   regions that were evicted. Changes survive eviction and scene transitions. */
static uint8_t cache[4][256];
static uint16_t cached[4];
#ifdef HR_DIRECT_WIDTH
#include "direct.h"
#else
#define HR_ROW_STRIDE 16
#endif

static inline void load_region(uint16_t id, uint8_t *data) {
    hr_region(id, data);
#if hrp_world_changes
    for (uint8_t i = 0; i < hr_progress.changed; ++i) {
        if (hr_progress.changes[i].region == id)
            data[hr_progress.changes[i].offset] = hr_progress.changes[i].tile;
    }
#endif
}

static uint8_t *region(uint16_t x, uint16_t y) {
    /* Local tags avoid a multiply and a change-log lookup on a hit. */
    uint8_t rx = x >> 4, ry = y >> 4;
    uint8_t slot = (rx & 1) | ((ry & 1) << 1);
    uint16_t tag = ((uint16_t)ry << 8) | rx;
    uint8_t *data = cache[slot];
    if (cached[slot] != tag) {
        uint16_t id = start + (uint16_t)ry * row_width + rx;
        load_region(id, data);
        cached[slot] = tag;
    }
    return data;
}
static uint8_t offset(uint16_t x, uint16_t y) {
    return (uint8_t)(y << 4) | (x & 15);
}
static const uint8_t *hr_tile_ptr(uint16_t x, uint16_t y) {
#ifdef HR_DIRECT_WIDTH
    if (!hr_progress.changed) return hr_map_data + y * HR_DIRECT_WIDTH + x;
#endif
#ifdef HR_RESIDENT_MAPS
    /* A 2x2 region room fits without eviction. Any valid slot is a hit. */
    uint8_t slot = ((uint8_t)x >> 4) | (((uint8_t)y & 16) >> 3);
    if (cached[slot] != 0xffffu) return cache[slot] + offset(x, y);
#endif
    return region(x, y) + offset(x, y);
}

#ifdef HR_REPLACE_TILES
/* Read the rendered slot, including a room's art plane and any terrain
   edits. hr_get deliberately resolves the logical terrain id instead. */
uint16_t hr_pattern_at(uint16_t x, uint16_t y) BANKED {
    uint8_t id = *hr_tile_ptr(x, y);
    uint8_t tile = hr_tiles[id], attr = hr_colors[id];
#ifdef HR_SCENERY
    hr_scenery_strip(x, y, 0, 1, &tile, &attr);
#endif
    return tile | ((attr & 8) ? 256u : 0);
}
#endif

uint8_t hr_get(int16_t x, int16_t y) BANKED {
    if ((uint16_t)x >= world_width || (uint16_t)y >= world_height) return 0;
    uint8_t id = *hr_tile_ptr((uint16_t)x >> 3, (uint16_t)y >> 3);
#ifdef HR_LAYERED_ART
    return hr_logical[id];
#else
    return id;
#endif
}
/* A room of up to 32x32 tiles never evicts a region. Keep the resident
   lookup in fixed ROM with hr_kinds so only a cold read switches banks. */
#ifdef HR_RESIDENT_MAPS
#if HR_TERRAIN_MASK
uint8_t HR(load_cell)(uint8_t x, uint8_t y) BANKED {
    return *hr_tile_ptr(x, y);
}
#endif
uint16_t hr_at(int16_t x, int16_t y) NONBANKED {
#else
uint16_t hr_at(int16_t x, int16_t y) BANKED {
#endif
    if ((uint16_t)x >= world_width || y < 0) return MAT_SOLID;
#if !HR_TERRAIN_MASK
    return 0;
#else
    if (y >= world_height) return 0;
#ifdef HR_RESIDENT_MAPS
    uint8_t col = (uint8_t)x >> 3, row = (uint8_t)y >> 3;
    uint8_t slot = (col >> 4) | ((row & 16) >> 3);
    if (cached[slot] == 0xffffu) return hr_kinds[HR(load_cell)(col, row)];
    return hr_kinds[cache[slot][(uint8_t)(row << 4) | (col & 15)]];
#else
    return hr_kinds[*hr_tile_ptr((uint16_t)x >> 3, (uint16_t)y >> 3)];
#endif
#endif
}

#if defined(HR_SHALLOW) || defined(HR_TERRAIN_TAGGED)
static uint8_t hr_shape_at(int16_t x, int16_t y) {
    if ((uint16_t)x >= world_width || (uint16_t)y >= world_height) return 0;
    return hr_shapes[*hr_tile_ptr(x >> 3, y >> 3)];
}
#endif

#ifdef HR_TERRAIN_TAGGED
uint8_t hr_tagged(int16_t x, int16_t y) BANKED {
    return (hr_shape_at(x, y) & FACE_TAGGED) != 0;
}
#endif

#ifdef HR_SHALLOW
uint8_t hr_half(int16_t x, int16_t y) BANKED {
    return hr_shape_at(x, y) & (FACE_HALF_HIGH | FACE_HALF_LOW);
}
#endif

#if defined(HR_SIDE_WALLS) || (defined(HR_TERRAIN_LEDGE) && HR_TASK_MOVES)
/* Only crossing a tile boundary tests a face. Actors already inside can
   leave. Scan the whole leading edge, even across a region boundary. */
uint8_t hr_edge(int16_t x, int16_t y, uint8_t span, uint8_t face) BANKED {
    uint8_t horizontal = face & (FACE_WALL_LEFT | FACE_WALL_RIGHT);
    uint8_t border = face & (FACE_CEILING | FACE_WALL_RIGHT) ? 7 : 0;
    if (((horizontal ? x : y) & 7) != border) return 0;
    int16_t end = (horizontal ? y : x) + span;
    while ((horizontal ? y : x) < end) {
        if ((uint16_t)x < world_width && (uint16_t)y < world_height) {
            uint8_t id = *hr_tile_ptr(x >> 3, y >> 3);
#ifdef HR_SIDE_WALLS
            if (hr_shapes[id] & face) return 1;
#else
            if (face == FACE_LEDGE && (hr_kinds[id] & MAT_LEDGE)) return 1;
#endif
        }
        if (horizontal) y = (y | 7) + 1;
        else x = (x | 7) + 1;
    }
    return 0;
}
#endif

#if defined(HR_USE_bodies) || defined(HR_RESIZABLE) || defined(HR_ROOM_CHECKS) || HR_TASK_MOVES
#ifdef HR_OPEN_ROWS
#include "game_clearance.h"
#endif
/* Validate a complete placement in one bank call. A tile-aligned 16px
   grid square starting on an even tile cannot cross a region boundary. */
uint8_t hr_terrain_clear(int16_t x, int16_t y, uint8_t w, uint8_t h) BANKED {
    if (!w || !h || x < 0 || y < 0 || x > world_width - w || y > world_height - h) return 0;
#ifdef HR_TERRAIN_SOLID
#ifdef HR_OPEN_ROWS
    /* The index describes the original map. An edit anywhere sends all
       probes through the live tiles until the journal is empty again. */
    if (!hr_progress.changed && (y & 7) + h <= hr_open_pixels[HR_FIRST_ROW + (y >> 3)]) return 1;
#endif
    if (w == 16 && h == 16 && !((x | y) & 15)) {
        const uint8_t *top = hr_tile_ptr(x >> 3, y >> 3);
        return !((hr_kinds[top[0]] | hr_kinds[top[1]] | hr_kinds[top[HR_ROW_STRIDE]] |
                  hr_kinds[top[HR_ROW_STRIDE + 1]]) &
                 MAT_SOLID);
    }
    int16_t last_col = (x + w - 1) >> 3, last_row = (y + h - 1) >> 3;
    if ((x >> 7) == (last_col >> 4) && (y >> 7) == (last_row >> 4)) {
        const uint8_t *data = hr_tile_ptr(x >> 3, y >> 3);
        uint8_t cols = last_col - (x >> 3) + 1, rows = last_row - (y >> 3) + 1;
        for (;;) {
            for (uint8_t i = 0; i < cols; ++i) {
                if (hr_kinds[data[i]] & MAT_SOLID) return 0;
            }
            if (!--rows) return 1;
            data += HR_ROW_STRIDE;
        }
    }
    for (int16_t row = y >> 3; row <= last_row; ++row)
        for (int16_t col = x >> 3; col <= last_col; ++col)
            if (hr_kinds[*hr_tile_ptr(col, row)] & MAT_SOLID) return 0;
#endif
    return 1;
}
#endif
