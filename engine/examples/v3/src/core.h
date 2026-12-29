#ifndef HR_CORE_H
#define HR_CORE_H
#include <gb/gb.h>
#include <gb/cgb.h>
#include <stdint.h>
#include "coordinates.h"

/* Color registers require a color CPU and a cartridge that enables them. */
#define HR_CGB (_cpu == CGB_TYPE && (*(const uint8_t *)0x0143 & 0x80u))
#define HR_GBA (HR_CGB && _is_GBA == GBA_DETECTED)

/* The native interface uses screen pixels and GBDK button bits. */
extern uint8_t held, pressed, released;
/* Gameplay tap counters in joypad bit order, wrapping at 256. */
extern uint8_t hr_game_taps[8];
extern uint8_t hr_locks;
#define HR_LOCK_UI 1u
#define HR_LOCK_SCENE 2u
#define HR_LOCK_GAME 4u
#define HR_LOCK_REWIND 8u
#define HR_LOCK_TRANSITION 16u
extern uint16_t hr_random_state;
extern uint16_t ticks, updates, late;
extern uint8_t hr_stepping;
/* Elapsed display intervals at the last presentation, capped at 255. */
extern uint8_t hr_vblanks;
extern uint8_t stopped, paused, slow, overflow, dropped, peak;
extern int16_t camera_x, camera_y;
extern volatile int16_t hr_display_x, hr_display_y;
extern uint8_t sprite_height, hr_window_top;
extern uint8_t hr_window_left, hr_window_bottom;

void hr_begin(uint16_t seed, uint8_t height);
void hr_frame(void);
void hr_blank_sprites(void);
uint8_t hr_step_allowed(void);
void hr_flush_input(void);
void hr_consume(uint8_t mask);
/* Reserve contiguous OAM slots for a fully visible group. Fill all slots
   immediately. A full queue stays unchanged for piecewise clipping.
   The index form returns 255 on failure, the pointer form returns NULL. */
uint8_t hr_claim_sprites(uint8_t count);
OAM_item_t *hr_reserve_sprites(uint8_t count);
uint8_t hr_sprite(int16_t x, int16_t y, uint8_t tile, uint8_t flags);
uint8_t hr_random(uint8_t limit);
void hr_seed(uint16_t seed);
void hr_cell(uint8_t x, uint8_t y, uint8_t tile, uint8_t palette);
/* Optional VBlank writer, in fixed ROM. Return 0 to retry the entire frame. */
extern uint8_t (*hr_palette_commit)(void);
void hr_palette(uint8_t first, uint8_t count, const uint16_t *values);
/* A job remembers the active ROM and VRAM banks. Keep data stable until uploads is zero.
   Check space first if you can defer work. hr_frame processes at most four tiles. */
#define HR_UPLOAD_JOBS 4
#define HR_UPLOAD_TILES 4
extern uint8_t uploads, uploaded, upload_peak, upload_rejected;
extern uint16_t upload_wait;
void hr_upload(void);
uint8_t hr_reject_upload(void);
uint8_t hr_transfer(uint8_t first, uint8_t count, const uint8_t *tiles, uint8_t sprites);
#endif
