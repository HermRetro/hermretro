#ifndef HUD_VALUE_H
#define HUD_VALUE_H

#include <stdint.h>

/* Zero one cache per field. After hud_init, call once per frame at a fixed column,
   row and width (1..5 digits). Clear valid after a redraw or layout change. */
typedef struct {
    uint16_t last;
    uint8_t valid;
} hud_value_t;

uint8_t hud_value_draw(hud_value_t *field, uint8_t x, uint8_t y, uint16_t value, uint8_t digits);

#endif
