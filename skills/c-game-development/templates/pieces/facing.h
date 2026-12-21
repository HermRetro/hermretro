#ifndef FACING_H
#define FACING_H

#include <stdint.h>

/* Directions index your own clip or sprite table. Positive y points down.
   Stationary actors keep their facing. Diagonals keep the previous axis. */
enum { FACING_RIGHT, FACING_LEFT, FACING_DOWN, FACING_UP };

uint8_t facing_turn(uint8_t previous, int16_t x, int16_t y);

/* For a right-facing sheet. Use the result with sprites_draw_flipped or your renderer. */
uint8_t facing_flip(uint8_t previous_flip, int16_t x);

#endif
