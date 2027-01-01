uint8_t machine_writes, machine_refused;

/* Generated points are distinct and lie in the current room. Stay fixed
   while reading the caller's two banked tables. Check the whole patch
   before changing even a single collision cell or spending a change slot. */
uint8_t hr_patch(const hr_cell_point_t *points, const uint8_t *tiles, uint8_t count) NONBANKED {
    uint8_t capacity = hrp_world_changes - hr_progress.changed;
    machine_writes = machine_refused = 0;
    uint8_t check_slots = capacity < count;
    for (uint8_t i = 0; i < count; ++i) {
        int16_t x = points[i].x, y = points[i].y;
        if ((uint16_t)x >= world_width || (uint16_t)y >= world_height || tiles[i] >= HR_TERRAIN) {
            machine_refused = 1;
            return 0;
        }
        if (!check_slots || hr_get(x, y) == tiles[i] || hr_written(x, y)) continue;
        if (!capacity) {
            machine_refused = 1;
            overflow |= 4;
            return 0;
        }
        --capacity;
    }
    for (uint8_t i = 0; i < count; ++i) {
        int16_t x = points[i].x, y = points[i].y;
        if (hr_get(x, y) != tiles[i]) {
            hr_put(x, y, tiles[i]);
            ++machine_writes;
        }
    }
    return 1;
}
