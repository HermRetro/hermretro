/* Whole tiles never straddle a page. A request covers at most two pages,
   so reserve room for both jobs before letting the first one through. */
#define PAGE_SIZE (1u << HR_PAGE_BITS)

/* Keep only the part that must see a different bank in fixed ROM. */
static void load(uint8_t bank, uint8_t flags, uint8_t first, uint8_t count, const uint8_t *source) NONBANKED {
    uint8_t caller = CURRENT_BANK, sprites = flags & HR_TILE_SPRITES;
    SWITCH_ROM(bank);
    if (!(flags & HR_TILE_NOW))
        hr_transfer(first, count, source, sprites);
    else if (sprites)
        set_sprite_data(first, count, source);
    else
        set_bkg_data(first, count, source);
    SWITCH_ROM(caller);
}

uint8_t hr_load_tiles(const hr_data_t *data, uint32_t offset, uint8_t first, uint8_t count,
                      uint8_t flags) BANKED {
    uint16_t bytes = (uint16_t)count << 4;
    uint16_t start = (uint16_t)offset & (PAGE_SIZE - 1);
    if ((flags & HR_TILE_BANK1 && _cpu != CGB_TYPE) || !count || (uint16_t)first + count > 256 ||
        (start & 15) || offset >= data->size || bytes > data->size - offset)
        return hr_reject_upload();
    /* Test the last slot directly. SDCC in GBDK 4.6 can lose a temporary
       job count computed with a conditional expression in this banked call. */
    if (!(flags & HR_TILE_NOW)) {
        if (uploads >= HR_UPLOAD_JOBS) return hr_reject_upload();
        if (uploads == HR_UPLOAD_JOBS - 1 && bytes > PAGE_SIZE - start) return hr_reject_upload();
    }

    uint8_t vram = VBK_REG;
    if (_cpu == CGB_TYPE) VBK_REG = (flags & HR_TILE_BANK1) ? 1 : 0;
    const hr_page_t *page = &data->pages[offset >> HR_PAGE_BITS];
    while (count) {
        uint16_t available = (PAGE_SIZE - start) >> 4;
        uint8_t take = available < count ? (uint8_t)available : count;
        load(page->bank, flags, first, take, page->bytes + start);
        ++page;
        start = 0;
        first += take;
        count -= take;
    }
    if (_cpu == CGB_TYPE) VBK_REG = vram;
    return 1;
}
