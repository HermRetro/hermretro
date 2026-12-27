#ifndef CORE_H
#define CORE_H
/* These are your game's own files. Change, replace or delete any of them.
   Order of a frame: read held and pressed, move things, spr() each of them, then frame().
   cells and attrs hold 32 x 32 tiles. frame() transfers them in vertical blank.
   GBDK's own calls keep working beside it. */
#include <gb/gb.h>
#include <gb/cgb.h>
#include <stdint.h>

/* ---- frame ---- */
extern uint8_t held, pressed;            /* J_ bits, read by frame() */
extern uint8_t hr_released;              /* J_ bits released on the latest frame */
extern uint8_t tick;                     /* counts frames */
void frame(void);                        /* shows what was drawn and waits for the next frame */
void wait(uint8_t frames);               /* frames with the same sprites */
uint8_t rnd(uint8_t n);                  /* 0 to n - 1 */
uint8_t roll(void);                      /* 0 to 255, quicker */
void game(void) BANKED;                  /* yours, in main.c */

/* ---- colour ---- */
extern uint16_t colors[64];              /* 0-31 background, 32-63 sprites. After a change: colors_changed = 1 */
extern uint8_t colors_changed;
void fade(uint8_t level);                /* 0 black, 4 as drawn, 7 nearly white */
void fade_out(void);
void fade_in(void);

/* ---- background ---- */
extern uint8_t __at(0xD600) cells[1024]; /* tile numbers, row * 32 + column. After a change: cells_changed = 1 */
extern uint8_t __at(0xDA00) attrs[1024];
extern uint8_t cells_changed;
extern int16_t cam_x, cam_y;
typedef struct { uint8_t line, x, y; } strip_t;
extern strip_t strips[8];                /* parts of the background with a scroll of their own: from screen line `line` down it */
extern uint8_t strip_count;              /* shows the 256 x 256 background from x, y. The first starts at line 0. scene() sets 0 */
extern volatile uint16_t late;           /* missed VBlanks during play */
/* Up to four transfers and 64 blocks per frame. Both addresses must be
   16-byte aligned. Add 1 to the destination to select video bank 1.
   Keep the source stable until frame() returns. Returns 0 on refusal. */
uint8_t send(uint16_t to, const void *from, uint8_t blocks);

/* ---- text: x, y in tiles; WIN + y writes to the window that window() shows from a screen line down ---- */
#define WIN 32
void text(uint8_t x, uint8_t y, const char *s);          /* \n starts the next line under the first */
void num(uint8_t x, uint8_t y, uint16_t value, uint8_t digits);
void window(uint8_t line);               /* 144 hides it; it covers sprites */
void clear_window(void);
uint8_t choose(uint8_t x, uint8_t y, const char *lines, void (*draw)(void));   /* a menu: 0 the first line, 255 for B */
void clear(void);                        /* an empty background with no scene, for text or your own cells */
void say(const char *s);                 /* types a message at the bottom, three lines a page, and waits for A; \f starts a page */

/* ---- sprites: one of art.h's frames, world position of its top left corner ---- */
#define FLIP 0x20
#define FLIP_Y 0x40
/* A generated pose starts with piece count, width, height, then four bytes per piece. */
#define sprite_width(f) ((f)[1])
#define sprite_height(f) ((f)[2])
#define BEHIND 0x80                       /* flag of spr(): behind the whole background but its colour 0 */
void spr(const uint8_t *frame, int16_t x, int16_t y, uint8_t flags);   /* FLIP and/or FLIP_Y, plus n to offset the palette */

typedef struct { uint8_t bank, first, count, palette, palettes; const uint8_t *tiles; const uint16_t *colors; } set_t;
/* Tables from the art converter carry their length in the declaration. */
uint8_t frame_in(uint8_t time, uint8_t delay, uint8_t count);
#define pose(table, time, delay) ((table)[frame_in(time, delay, sizeof(table) / sizeof((table)[0]))])
void sprite_set(const set_t *s);         /* loads one set of make.py beside the common sprites, in place of the last one */

void burst(int16_t x, int16_t y, const uint8_t *const *look, uint8_t n);   /* n of 8 bits fly out: 4 frames, 16 ticks */

/* ---- scenes of art.h: a picture, a room or a level, in 16 x 16 blocks ---- */
typedef struct {
    uint8_t bank, w, h, block_count;
    uint16_t tiles;
    const uint8_t *map, *tile_data, *blocks, *kinds, *under;
    const uint8_t *spots;                /* the letters you asked for: letter, column, row, ... 0 */
    const uint16_t *colors;
} scene_t;
extern uint8_t scene_w, scene_h;
extern uint8_t __at(0xD500) kinds[256];    /* the kinds of each block: 1 SOLID, 2 LEDGE, the rest named by you */
void scene(const scene_t *s);            /* loads it and resets the camera. Position with cam() before frame() */
void cam(int16_t x, int16_t y);          /* kept inside the scene */
uint8_t at(int16_t x, int16_t y);        /* the kinds at a pixel: if (at(x, y) & SOLID) */
uint8_t block(int16_t x, int16_t y);     /* the block at a pixel */
void block_put(uint8_t column, uint8_t row, uint8_t b);   /* column and row: a pixel >> 4 */
void block_clear(uint8_t column, uint8_t row);   /* what the painting has behind it */

/* ---- things that move; speeds in 1/256 pixel, kinds of block from the artwork: SOLID, LEDGE and six of your own ---- */
#define SOLID 1
#define LEDGE 2
#define HIT_LEFT 1
#define HIT_RIGHT 2
#define HIT_UP 4
#define HIT_DOWN 8
typedef struct {
    uint8_t kind;                        /* yours */
    int16_t vx; uint8_t xs; int16_t x; uint8_t w1;   /* w1 and h1: width and height less 1 */
    int16_t vy; uint8_t ys; int16_t y; uint8_t h1;
    uint8_t hits, state, t;              /* hits: what move() returned; state and t are yours */
} thing_t;
uint8_t move(thing_t *a) BANKED;                /* by vx, vy; stops at SOLID, lands on LEDGE */
uint8_t touching(const thing_t *a) BANKED;      /* the kinds of every block it covers, or'ed */
uint8_t overlap(const thing_t *a, const thing_t *b) BANKED;

/* ---- sound, played from vertical blank ---- */
#include "band.h"
/* Only the game and its art index depend on the changing names of scenes and poses. */
#ifdef HR_NO_ART
BANKREF_EXTERN(art_shared)
extern const uint8_t art_font[], art_letters[], art_sprites[], art_sprite_count;
extern const uint16_t art_text_colors[], art_sprite_colors[];
#else
#include "baked/art.h"
#endif
#include "save.h"
#endif
