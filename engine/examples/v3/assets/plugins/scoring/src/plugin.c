#include "game_fields.h"

void hr_break_combo(void) BANKED {
    combo = combo_left = 0;
}

void HR(update)(void) BANKED {
    if (combo_left > 0 && !--combo_left) combo = 0;
}

void hr_award(uint16_t points) BANKED {
    if (!points) return;
    if (combo_left <= 0 || combo < 0) combo = 0;
    if (combo < HR(maximum)) ++combo;
    if (combo > HR(maximum)) combo = HR(maximum);
    combo_left = HR(window);
    if (score < 0) score = 0;
    /* Compare with the remaining space before multiplying on a 16-bit CPU. */
    if (score >= HR(limit) || points > (uint16_t)(HR(limit) - score) / combo) {
        score = HR(limit);
    } else {
        score += points * combo;
    }
}
