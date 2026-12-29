/* One latch per actor, including during rewind. Only mutually exclusive inputs
   need temporary slots, cleared before every collision pass. */
#define HR_INSIDE 16u
enum { HR_STAY = 1, HR_ENTER, HR_LEAVE, HR_ENTER_OR_PRESS, HR_VIEW_ENTER, HR_VIEW_LEAVE };
typedef struct {
    uint8_t edge, key, group, priority, reach, directional, guarded;
} hr_interaction_t;

#include "game_interactions.h"

#if HR_CHOICE_GROUPS
static uint8_t selected[HR_CHOICE_GROUPS];

static void deliver(void) {
    for (uint8_t i = 0; i != HR_CHOICE_GROUPS && !won && !lost; ++i) {
        if (!selected[i]) continue;
        hr_actor_t *other = &actors[selected[i]];
        uint8_t key = hr_interactions[other->kind].key;
        if (!other->enabled || other->hidden || (key && !(pressed & key))) continue;
        hr_touch(other);
        if (key) hr_consume(key);
    }
}
#endif

static uint8_t matches(hr_actor_t *a, const hr_interaction_t *rule) {
    uint8_t was = a->ignore & HR_INSIDE;
    a->ignore &= ~HR_INSIDE;
    if (!a->enabled || a->hidden || !HR_CONTACT_BODY(a)) return 0;
#ifdef HR_VIEW_TRIGGERS
    /* A large camera jump can put a leaving actor outside its wake margin. */
    if (rule->edge == HR_VIEW_ENTER || rule->edge == HR_VIEW_LEAVE) {
        uint8_t visible = a->x < camera_x + 160 && a->x + a->w > camera_x &&
                          a->y < camera_y + 144 && a->y + a->h > camera_y;
        if (visible) a->ignore |= HR_INSIDE;
        return rule->edge == HR_VIEW_ENTER ? visible && !was : was && !visible;
    }
#endif
    if (!a->awake || !HR_CONTACT_BODY(&hero)) return 0;
    if (rule->edge == HR_STAY && rule->key && !(pressed & rule->key)) return 0;
    uint8_t inside;
#ifdef HR_REACH
    if (rule->reach || rule->directional)
        inside = hr_near(a, rule->reach, rule->directional ? facing : 0);
    else
#endif
#ifdef HR_CUSTOM_HITS
        inside = hr_contact(&hero, a);
#else
        /* The live body tests above already checked both contact masks.
           A current overlap always hits. Only a miss can require a sweep. */
        inside = HR_OVERLAP(&hero, a) || hr_contact(&hero, a);
#endif
    if (inside && rule->edge != HR_STAY) a->ignore |= HR_INSIDE;
#ifdef HR_REPEAT_PRESS
    if (rule->edge == HR_ENTER_OR_PRESS) return inside && (!was || (pressed & rule->key));
#endif
    if (rule->edge == HR_LEAVE) {
        if (!was || inside) return 0;
    } else if (!inside || (was && rule->edge == HR_ENTER)) return 0;
    return !rule->key || (pressed & rule->key);
}

/* A latched edge always needs another sample, including when the actor
   was hidden or teleported. Reach and view use their own coordinate tests. */
static inline uint8_t needs_full_test(hr_actor_t *a, const hr_interaction_t *rule) {
    (void)rule;
#ifdef HR_CUSTOM_HITS
    /* Animation boxes can extend beyond a resized body. */
    (void)a;
    return 1;
#else
#ifdef HR_VIEW_TRIGGERS
    if (rule->edge == HR_VIEW_ENTER || rule->edge == HR_VIEW_LEAVE) return 1;
#endif
#ifdef HR_REACH
    if (rule->reach || rule->directional) return 1;
#endif
    return a->ignore & HR_INSIDE;
#endif
}

/* A guard or handler can change the player before the next trigger. */
static uint8_t sense(hr_actor_t *a, uint8_t slot, const hr_interaction_t *rule) {
    (void)slot;
    if (!matches(a, rule)) return 0;
#ifdef HR_INTERACTION_GUARD
    if (rule->guarded && !hr_allowed(a)) return 1;
#endif
#if HR_CHOICE_GROUPS
    if (rule->group) {
        uint8_t *winner = &selected[rule->group - 1];
        if (!*winner || hr_interactions[actors[*winner].kind].priority < rule->priority) *winner = slot;
        return rule->guarded;
    }
#endif
    hr_touch(a);
    return 1;
}
