#include "art.h"

extern const hr_data_t *hr_scene_map;

/* Every pair is tile, attributes. A strip spans at most one row or one
   column of the visible map. Switch banks only on a page boundary. */
#define CELL_BITS (HR_PAGE_BITS - 1)
#define CELL_COUNT (1u << CELL_BITS)

void hr_scenery_strip(uint16_t x, uint16_t y, uint8_t column, uint8_t count,
                      uint8_t *tiles, uint8_t *attributes) NONBANKED {
    if (!hr_scene_map || !count) return;
    uint16_t width = (uint16_t)world_width >> 3;
    uint16_t cell = y * width + x;
    uint16_t step = column ? width : 1;
    const hr_page_t *page = &hr_scene_map->pages[cell >> CELL_BITS];
    uint16_t offset = cell & (CELL_COUNT - 1);
    uint8_t bank = CURRENT_BANK;
    while (count) {
        SWITCH_ROM(page->bank);
        const uint8_t *base = page->bytes;
        do {
            if (*attributes & HR_SCENERY) {
                const uint8_t *at = base + (offset << 1);
                *tiles = at[0];
                *attributes = at[1] | (*attributes & 128);
            }
            ++tiles;
            ++attributes;
            offset += step;
        } while (--count && offset < CELL_COUNT);
        ++page;
        offset -= CELL_COUNT;
    }
    SWITCH_ROM(bank);
}
