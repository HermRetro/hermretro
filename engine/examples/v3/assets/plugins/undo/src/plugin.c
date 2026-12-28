#include "game_move_fields.h"

int16_t hr_moves[HR(steps)][HR_MOVE_FIELDS];
uint8_t hr_move_next, undo_depth, undone;

void hr_clear_undo(void) BANKED {
    hr_move_next = undo_depth = undone = 0;
}

void hr_remember(void) BANKED {
    int16_t *row = hr_moves[hr_move_next];
    for (uint8_t i = 0; i < HR_MOVE_FIELDS; ++i) row[i] = *hr_move_fields[i];
    if (++hr_move_next == HR(steps)) hr_move_next = 0;
    if (undo_depth < HR(steps)) ++undo_depth;
}

uint8_t hr_undo(void) BANKED {
    if (!undo_depth) return 0;
    if (!hr_move_next) hr_move_next = HR(steps);
    int16_t *row = hr_moves[--hr_move_next];
    for (uint8_t i = 0; i < HR_MOVE_FIELDS; ++i) *hr_move_fields[i] = row[i];
    --undo_depth;
    undone = 1;
    return 1;
}

void HR(enter)(void) BANKED { hr_clear_undo(); }
void HR(load)(void) BANKED { hr_clear_undo(); }
void HR(restart)(void) BANKED { hr_clear_undo(); }

void HR(update)(void) BANKED {
    undone = 0;
#if HR_MOVE_BUTTON
    if (pressed & HR_MOVE_BUTTON) {
        hr_consume(HR_MOVE_BUTTON);
        hr_undo();
    }
#endif
}
