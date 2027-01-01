/* Apply the reset after all gameplay events, just before changing rooms.
   Otherwise a rule still observing the old race/boss can reassert the loss
   or award points to a player who has already started over. */
enum { PLAYING, RETRY, RESTART };
static uint8_t requested;

void hr_retry(void) BANKED {
    if (requested == PLAYING) requested = RETRY;
}

void hr_restart(void) BANKED {
    requested = RESTART;
}

#if hrp_transition_retries
void hr_cancel_reset(void) BANKED {
    requested = PLAYING;
}
#endif

void hr_commit_reset(void) BANKED {
    /* Attacks and status damage may resolve on either side of contact. */
#if HR_AUTO_RETRY
    if (lost) hr_retry();
#endif
    uint8_t action = requested;
    if (action == PLAYING) return;
#if hrp_transition_retries
    /* Keep the old scene intact during the fade. The transition calls us
       again at black, before entering the destination. */
    if (!transition_phase && !hr_locks) {
        hrp_transition_begin();
        return;
    }
#endif
    requested = PLAYING;
    won = lost = 0;
    if (action == RESTART) {
        memset(collected, 0, sizeof(collected));
        retries = 0;
        checkpoint = 255;
        hr_restart_fields();
        hr_reset_world();
        return;
    }
    if (retries < 255) ++retries;
    if (checkpoint != 255)
        hr_go(checkpoint, checkpoint_x, checkpoint_y);
    else
        hr_go(stage, -1, -1);
}

#ifdef HR_CUSTOM_RECOVERY
#include "game_recovery.h"
#endif

void hr_hit(hr_actor_t *a, uint8_t damage) BANKED {
    if (a->hurt || !damage || !a->enabled) return;
#ifdef HR_CUSTOM_RECOVERY
    a->hurt = hr_recovery[a->kind].frames;
    a->recoil_at = hr_recovery[a->kind].recoil_at;
#else
    a->hurt = 36;
#endif
    if (a->health > damage) {
        a->health -= damage;
        if (HR_RECOILING(a)) {
            a->vx = a->dir < 0 ? 28 : -28;
            a->vy = -30;
        }
    } else {
        a->health = 0;
        if (a->role == ROLE_PLAYER) {
            lost = 1;
        } else {
#ifdef HR_USE_combat
            hr_reward(a);
#endif
            hr_take(a);
        }
    }
}

#ifdef HR_INTERACTIONS
#include "interactions.h"
#endif

#ifdef HR_ZONES
#include "zones.h"
#endif

#if defined(HR_PLAYER) && HR_CAPACITY > 1
typedef struct {
    int16_t top, bottom, left, right;
    uint8_t ready;
} sweep_t;

/* A touch script can move either body before the next trigger. Reuse
   the player's swept bounds only until a callback runs. */
static uint8_t nearby(const hr_actor_t *a, sweep_t *area) {
    if (!a->enabled || a->hidden || !a->awake) return 0;
    if (!area->ready) {
        area->top = hero.y < hero.old_y ? hero.y : hero.old_y;
        area->bottom = (hero.y > hero.old_y ? hero.y : hero.old_y) + hero.h;
        area->left = hero.x < hero.old_x ? hero.x : hero.old_x;
        area->right = (hero.x > hero.old_x ? hero.x : hero.old_x) + hero.w;
        area->ready = 1;
    }
    if ((a->y >= area->bottom && a->old_y >= area->bottom) ||
        (a->y + a->h <= area->top && a->old_y + a->h <= area->top)) return 0;
    if ((a->x >= area->right && a->old_x >= area->right) ||
        (a->x + a->w <= area->left && a->old_x + a->w <= area->left)) return 0;
    return 1;
}

static void check_touch(hr_actor_t *a, uint8_t i, sweep_t *area) {
#ifdef HR_INTERACTIONS
    const hr_interaction_t *rule = &hr_interactions[a->kind];
    if (rule->edge) {
#ifdef HR_TASK_GATES
        if (HR_CONTROLLER_BLOCKED) return;
#endif
        if (!needs_full_test(a, rule) && !nearby(a, area)) return;
        if (sense(a, i, rule)) area->ready = 0;
        return;
    }
#else
    (void)i;
#endif
    if (!nearby(a, area) || !hr_contact(&hero, a)) return;
    area->ready = 0;
    if (a->role == ROLE_ENEMY) {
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
#ifdef HR_CONTACT_EVENTS
    hr_touch(a);
#endif
}
#endif

void HR(after_collision)(void) BANKED {
#ifdef HR_PLAYER
    refused = 0;
#if HR_RESTART
    if (pressed & J_START) {
        hr_consume(J_START);
        hr_restart();
        return;
    }
#endif
    if (lost || won) {
        if (lost && (pressed & J_A)) {
            hr_consume(J_A);
            hr_retry();
        }
        return;
    }
    if (hero.y >= world_height) lost = 1;
#ifdef HR_TERRAIN_HURT
    if (HR_WORLD_BODY(&hero) && (hr_at(hero.x + (hero.w >> 1), hero.y + hero.h - 1) & MAT_HURT))
        hr_hit(&hero, 1);
#endif
#if HR_CAPACITY > 1
    uint8_t i;
    hr_actor_t *a = &actors[1];
    sweep_t area;
    area.ready = 0;
#if HR_CHOICE_GROUPS
    memset(selected, 0, sizeof(selected));
#endif
    for (i = 1; i < actor_count && !lost && !won; ++i, ++a) {
#ifdef HR_TRAVEL_DOOR
        if (a->ignore & HR_ARRIVING) {
            if (!HR_OVERLAP(&hero, a)) a->ignore &= ~HR_ARRIVING;
            continue;
        }
#endif
#ifdef HR_LIVE_DASH_MASK
        if (HR_DASH_IGNORES(4)) continue;
#endif
#ifndef HR_CONTACT_EVENTS
        /* With no generated touch handlers only these live roles use the sweep. */
        if (a->role != ROLE_CHECKPOINT && a->role != ROLE_ENEMY) continue;
#endif
        check_touch(a, i, &area);
    }
#if HR_CHOICE_GROUPS
    deliver();
#endif
#endif
#ifdef HR_ZONES
    if (!lost && !won) update_zone();
#endif
#endif
}
