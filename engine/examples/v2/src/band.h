#ifndef BAND_H
#define BAND_H
#include <gb/gb.h>
#include <stdint.h>

/* Plays music and effects compiled by assets/art/song.py. band_update runs once a frame, from core.c or the
   main loop; it keeps the ROM bank it was called with, so songs may live in any bank. */
typedef struct { uint8_t channel, bank; const uint8_t *stream; } part_t;
typedef struct { uint8_t parts, rank; part_t part[]; } sound_t;  /* a song or an effect */

void band_init(void);
void music_play(const sound_t *song);       /* the songs' index lives in bank 0, their notes in any bank */
void music_stop(void);
void music_layers(uint8_t mask);            /* bit 0 pulse 1 .. bit 3 noise: which parts are heard, from their next note */
void music_pause(uint8_t paused);           /* freezes the score only. Effects keep playing. */
void sfx_play(const sound_t *effect);       /* takes its channels over unless a higher-ranked effect holds one */
void band_update(void) NONBANKED;
#endif
