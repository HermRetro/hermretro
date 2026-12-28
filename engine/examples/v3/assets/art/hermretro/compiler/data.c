#include "game_runtime.h"

#define PAGE_SIZE (1u << HR_PAGE_BITS)
#define PAGE_MASK (PAGE_SIZE - 1u)

uint8_t hr_read(const hr_data_t *data, uint32_t offset) NONBANKED {
    if (offset >= data->size) return 0;
    const hr_page_t *page = &data->pages[offset >> HR_PAGE_BITS];
    uint8_t bank = CURRENT_BANK;
    SWITCH_ROM(page->bank);
    uint8_t value = page->bytes[(uint16_t)offset & PAGE_MASK];
    SWITCH_ROM(bank);
    return value;
}

/* Validate the entire range before touching RAM, including a request
   spanning multiple banks or starting above 64 KiB. */
uint8_t hr_copy(const hr_data_t *data, uint32_t offset, void *dest, uint16_t count) NONBANKED {
    if (offset > data->size || count > data->size - offset) return 0;
    if (!count) return 1;
    const hr_page_t *page = &data->pages[offset >> HR_PAGE_BITS];
    uint16_t start = (uint16_t)offset & PAGE_MASK;
    uint8_t bank = CURRENT_BANK;
    uint8_t *out = dest;
    while (count) {
        uint16_t take = PAGE_SIZE - start;
        if (take > count) take = count;
        SWITCH_ROM(page->bank);
        memcpy(out, page->bytes + start, take);
        ++page;
        out += take;
        count -= take;
        start = 0;
    }
    SWITCH_ROM(bank);
    return 1;
}
