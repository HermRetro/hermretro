#ifndef RUNTIME_H
#define RUNTIME_H
/* Shared by the frame, map and text code. Game code only needs core.h. */
#define HR_NO_ART
#include "core.h"
#undef HR_NO_ART

#define GLYPH 128
#define TEXT_PALETTE 7

extern void (*before_frame)(void);
extern uint8_t scene_lines, view_moved;

void load_background(const uint8_t *data, uint16_t tiles);
void load_tiles(uint8_t first, uint16_t count, const uint8_t *data, uint8_t sprites);
void hold_sprites(void);
void release_sprites(void);
#endif
