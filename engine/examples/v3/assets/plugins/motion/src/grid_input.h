/* One pending direction. A tap may turn at the next cell, never partway
   through a step. Ice can keep control while the tap ages out. */
static uint8_t grid_button(uint8_t keys) {
    uint8_t horizontal = keys & (J_LEFT | J_RIGHT);
    if (horizontal == J_LEFT || horizontal == J_RIGHT) return horizontal;
    uint8_t vertical = keys & (J_UP | J_DOWN);
    return vertical == J_UP || vertical == J_DOWN ? vertical : 0;
}

static void grid_capture(void) {
    hr_grid_input_t *input = &hr_controls.grid_input;
    uint8_t tap = grid_button(pressed);
    if (input->expires) --input->expires;
    if (input->wait) --input->wait;
    if (tap || !(held & input->repeat)) input->repeat = input->wait = 0;
    if (tap) {
        input->next = tap;
        input->expires = HR_TURN_BUFFER + 1;
    }
}

#if HR_GRID_DELAY && defined(HR_HAS_CRATE) && (HR_HAS_PUSH_DELAY || defined(HR_MOTION_EVENTS))
#define HR_GRID_PUSH
/* Interaction runs before grid input. A crate might have been picked up,
   thrown, disabled or moved since the last pixel of the previous step. */
static uint8_t still_pushing(uint8_t key) {
    uint8_t id = hr_controls.push_target;
    if (!id || id >= actor_count || id == carrying || id == thrown ||
        !(abilities & ABILITY_PUSH) || !HR_CONTACT_BODY(&hero)) return 0;
    hr_actor_t *box = &actors[id];
    if (!box->enabled || !box->awake || box->role != ROLE_CRATE || !HR_CONTACT_BODY(box)) return 0;
    if (key == J_LEFT || key == J_RIGHT) {
        if (hero.y >= box->y + box->h || hero.y + hero.h <= box->y) return 0;
        return key == J_LEFT ? box->x + box->w == hero.x : hero.x + hero.w == box->x;
    }
    if (hero.x >= box->x + box->w || hero.x + hero.w <= box->x) return 0;
    return key == J_UP ? box->y + box->h == hero.y : hero.y + hero.h == box->y;
}
#endif

static uint8_t grid_choose(void) {
    hr_grid_input_t *input = &hr_controls.grid_input;
    if (input->wait) {
#ifdef HR_GRID_PUSH
        if (still_pushing(input->repeat)) {
#if HR_HAS_PUSH_DELAY
            /* During windup keep the selected turn, but start the repeat
               interval only when the first step actually moves. */
            if (hero.hits) {
                input->wait = HR_GRID_DELAY;
                return input->repeat;
            }
            hr_controls.push_held = 1;
#endif
#ifdef HR_MOTION_EVENTS
            hr_motion_push = 1;
#endif
        } else {
            hr_controls.push_target = 0;
        }
#endif
        return 0;
    }
#if defined(HR_GRID_PUSH) && !HR_HAS_PUSH_DELAY
    hr_controls.push_target = 0;
#endif
    if (input->repeat) return input->repeat;
    uint8_t direction = input->expires ? input->next : grid_button(held);
    input->expires = 0;
    if (direction) {
        input->repeat = direction;
        input->wait = HR_GRID_DELAY;
    }
    return direction;
}
