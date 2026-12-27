/* Store the state before a simulation update. A rewind discards the old
   future. The machine clock, display and SRAM always move forward. */
typedef struct {
    uint8_t *address;
    uint16_t bytes;
} Block;
#include "game_history.h"

static uint8_t history[HR(steps)][HR_HISTORY_BYTES];
static uint8_t next, skip;
uint8_t history_count, rewinding;

void hr_forget(void) BANKED {
    history_count = next = skip = 0;
}

void HR(enter)(void) BANKED {
    hr_forget();
}
void HR(save)(void) BANKED {
    hr_forget();
}
void HR(load)(void) BANKED {
    hr_forget();
}

void HR(update)(void) BANKED {
    if (skip) {
        --skip;
        return;
    }
    skip = HR(every) - 1;
    uint8_t *dest = history[next];
    const Block *block = blocks;
    for (; block < blocks + sizeof(blocks) / sizeof(Block); ++block) {
        memcpy(dest, block->address, block->bytes);
        dest += block->bytes;
    }
    if (++next == HR(steps)) next = 0;
    if (history_count < HR(steps)) ++history_count;
}

void HR(input)(void) BANKED {
    rewinding = !paused && !hr_locks && (held & (J_A << HR(button)));
    if (!rewinding) return;
    hr_locks |= HR_LOCK_REWIND;
    stopped = skip = 0;
    if (!history_count) return;
    if (!next) next = HR(steps);
    --history_count;
#if hrp_rewind_terrain
    uint8_t refresh = 0;
#endif
    const uint8_t *src = history[--next];
    const Block *block = blocks;
    for (; block < blocks + sizeof(blocks) / sizeof(Block); ++block) {
#if hrp_rewind_terrain
        if (block->address == (uint8_t *)&hr_progress && memcmp(block->address, src, block->bytes))
            refresh = 1;
#endif
        memcpy(block->address, src, block->bytes);
        src += block->bytes;
    }
#if hrp_rewind_terrain
    if (refresh) hr_restore_world();
#endif
}

void HR(render)(void) BANKED {
    hr_locks &= ~HR_LOCK_REWIND;
}
