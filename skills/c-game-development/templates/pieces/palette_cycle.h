#ifndef PALETTE_CYCLE_H
#define PALETTE_CYCLE_H

#include <stdint.h>

/* Rotate a writable span of 16-bit colors by one at your own cadence.
   Pass colors + 1 and count 3 to keep the first color fixed. Upload the
   updated palette yourself, e.g. set_bkg_palette(0, 1, colors). */
void palette_cycle(uint16_t *colors, uint8_t count, uint8_t reverse);

#endif
