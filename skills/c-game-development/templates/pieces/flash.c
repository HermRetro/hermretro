#include "flash.h"

void flash_start(flash_t *flash, uint8_t ticks, uint8_t period) {
    flash->left = ticks;
    flash->period = flash->phase = period;
    flash->on = 1;
}

uint8_t flash_tick(flash_t *flash) {
    uint8_t on;
    if (!flash->left) return 0;
    flash->left--;
    on = flash->on;
    if (flash->phase && !--flash->phase) {
        flash->on = !flash->on;
        flash->phase = flash->period;
    }
    return on;
}
