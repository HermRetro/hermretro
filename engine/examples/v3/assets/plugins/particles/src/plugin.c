#include "pose_draw.h"

/* Purely visual effects. Exhaustion drops excess particles without evicting
   active ones, changing actor state or advancing the gameplay random stream. */
typedef struct {
    int16_t x, y;
    int8_t dx, dy;
    uint8_t pose, flip, kind, life;
} Particle;
static Particle pool[HR(slots)];
uint8_t particles, particle_drops;
static uint8_t phase;

void HR(enter)(void) BANKED {
    memset(pool, 0, sizeof(pool));
    particles = phase = 0;
}

static Particle *add(int16_t x, int16_t y, uint8_t pose, uint8_t life) {
    if (!life) return NULL;
    for (uint8_t i = 0; i < HR(slots); ++i) {
        Particle *p = pool + i;
        if (p->life) continue;
        p->x = x;
        p->y = y;
        p->pose = pose;
        p->life = life;
        p->dx = p->dy = p->flip = 0;
        ++particles;
        return p;
    }
    if (particle_drops != 255) ++particle_drops;
    return NULL;
}

void hr_echo(int16_t x, int16_t y, uint8_t pose, uint8_t flip, uint8_t life) BANKED {
    Particle *p = add(x, y, pose, life);
    if (!p) return;
    p->kind = 3;
    p->flip = flip;
}

void hr_burst(int16_t x, int16_t y, uint8_t pose, uint8_t kind, uint8_t count, uint8_t life) BANKED {
    static const int8_t vx[] = {0, 2, 3, 2, 0, -2, -3, -2};
    static const int8_t vy[] = {-3, -2, 0, 2, 3, 2, 0, -2};
    while (count--) {
        Particle *p = add(x, y, pose, life);
        if (!p) {
            if (count > 255u - particle_drops)
                particle_drops = 255;
            else
                particle_drops += count;
            return;
        }
        uint8_t angle = phase & 7;
        phase += 3;
        p->kind = kind;
        p->dx = vx[angle];
        p->dy = vy[angle];
        if (kind == 0) p->dy -= 2;
        if (kind == 2) {
            p->dx /= 2;
            p->dy = -1 - (angle & 1);
        }
    }
}

void HR(update)(void) BANKED {
    uint8_t remaining = particles;
    Particle *p = pool;
    for (uint8_t i = 0; remaining && i < HR(slots); ++i, ++p) {
        if (!p->life) continue;
        --remaining;
        if (!--p->life) {
            --particles;
            continue;
        }
        if (!p->kind && !(p->life & 3) && p->dy < 5) ++p->dy;
        p->x += p->dx;
        p->y += p->dy;
    }
}

void HR(render)(void) BANKED {
    uint8_t remaining = particles;
    Particle *p = pool;
    for (uint8_t i = 0; remaining && i < HR(slots); ++i, ++p) {
        if (!p->life) continue;
        --remaining;
        if (p->life < 6 && !(p->life & 1)) continue;
        hr_draw_pose(p->pose, p->x - camera_x, p->y - camera_y, p->flip);
    }
}
