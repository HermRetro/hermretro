int16_t hr_min16(int16_t a, int16_t b) BANKED {
    return a < b ? a : b;
}

int16_t hr_max16(int16_t a, int16_t b) BANKED {
    return a > b ? a : b;
}

int16_t hr_abs16(int16_t value) BANKED {
    return value < 0 ? (int16_t)(0u - (uint16_t)value) : value;
}

uint8_t hr_byte(int16_t value) BANKED {
    if (value <= 0) return 0;
    return value > 255 ? 255 : (uint8_t)value;
}

uint8_t hr_root16(uint16_t value) BANKED {
    uint8_t root = 0;
    for (uint8_t bit = 128; bit; bit >>= 1) {
        uint16_t candidate = root | bit;
        if (candidate * candidate <= value) root |= bit;
    }
    return root;
}

/* Preserve 16-bit wrap even for INT_MIN / -1. Never execute an invalid divide. */
int16_t hr_div16(int16_t a, int16_t b) BANKED {
    if (!b) return 0;
    if (b == -1) return (int16_t)(0u - (uint16_t)a);
    return a / b;
}

int16_t hr_mod16(int16_t a, int16_t b) BANKED {
    if (!b || b == -1) return 0;
    return a % b;
}

uint16_t hr_roll16(uint16_t limit) BANKED {
    if (!limit) return 0;
    hr_random(1);
    return hr_random_state % limit;
}

/* Rounded slopes at the 32 half-step boundaries in one octant.
   round(2048 * tan((i + 0.5) * pi / 128)). At Studio screen distances
   11 fractional bits distinguish every slope and the products fit a word. */
static const uint16_t slopes[] = {
    25, 75, 126, 176, 227, 278, 330, 381, 434, 486, 540, 594, 649, 705, 761, 819,
    878, 938, 1000, 1063, 1127, 1194, 1262, 1332, 1405, 1480, 1558, 1639, 1723, 1811, 1902, 1998
};

static uint8_t octant(uint16_t minor, uint16_t major) {
    uint8_t lo = 0, hi = 32;
    uint16_t scaled;
    /* The fast path covers all Studio angles. For a long V3 ray, divide
       once before searching to preserve shallow angles and avoid overflow. */
    if (major > 31) {
        scaled = ((uint32_t)minor << 11) / major;
        major = 1;
    } else {
        scaled = minor << 11;
    }
    while (lo < hi) {
        uint8_t mid = (lo + hi) >> 1;
        if (scaled < slopes[mid] * major) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

/* 0 points up, increasing clockwise. */
static uint8_t heading_from_axes(int16_t dy, int16_t dx, uint16_t y, uint16_t x) {
    if (!dx) return dy > 0 ? 128 : 0;
    uint8_t angle = x >= y ? 64 - octant(y, x) : octant(x, y);
    if (dy > 0) angle = 128 - angle;
    return dx < 0 ? 0u - angle : angle;
}

/* Clamp tile deltas like the Studio VM. */
uint8_t hr_heading(int16_t dy, int16_t dx) BANKED {
    uint8_t x = (dx < -19 || dx > 19) ? 19 : (dx < 0 ? -dx : dx);
    uint8_t y = (dy < -17 || dy > 17) ? 17 : (dy < 0 ? -dy : dy);
    return heading_from_axes(dy, dx, y, x);
}

/* Pixel deltas share a scale, so long shots keep the intended slope. */
uint8_t hr_aim(int16_t dy, int16_t dx) BANKED {
    uint16_t x = dx < 0 ? 0u - (uint16_t)dx : (uint16_t)dx;
    uint16_t y = dy < 0 ? 0u - (uint16_t)dy : (uint16_t)dy;
    return heading_from_axes(dy, dx, y, x);
}
