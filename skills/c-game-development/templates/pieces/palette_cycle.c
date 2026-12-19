#include "palette_cycle.h"

void palette_cycle(uint16_t *colors, uint8_t count, uint8_t reverse) {
    uint16_t saved;
    if (count < 2) return;
    if (reverse) {
        saved = colors[0];
        for (uint8_t i = 1; i < count; i++) colors[i - 1] = colors[i];
        colors[count - 1] = saved;
    } else {
        saved = colors[count - 1];
        while (--count) colors[count] = colors[count - 1];
        colors[0] = saved;
    }
}
