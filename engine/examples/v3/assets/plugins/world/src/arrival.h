/* Inspect a destination before committing a trip. Borrow a single region
   slot and discard its tag. The next active-room read repopulates it.
   No extra map buffer or switch of the live room is needed. */
uint8_t hr_room_clear(uint8_t room, int16_t x, int16_t y, uint8_t w, uint8_t h) BANKED {
    if (room >= HR_ROOMS || !w || !h || x < 0 || y < 0) return 0;
    if (room == stage) return hr_terrain_clear(x, y, w, h);
    const hr_area_t *r = &hr_rooms[room];
    if ((uint16_t)x + w > r->width || (uint16_t)y + h > r->height) return 0;
#ifdef HR_TERRAIN_SOLID
    uint16_t last_col = (x + w - 1) >> 3, last_row = (y + h - 1) >> 3;
    uint16_t loaded = 0xffffu;
    cached[0] = 0xffffu;
    for (uint16_t row = y >> 3; row <= last_row; ++row) {
        uint16_t start_id = r->start + (row >> 4) * r->columns;
        for (uint16_t col = x >> 3; col <= last_col; ++col) {
            uint16_t id = start_id + (col >> 4);
            if (id != loaded) {
                load_region(id, cache[0]);
                loaded = id;
            }
            if (hr_kinds[cache[0][offset(col, row)]] & MAT_SOLID) return 0;
        }
    }
#endif
    return 1;
}
