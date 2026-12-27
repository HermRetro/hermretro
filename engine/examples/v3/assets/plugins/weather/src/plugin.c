typedef struct {
    uint8_t first, count;
    int8_t dx, dy;
    uint8_t interval, tile, flags, sway;
} Layer;
#include "game_weather.h"

static uint8_t x[HR_WEATHER_COUNT], y[HR_WEATHER_COUNT], wait[HR_WEATHER_LAYERS], visible;
uint8_t weather_count;

void HR(enter)(void) BANKED {
    uint16_t state = HR_WEATHER_SEED;
    for (uint8_t i = 0; i < HR_WEATHER_COUNT; ++i) {
        state = state * 25173u + 13849u;
        x[i] = (state >> 8) % 160;
        /* A permutation keeps the initial drops spread across scanlines. */
        y[i] = (i * 53u + (uint8_t)HR_WEATHER_SEED) % 144;
    }
    memset(wait, 0, sizeof(wait));
    visible = hr_weather_mask();
}

static uint8_t wrap(uint8_t pos, int8_t delta, uint8_t limit) {
    uint8_t value = pos + delta;
    if (value > 240) return value + limit;
    if (value >= limit) return value - limit;
    return value;
}

void HR(animate)(void) BANKED {
    visible = hr_weather_mask();
    for (uint8_t j = 0; j < HR_WEATHER_LAYERS; ++j) {
        if (!(visible & (1 << j)) || (wait[j] && --wait[j])) continue;
        const Layer *layer = layers + j;
        wait[j] = layer->interval;
        uint8_t end = layer->first + layer->count;
        for (uint8_t i = layer->first; i < end; ++i) {
            int8_t dx = layer->dx;
            if (layer->sway && !(ticks & 3)) dx += ((ticks + i * 7) & 16) ? 1 : -1;
            x[i] = wrap(x[i], dx, 160);
            y[i] = wrap(y[i], layer->dy, 144);
        }
    }
}

void HR(render)(void) BANKED {
    weather_count = 0;
    for (uint8_t j = 0; j < HR_WEATHER_LAYERS; ++j) {
        if (!(visible & (1 << j))) continue;
        const Layer *layer = layers + j;
        uint8_t end = layer->first + layer->count;
        weather_count += layer->count;
        for (uint8_t i = layer->first; i < end; ++i)
            hr_sprite(x[i], y[i], layer->tile, layer->flags);
    }
}
