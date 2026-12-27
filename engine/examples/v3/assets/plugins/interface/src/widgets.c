void hr_number(uint16_t offset, int16_t value, uint8_t width) BANKED {
    if (!width || offset >= sizeof(hr_panel) || width > sizeof(hr_panel) - offset) {
        overflow |= 64;
        return;
    }
    uint16_t end = offset + width;
    uint16_t magnitude = value < 0 ? 0u - (uint16_t)value : value;
    memset(&hr_panel[offset], 0, width);
    /* Finish the most significant digit without a software divide. For
       wider numbers one quotient gives both the next value and remainder. */
    while (magnitude >= 10 && end > offset) {
        uint16_t next = magnitude / 10;
        hr_panel[--end] = hr_digits[magnitude - next * 10];
        magnitude = next;
    }
    if (end > offset) {
        hr_panel[--end] = hr_digits[magnitude];
        magnitude = 0;
    }
    if (magnitude || (value < 0 && end == offset)) {
        memset(&hr_panel[offset], hr_digits[11], width);
        overflow |= 64;
    } else if (value < 0)
        hr_panel[end - 1] = hr_digits[10];
}

void hr_meter(uint16_t offset, int16_t value, int16_t limit, uint8_t width, uint8_t full,
              uint8_t empty) BANKED {
    if (limit <= 0 || offset >= sizeof(hr_panel) || width > sizeof(hr_panel) - offset) {
        overflow |= 64;
        return;
    }
    uint8_t count = 0;
    if (value >= limit)
        count = width;
    else if (value > 0)
        count = ((uint32_t)value * width + (limit - 1)) / limit;
    if (count) memset(&hr_panel[offset], full, count);
    if (width > count) memset(&hr_panel[offset + count], empty, width - count);
}
