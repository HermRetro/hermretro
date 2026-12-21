#include <gb/gb.h>
#include "input.h"

uint8_t input_held;
uint8_t input_pressed;
uint8_t input_released;

/* A busy main loop may skip a display frame. Keep both edges until it catches up. */
static uint8_t buffered;
static volatile uint8_t sampled, presses, releases;

static void sample(void) NONBANKED {
    uint8_t now = joypad();
    presses |= (uint8_t)(now & ~sampled);
    releases |= (uint8_t)(sampled & ~now);
    sampled = now;
}

static void poll_buttons(void) {
    uint8_t now = joypad();
    input_pressed = (uint8_t)(now & ~input_held);
    input_released = (uint8_t)(input_held & ~now);
    input_held = now;
}

void input_update(void) {
    if (buffered) {
        __critical {
            input_held = sampled;
            input_pressed = presses;
            input_released = releases;
            presses = releases = 0;
        }
    } else {
        poll_buttons();
    }
}

void input_clear(void) {
    __critical {
        sampled = input_held = joypad();
        input_pressed = input_released = 0;
        presses = releases = 0;
    }
}

void input_buffer(uint8_t enabled) {
    enabled = !!enabled;
    if (enabled == buffered) return;
    __critical {
        if (enabled) add_VBL(sample);
        else remove_VBL(sample);
        buffered = enabled;
        input_clear();
    }
}
