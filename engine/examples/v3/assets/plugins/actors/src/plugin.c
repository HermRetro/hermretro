hr_actor_t actors[HR_CAPACITY];
uint8_t collected[(HR_PLACEMENTS + 7) / 8];
uint8_t won, lost, retries, checkpoint = 255, refused;
int16_t checkpoint_x, checkpoint_y;

void HR(enter)(void) BANKED {
    memset(actors, 0, sizeof(actors));
    hr_place();
#ifdef HR_PLAYER
    if (spawn_x >= 0) hero.x = spawn_x;
    if (spawn_y >= 0) hero.y = spawn_y;
#endif
}

void hr_take(hr_actor_t *a) BANKED {
    if (a->persistent) collected[a->id >> 3] |= (uint8_t)(1u << (a->id & 7));
    a->enabled = 0;
}

uint8_t hr_spawn(uint8_t kind, int16_t x, int16_t y, uint8_t pose) BANKED {
    uint8_t i;
    for (i = 0; i < HR_CAPACITY; ++i) {
        hr_actor_t *a = &actors[i];
        if (a->enabled) continue;
        memset(a, 0, sizeof(*a));
        a->kind = kind;
        a->pose = pose;
        a->x = a->start_x = x;
        a->y = a->start_y = y;
        a->w = 8;
        a->h = sprite_height;
        a->health = a->speed = a->delay = a->dir = 1;
        a->enabled = a->awake = 1;
        return i;
    }
    overflow |= 16;
    return 255;
}

void HR(update)(void) BANKED {
    uint8_t i;
    hr_actor_t *a = actors;
    for (i = 0; i < HR_CAPACITY; ++i, ++a) {
        if (!a->enabled) continue;
        a->awake = a->role == ROLE_PLAYER ||
                   ((uint16_t)(a->x - camera_x + 64) < 288u && (uint16_t)(a->y - camera_y + 64) < 272u);
        if (a->awake) {
            if (a->hurt) --a->hurt;
            if (a->cooldown) --a->cooldown;
        }
    }
}

void HR(animate)(void) BANKED {
#ifdef HR_CLIPS
    uint8_t i;
    hr_actor_t *a = actors;
    for (i = 0; i < HR_CAPACITY; ++i, ++a) {
        if (a->enabled && a->awake && a->clip) hr_animate(a);
    }
#endif
}

void HR(render)(void) BANKED {
    uint8_t i;
    hr_actor_t *a = actors;
    for (i = 0; i < HR_CAPACITY; ++i, ++a) {
        if (!a->enabled || a->hidden || (a->hurt & 2)) continue;
#ifdef HR_USE_combat
        if (a->windup & 2) continue;
#endif
        if ((uint16_t)(a->x - camera_x + 64) >= 224u || (uint16_t)(a->y - camera_y + 64) >= 208u) continue;
        hr_draw(a->pose, a->x - camera_x, a->y - camera_y, a->flip);
    }
}
