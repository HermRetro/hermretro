/* Keep both forms. The widening cast has lost the carry on GBDK 4.5.0.
   Count its failures separately from the two forms used by the runtime. */
#include <gb/gb.h>
#include <gb/cgb.h>
#include <stdint.h>

uint8_t sample;
uint16_t product, shifted, widened;
volatile uint16_t __at(0xCC00) results[10];

void multiply(void) { product = sample * 2; }
void promote(void) { shifted = sample << 1; }
void widen(void) { widened = (uint16_t)sample << 1; }

typedef struct { int16_t x, y, vx, vy; uint8_t w1, h1; } body_t;

void launch(body_t *a, int16_t x, int16_t y, int16_t speed) {
    int16_t dx = a->x + (a->w1 >> 1) - x, dy = a->y + (a->h1 >> 1) - y;
    a->vx = dx > 4 ? speed : dx < -4 ? -speed : 0;
    a->vy = dy > 4 ? speed : dy < -4 ? -speed : 0;
    if (!(a->vx | a->vy)) a->vy = speed;
}

static void check_launch(void) {
    static const int16_t speeds[] = {0x240, 0x180, 0x123, 0x80, -0x200, 0x1FE, 0x7F01};
    uint8_t i;
    int8_t x, y;
    int16_t vx, vy, speed;
    body_t body;
    body.w1 = 11;
    body.h1 = 13;
    for (i = 0; i < 7; i++) {
        speed = speeds[i];
        for (x = -40; x < 40; x += 2) for (y = -40; y < 40; y += 5) {
            body.x = 100 + x;
            body.y = 90 + y;
            launch(&body, 104, 96, speed);
            vx = vy = 0;
            if (x > 3) vx = speed;
            if (x < -5) vx = -speed;
            if (y > 4) vy = speed;
            if (y < -4) vy = -speed;
            if (!vx && !vy) vy = speed;
            if (vx != body.vx || vy != body.vy) ++results[2];
            ++results[3];
        }
    }
}

/* Two independent failures in SDCC 4.5.1, plus equivalent forms that
   retain the parameter and the address. Test the compiled code in the ROM. */
int16_t ga, gb, gc;
uint8_t k, quotient;
typedef struct { uint8_t pad[11], kind; } item_t;

void choose_value(int16_t p) BANKED {
    int16_t v = ga, a = ga, b = gb, c = gc;
    if (a > b) v = p;
    ga = b + c;
    gb = a - c;
    gc = v;
    k = a;
}

void choose_once(int16_t p) BANKED {
    int16_t a = ga, b = gb, c = gc;
    int16_t v = a > b ? p : a;
    ga = b + c;
    gb = a - c;
    gc = v;
    k = a;
}

void take_kind(item_t *item) {
    quotient = item->kind >> 2;
    item->kind = 0;
}

void copy_kind(item_t *item) {
    quotient = item->kind;
    quotient >>= 2;
    item->kind = 0;
}

static void check_assignment(void) {
    item_t item;
    uint16_t i;
    int16_t value;
    for (i = 0; i < 256; ++i) {
        item.kind = i;
        take_kind(&item);
        if (item.kind || quotient != i / 4) ++results[4];
        item.kind = i;
        copy_kind(&item);
        if (item.kind || quotient != i / 4) ++results[5];

        value = 1000 + i;
        ga = i; gb = 127; gc = 20;
        choose_value(value);
        if (gc != (i > 127 ? value : (int16_t)i)) ++results[6];
        ga = i; gb = 127; gc = 20;
        choose_once(value);
        if (gc != (i > 127 ? value : (int16_t)i)) ++results[7];
        ++results[8];
    }
}

void main(void) {
    uint16_t i, expected = 0;
    cpu_fast();
    for (i = 0; i < 10; i++) results[i] = 0;
    for (i = 0; i < 256; ++i, expected += 2) {
        sample = i;
        multiply();
        promote();
        widen();
        if (shifted != expected || product != expected) ++results[0];
        if (widened != expected) ++results[1];
    }
    check_launch();
    check_assignment();
    results[9] = 0x5A;
    for (;;) vsync();
}
