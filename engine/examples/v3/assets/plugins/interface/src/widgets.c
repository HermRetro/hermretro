void hr_number(uint16_t offset, int16_t value, uint8_t width) BANKED {
    if (!width || offset >= sizeof(hr_panel) || width > sizeof(hr_panel) - offset) {
        overflow |= 64;
        return;
    }
    uint16_t end = offset + width;
    uint16_t magnitude = value < 0 ? 0u - (uint16_t)value : value;
    memset(&hr_panel[offset], 0, width);
    do {
        hr_panel[--end] = hr_digits[magnitude % 10];
        magnitude /= 10;
    } while (magnitude && end > offset);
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
