void hr_number(uint16_t offset, int16_t value, uint8_t width) BANKED {
    if (!width || offset >= sizeof(hr_panel) || width > sizeof(hr_panel) - offset) {
        overflow |= 64;
        return;
    }
    if (width == 1 && (uint16_t)value < 10) {
        hr_panel[offset] = hr_digits[value];
        return;
    }
    uint16_t end = offset + width;
    uint16_t magnitude = value < 0 ? 0u - (uint16_t)value : value;
    memset(&hr_panel[offset], 0, width);
    /* Division on the SM83 is expensive. Subtract at most nine times per
       place and write the least significant digit directly. */
    static const uint16_t place[] = {1, 10, 100, 1000, 10000};
    uint8_t digits = 1;
    while (digits < 5 && magnitude >= place[digits])
        ++digits;
    if (digits + (value < 0) > width) {
        memset(&hr_panel[offset], hr_digits[11], width);
        overflow |= 64;
        return;
    }
    uint8_t *out = &hr_panel[end - digits];
    if (value < 0) out[-1] = hr_digits[10];
    while (digits > 1) {
        uint16_t unit = place[--digits];
        uint8_t digit = 0;
        while (magnitude >= unit) {
            magnitude -= unit;
            ++digit;
        }
        *out++ = hr_digits[digit];
    }
    *out = hr_digits[magnitude];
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
