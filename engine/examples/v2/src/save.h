#ifndef SAVE_H
#define SAVE_H
#include <gb/gb.h>
#include <stdint.h>

/* One logical save in the first KiB of SRAM bank 0. Pass a plain struct in work RAM,
   without pointers. Change version when its layout changes. Both calls
   return 1 on success. On failure a load leaves the destination untouched. */
#define SAVE_CAPACITY 504u
uint8_t save_load(void *data, uint16_t bytes, uint8_t version) BANKED;
uint8_t save_store(const void *data, uint16_t bytes, uint8_t version) BANKED;
#endif
