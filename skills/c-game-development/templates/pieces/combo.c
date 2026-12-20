#include "combo.h"

void combo_tick(combo_t *combo) {
    if (combo->left && !--combo->left) combo->multiplier = 0;
}

uint8_t combo_hit(combo_t *combo, uint8_t window, uint8_t maximum) {
    if (!maximum) maximum = 1;
    if (!combo->left) combo->multiplier = 1;
    else if (combo->multiplier < maximum) combo->multiplier++;
    else combo->multiplier = maximum;
    combo->left = window;
    return combo->multiplier;
}
