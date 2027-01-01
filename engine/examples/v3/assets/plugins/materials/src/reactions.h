/* Only connected wire lights. Recompute reachability from the sources so
   unplugging a loop cannot keep it alive by feeding its own output back. */
#if CELL_WIRE != 255
static uint8_t powered[FIELD_CELLS], queue[FIELD_CELLS], head, tail;
static void energize(uint8_t i) {
    for (uint8_t d = 0; d < 4; ++d) {
        uint8_t j = neighbor(i, d);
        if (j == 255 || powered[j]) continue;
        if (before[j] == CELL_WIRE || before[j] == CELL_LIVE) {
            queue[tail++] = j;
            powered[j] = 1;
        }
    }
}
#endif

#if CELL_FIRE != 255
static uint8_t wet(uint8_t i) {
#if CELL_WATER != 255
    for (uint8_t d = 0; d < 4; ++d) {
        uint8_t j = neighbor(i, d);
        if (j != 255 && before[j] == CELL_WATER) return 1;
    }
#else
    (void)i;
#endif
    return 0;
}
static uint8_t burn(uint8_t i) {
    uint8_t spread[4], n = 0;
    if (!wet(i)) {
        for (uint8_t d = 0; d < 4; ++d) {
            uint8_t j = neighbor(i, d);
            if (j != 255 && before[j] == CELL_FUEL && after[j] == CELL_FUEL && !wet(j)) spread[n++] = j;
        }
    }
    if (count + 1 + n > MAX_EDITS) return 0;
    edit(i, CELL_EMPTY);
    while (n)
        edit(spread[--n], CELL_FIRE);
    return 1;
}
#endif

#if CELL_SAND != 255 || CELL_WATER != 255
static uint8_t open_cell(uint8_t i, uint8_t tile) {
    if (i == 255 || before[i] != after[i]) return 0;
    return before[i] == CELL_EMPTY || (tile == CELL_SAND && before[i] == CELL_WATER);
}
static uint8_t fall(uint8_t i, uint8_t tile) {
    uint8_t below = neighbor(i, 2);
    uint8_t side = ((material_steps + i) & 1) ? 1 : 3;
    if (open_cell(below, tile)) return below;
    if (below != 255) {
        uint8_t across = neighbor(below, side);
        if (open_cell(across, tile) && open_cell(neighbor(i, side), tile)) return across;
        across = neighbor(below, side ^ 2);
        if (open_cell(across, tile) && open_cell(neighbor(i, side ^ 2), tile)) return across;
    }
    if (tile == CELL_WATER) {
        uint8_t across = neighbor(i, side);
        if (open_cell(across, tile)) return across;
        across = neighbor(i, side ^ 2);
        if (open_cell(across, tile)) return across;
    }
    return 255;
}
#endif

/* A move or fire spread is indivisible. If it does not fit, the next
   pass starts here. No cell may move twice or claim the same space. */
static uint8_t react(uint8_t i) {
    uint8_t tile = before[i];
    if (tile != after[i]) return 1;
#if CELL_FIRE != 255
    if (tile == CELL_FIRE) return burn(i);
#endif
#if CELL_WIRE != 255
    if (tile == CELL_WIRE && powered[i])
        edit(i, CELL_LIVE);
    else if (tile == CELL_LIVE && !powered[i])
        edit(i, CELL_WIRE);
#endif
#if CELL_SAND != 255 || CELL_WATER != 255
    if (tile == CELL_SAND || tile == CELL_WATER) {
        uint8_t dest = fall(i, tile);
        if (dest != 255) {
            if (count + 2 > MAX_EDITS) return 0;
            edit(i, before[dest]);
            edit(dest, tile);
        }
    }
#endif
    return 1;
}
