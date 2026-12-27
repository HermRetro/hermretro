void hr_retry(void) BANKED {
    if (retries < 255) ++retries;
    lost = 0;
    if (checkpoint != 255)
        hr_go(checkpoint, checkpoint_x, checkpoint_y);
    else
        hr_go(stage, -1, -1);
}
void hr_restart(void) BANKED {
    memset(collected, 0, sizeof(collected));
    won = lost = retries = 0;
    checkpoint = 255;
    hr_restart_fields();
    hr_reset_world();
}

void hr_hit(hr_actor_t *a, uint8_t damage) BANKED {
    if (a->hurt || !damage || !a->enabled) return;
    a->hurt = 36;
    if (a->health > damage) {
        a->health -= damage;
        a->vx = a->dir < 0 ? 28 : -28;
        a->vy = -30;
    } else {
        a->health = 0;
        if (a->role == ROLE_PLAYER) {
            lost = 1;
        } else {
#ifdef HR_USE_combat
            hr_reward(a->kind);
#endif
            hr_take(a);
        }
    }
}

void HR(after_collision)(void) BANKED {
#ifdef HR_PLAYER
    uint8_t i;
    hr_actor_t *a = &actors[1];
    refused = 0;
#if HR_RESTART
    if (pressed & J_START) {
        hr_restart();
        return;
    }
#endif
    if (lost || won) {
        if (lost && (pressed & J_A)) hr_retry();
        return;
    }
    if (hero.y >= world_height) lost = 1;
    if (hr_at(hero.x + (hero.w >> 1), hero.y + hero.h - 1) & MAT_HURT) hr_hit(&hero, 1);
    for (i = 1; i < HR_CAPACITY && !lost && !won; ++i, ++a) {
        if (!a->enabled || !a->awake || !HR_OVERLAP(&hero, a)) continue;
        if (a->role == ROLE_ENEMY && !a->hidden) {
            if ((abilities & ABILITY_STOMP) && hero.vy > 0 &&
                (hero.y + hero.h - a->y) <= (hero.vy >> 4) + 1) {
                hr_hit(a, hero.damage);
                hero.vy = -HR_JUMP / 2;
            } else {
#ifdef HR_USE_combat
                hr_strike(&hero, a->damage, ELEMENT_NORMAL);
#else
                hr_hit(&hero, a->damage);
#endif
            }
        }
        if (a->role == ROLE_CHECKPOINT) {
            checkpoint = stage;
            checkpoint_x = a->x;
            checkpoint_y = a->y;
        }
        hr_touch(a);
    }
#if HR_AUTO_RETRY
    if (lost) hr_retry();
#endif
#endif
}
