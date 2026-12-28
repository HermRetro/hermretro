/* Background and window maps are at most 32 by 32 cells. A rectangle
   crosses at most one page boundary, possibly in the middle of a row. */
#define PAGE_SIZE (1u << HR_PAGE_BITS)

static void block(uint8_t bank, uint8_t flags, uint8_t x, uint8_t y, uint8_t width, uint8_t height,
                  const uint8_t *source) NONBANKED {
    uint8_t caller = CURRENT_BANK;
    SWITCH_ROM(bank);
    if (flags & HR_MAP_WINDOW)
        set_win_tiles(x, y, width, height, source);
    else
        set_bkg_tiles(x, y, width, height, source);
    SWITCH_ROM(caller);
}

uint8_t hr_load_map(const hr_data_t *data, uint32_t offset, uint8_t x, uint8_t y, uint8_t width,
                    uint8_t height, uint8_t flags) BANKED {
    uint16_t bytes = (uint16_t)width * height;
    if (!width || !height || (uint16_t)x + width > 32 || (uint16_t)y + height > 32 ||
        ((flags & HR_MAP_ATTRIBUTES) && _cpu != CGB_TYPE) || offset >= data->size ||
        bytes > data->size - offset)
        return hr_reject_upload();

    uint8_t vram = VBK_REG;
    const hr_page_t *page = &data->pages[offset >> HR_PAGE_BITS];
    uint16_t start = (uint16_t)offset & (PAGE_SIZE - 1);
    const uint8_t *source = page->bytes + start;
    if (_cpu == CGB_TYPE) VBK_REG = flags & HR_MAP_ATTRIBUTES ? VBK_ATTRIBUTES : VBK_TILES;
    if (start + bytes > PAGE_SIZE) {
        uint16_t available = PAGE_SIZE - start;
        uint8_t rows = available / width, tail = available % width;
        if (rows) {
            block(page->bank, flags, x, y, width, rows, source);
            y += rows;
            height -= rows;
        }
        if (tail) block(page->bank, flags, x, y, tail, 1, source + (available - tail));
        ++page;
        source = page->bytes;
        if (tail) {
            block(page->bank, flags, x + tail, y, width - tail, 1, source);
            source += width - tail;
            ++y;
            --height;
        }
    }
    if (height) block(page->bank, flags, x, y, width, height, source);
    if (_cpu == CGB_TYPE) VBK_REG = vram;
    return 1;
}
