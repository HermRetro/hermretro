#include "menu.h"

uint8_t menu_tick(menu_t *menu, uint8_t count, int8_t direction, uint8_t wrap,
                  uint8_t delay, uint8_t repeat) {
    uint8_t old = menu->index;
    if (menu->index >= count) menu->index = count ? count - 1 : 0;
    if (!direction || count < 2) {
        menu->held = 0;
        return old != menu->index;
    }
    if (direction != menu->held) {
        menu->held = direction;
        menu->wait = delay;
    } else {
        if (!repeat || (menu->wait && --menu->wait)) return old != menu->index;
        menu->wait = repeat;
    }
    if (direction > 0) {
        if (menu->index < count - 1) menu->index++;
        else if (wrap) menu->index = 0;
    } else {
        if (menu->index) menu->index--;
        else if (wrap) menu->index = count - 1;
    }
    return old != menu->index;
}
