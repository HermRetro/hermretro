#include "hud_value.h"

#include "hud.h"

uint8_t hud_value_draw(hud_value_t *field, uint8_t x, uint8_t y, uint16_t value, uint8_t digits) {
    if (field->valid && field->last == value) return 0;
    hud_number(x, y, value, digits);
    field->last = value;
    field->valid = 1;
    return 1;
}
