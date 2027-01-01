/* Store the state before a simulation update. A rewind discards the old
   future. The machine clock, display and SRAM always move forward. */
typedef struct {
    uint8_t *address;
    uint16_t bytes;
} hr_rewind_block_t;
#include "game_history.h"

static uint8_t hr_rewind_history[HR(steps)][HR_HISTORY_BYTES];
static uint8_t hr_rewind_next, hr_rewind_skip;
uint8_t history_count, rewinding;

void hr_forget(void) BANKED {
    history_count = hr_rewind_next = hr_rewind_skip = 0;
}

void HR(enter)(void) BANKED {
    hr_forget();
}
void HR(restart)(void) BANKED {
    hr_forget();
}
void HR(save)(void) BANKED {
    hr_forget();
}
void HR(load)(void) BANKED {
    hr_forget();
}

void HR(update)(void) BANKED {
    if (hr_rewind_skip) {
        --hr_rewind_skip;
        return;
    }
    hr_rewind_skip = HR(every) - 1;
    uint8_t *dest = hr_rewind_history[hr_rewind_next];
    const hr_rewind_block_t *block = hr_rewind_blocks;
    for (; block < hr_rewind_blocks + sizeof(hr_rewind_blocks) / sizeof(hr_rewind_block_t); ++block) {
        memcpy(dest, block->address, block->bytes);
        dest += block->bytes;
    }
    if (++hr_rewind_next == HR(steps)) hr_rewind_next = 0;
    if (history_count < HR(steps)) ++history_count;
}

void HR(input)(void) BANKED {
    rewinding = !paused && !hr_locks && (held & (J_A << HR(button)));
    if (!rewinding) return;
    hr_locks |= HR_LOCK_REWIND;
    stopped = hr_rewind_skip = 0;
    if (!history_count) return;
    if (!hr_rewind_next) hr_rewind_next = HR(steps);
    --history_count;
#if hrp_rewind_terrain
    uint8_t refresh = 0;
#endif
    const uint8_t *src = hr_rewind_history[--hr_rewind_next];
    const hr_rewind_block_t *block = hr_rewind_blocks;
    for (; block < hr_rewind_blocks + sizeof(hr_rewind_blocks) / sizeof(hr_rewind_block_t); ++block) {
#if hrp_rewind_terrain
        if (block->address == (uint8_t *)&hr_progress && memcmp(block->address, src, block->bytes))
            refresh = 1;
#endif
#if HR_DRAW_WORLD
        if (block->address == hr_ink && memcmp(hr_ink, src, block->bytes)) hr_draw_dirty = 2;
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
