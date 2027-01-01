#ifdef HR_REPLACE_TILES
uint16_t hr_pattern_at(uint16_t x, uint16_t y) BANKED;

static void replace_one(const hr_data_t *data, uint16_t x, uint16_t y, uint16_t index) {
    uint16_t slot = hr_pattern_at(x, y);
    uint8_t flags = slot & 256u ? HR_TILE_NOW | HR_TILE_BANK1 : HR_TILE_NOW;
    hr_load_tiles(data, (uint32_t)index << 4, (uint8_t)slot, 1, flags);
}

/* Check both rectangles before touching VRAM. Keep the map, palette,
   priority and collision plane unchanged, including for offscreen cells. */
uint8_t hr_swap_at(const hr_data_t *data, uint16_t x, uint16_t y, int16_t first,
                   uint16_t columns, int16_t frames, int16_t *cursor) BANKED {
    if (first < 0 || frames < 1 || x >= ((uint16_t)world_width >> 3) || y >= ((uint16_t)world_height >> 3)) return 0;
    uint16_t step = columns ? 2 : 1;
    if (frames - 1 > (32767 - first) / step) return 0;
    uint16_t last = first + (frames - 1) * step;
    uint16_t index = cursor && *cursor >= first && (uint16_t)*cursor <= last ? (uint16_t)*cursor : (uint16_t)first;
    uint32_t end = last;
    if (columns) {
        if (x + 1 >= ((uint16_t)world_width >> 3) || y + 1 >= ((uint16_t)world_height >> 3)) return 0;
        if (columns > 512 || index % columns == columns - 1) return 0;
        end += columns + 1;
    }
    if (end >= (data->size >> 4)) return 0;
    replace_one(data, x, y, index);
    if (columns) {
        replace_one(data, x + 1, y, index + 1);
        replace_one(data, x + 1, y + 1, index + columns + 1);
        replace_one(data, x, y + 1, index + columns);
    }
    if (cursor) *cursor = index + step > last ? first : index + step;
    return 1;
}
#endif
