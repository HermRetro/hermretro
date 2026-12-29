static const uint16_t places[] = {1, 10, 100, 1000, 10000};

static uint8_t digit_count(uint16_t magnitude) {
    uint8_t digits = 1;
    while (digits < 5 && magnitude >= places[digits])
        ++digits;
    return digits;
}

/* Division on the SM83 is expensive. Subtract at most nine times per
   place and write the least significant digit directly. */
static void write_digits(uint8_t *out, uint16_t magnitude, uint8_t digits) {
    while (digits > 1) {
        uint16_t unit = places[--digits];
        uint8_t digit = 0;
        while (magnitude >= unit) {
            magnitude -= unit;
            ++digit;
        }
        *out++ = hr_digits[digit];
    }
    *out = hr_digits[magnitude];
}

static uint8_t fits(uint16_t offset, uint8_t width) {
    if (width && offset < sizeof(hr_panel) && width <= sizeof(hr_panel) - offset) return 1;
    overflow |= 64;
    return 0;
}

void hr_number(uint16_t offset, int16_t value, uint8_t width) BANKED {
    if (!fits(offset, width)) return;
    if (width == 1 && (uint16_t)value < 10) {
        hr_panel[offset] = hr_digits[value];
        return;
    }
    uint16_t magnitude = value < 0 ? 0u - (uint16_t)value : value;
    uint8_t digits = digit_count(magnitude);
    if (digits + (value < 0) > width) {
        memset(&hr_panel[offset], hr_digits[11], width);
        overflow |= 64;
        return;
    }
    memset(&hr_panel[offset], 0, width);
    uint8_t *out = &hr_panel[offset + width - digits];
    if (value < 0) out[-1] = hr_digits[10];
    write_digits(out, magnitude, digits);
}

#ifdef HR_UI_DECIMAL
uint8_t hr_decimal_width(int16_t value) BANKED {
    return digit_count(value < 0 ? 0u - (uint16_t)value : value) + (value < 0);
}

/* Studio's %D field keeps the low digits and counts the sign in its width. */
void hr_padded_number(uint16_t offset, int16_t value, uint8_t width) BANKED {
    if (!fits(offset, width)) return;
    uint8_t *out = &hr_panel[offset];
    uint16_t magnitude = (uint16_t)value;
    if (value < 0) {
        *out++ = hr_digits[10];
        if (!--width) return;
        magnitude = 0u - magnitude;
    }
    while (width > 5) {
        *out++ = hr_digits[0];
        --width;
    }
    if (width < 5 && magnitude >= places[width]) magnitude %= places[width];
    write_digits(out, magnitude, width);
}
#endif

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

#ifdef HR_TIMECODE
/* Nominal 60 Hz, truncated to hundredths. The static text row already
   holds the separators. Each column takes at most nine subtractions. */
void hr_timecode(uint16_t offset, uint16_t ticks60, uint8_t width) BANKED {
    static const uint16_t units[] = {36000u, 3600, 600, 60, 6};
    static const uint8_t hundredths[] = {0, 1, 3, 5, 6, 8};
    if ((width != 5 && width != 8) || offset > sizeof(hr_panel) - width) {
        overflow |= 64;
        return;
    }
    uint8_t *cursor = hr_panel + offset;
    uint8_t count = width == 5 ? 4 : 5;
    for (uint8_t i = 0; i < count; ++i) {
        if (i == 2 || i == 4) ++cursor;
        uint16_t unit = units[i];
        uint8_t digit = 0;
        while (ticks60 >= unit) {
            ticks60 -= unit;
            ++digit;
        }
        *cursor++ = hr_digits[digit];
    }
    if (width == 8) *cursor = hr_digits[hundredths[ticks60]];
}
#endif
