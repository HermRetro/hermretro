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

static uint8_t grid_choose(void) {
    hr_grid_input_t *input = &hr_controls.grid_input;
    if (input->wait) {
        /* A repeat pause between cells is still one continuous hold.
           A release or new tap already cleared the timer in grid_capture. */
#if HR_HAS_PUSH_DELAY
        if (hr_controls.push_target && hr_controls.push_dir == input->repeat)
            hr_controls.push_held = 1;
#endif
#ifdef HR_MOTION_EVENTS
        if (motion_state == HR_MOTION_PUSH) hr_motion_push = 1;
#endif
        return 0;
    }
    if (input->repeat) return input->repeat;
    uint8_t direction = input->expires ? input->next : grid_button(held);
    input->expires = 0;
    if (direction) {
        input->repeat = direction;
        input->wait = HR_GRID_DELAY;
    }
    return direction;
}
