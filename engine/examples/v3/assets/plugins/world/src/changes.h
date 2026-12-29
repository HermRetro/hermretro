/* The change log stays compact on cartridge. Larger active maps rebuild
   a sparse WRAM index on load. Even a full log leaves half the slots empty. */
#if hrp_world_changes
#if HR_INDEX_SIZE
static uint8_t slots[HR_INDEX_SIZE];

static uint8_t bucket(uint16_t region, uint8_t at) {
    uint8_t slot = (at * 137u + (uint8_t)region * 53u + (region >> 8)) & (HR_INDEX_SIZE - 1);
    while (slots[slot]) {
        hr_change_t *change = &hr_progress.changes[slots[slot] - 1];
        if (change->region == region && change->offset == at) break;
        slot = (slot + 1) & (HR_INDEX_SIZE - 1);
    }
    return slot;
}
#endif

static uint8_t change_index(uint16_t id, uint8_t at, uint8_t append) {
#if HR_INDEX_SIZE
    uint8_t slot = bucket(id, at);
    if (slots[slot]) return slots[slot] - 1;
    if (append && hr_progress.changed < HR(changes)) slots[slot] = hr_progress.changed + 1;
#else
    (void)append;
    for (uint8_t i = 0; i < hr_progress.changed; ++i)
        if (hr_progress.changes[i].region == id && hr_progress.changes[i].offset == at) return i;
#endif
    return hr_progress.changed;
}

static void reindex(void) {
#if HR_INDEX_SIZE
    memset(slots, 0, sizeof(slots));
    for (uint8_t i = 0; i < hr_progress.changed; ++i) {
        const hr_change_t *change = &hr_progress.changes[i];
        slots[bucket(change->region, change->offset)] = i + 1;
    }
#endif
}
#endif

#ifdef HR_USE_machine
uint8_t hr_written(int16_t x, int16_t y) BANKED {
#if hrp_world_changes
    x >>= 3;
    y >>= 3;
    uint16_t id = start + (y >> 4) * row_width + (x >> 4);
    return change_index(id, offset(x, y), 0) != hr_progress.changed;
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
    i = change_index(id, at, 1);
    if (i == HR(changes)) {
        overflow |= 4;
        return 0;
    }
#if defined(HR_USE_rewind) && !hrp_rewind_terrain
    hr_forget();
#endif
#if defined(HR_USE_materials) || defined(HR_USE_tactics)
    ++hr_terrain_revision;
#endif
    if (i == hr_progress.changed) ++hr_progress.changed;
    hr_progress.changes[i].region = id;
    hr_progress.changes[i].offset = at;
    hr_progress.changes[i].tile = tile;
    region(x, y)[at] = tile;
#if HR_DRAW_WORLD
    hr_draw_remove(x, y);
#endif
    if ((uint16_t)(x - shown_x) < HR_VIEW_COLUMNS && (uint16_t)(y - shown_y) < HR_VIEW_ROWS) {
        uint8_t image = hr_tiles[tile], color = hr_colors[tile];
#ifdef HR_SCENERY
        if (color & HR_SCENERY) hr_scenery_strip(x, y, 0, 1, &image, &color);
#endif
        hr_cell(x, y, image, color);
    }
    return 1;
#else
    (void)x;
    (void)y;
    (void)tile;
    return 0;
#endif
}
