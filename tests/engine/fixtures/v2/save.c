/* On every boot validate every byte of the last committed record. Holding A
   requests a new pattern. The harness supplies a power-cut SRAM image. */
#include <gb/gb.h>
#include <gb/cgb.h>
#include <stdint.h>
#include "save.h"

static uint8_t data[SAVE_CAPACITY];
volatile uint8_t __at(0xCC00) result[4];

void main(void) {
    uint16_t i;
    uint8_t generation = 0;
    cpu_fast();
    vsync();
    result[0] = 0;
    data[0] = 0xA5;
    if (save_load(data, sizeof data, 6) || save_load(data, sizeof data - 1, 7) || data[0] != 0xA5) return;
    if (save_store(data, 0, 7) || save_store(data, 512, 7) || save_store(data, 65535u, 7)) return;
    if (save_load(data, sizeof data, 7)) {
        generation = data[0];
        for (i = 0; i < sizeof data; i++) if (data[i] != (uint8_t)(generation + i)) return;
    }
    result[1] = generation;
    if (joypad() & J_A) {
        ++generation;
        for (i = 0; i < sizeof data; i++) data[i] = generation + i;
        if (!save_store(data, sizeof data, 7)) return;
    }
    result[2] = generation;
    result[0] = 0x5A;
    for (;;) vsync();
}
