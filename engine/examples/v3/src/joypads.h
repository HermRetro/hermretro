/* Included by core.c only in games that ask for additional SGB controllers.
   The ordinary handheld path still uses GBDK's single-pad read. */
#define EXTRA_PADS (HR_JOYPADS - 1)
uint8_t hr_pad_count = 1;
uint8_t hr_pad_held[EXTRA_PADS], hr_pad_pressed[EXTRA_PADS], hr_pad_released[EXTRA_PADS];
static joypads_t pads;
static volatile uint8_t pad_down[EXTRA_PADS], pad_up[EXTRA_PADS];

/* Run after the last boot packet and before installing the VBlank handler. */
void hr_pad_init(void) {
    hr_pad_count = joypad_init(HR_JOYPADS, &pads);
    if (!hr_pad_count) hr_pad_count = 1;
}

static uint8_t read_pads(void) {
    if (hr_pad_count == 1) return joypad();
    uint8_t previous[EXTRA_PADS];
    for (uint8_t i = 0; i < EXTRA_PADS; ++i) previous[i] = pads.joypads[i + 1];
    joypad_ex(&pads);
    for (uint8_t i = 0; i < EXTRA_PADS; ++i) {
        uint8_t held_now = pads.joypads[i + 1];
        pad_down[i] |= held_now & ~previous[i];
        pad_up[i] |= previous[i] & ~held_now;
    }
    return pads.joy0;
}

/* Snapshot all controllers in the same critical section as the main pad. */
static void publish_pads(uint8_t flush) {
    for (uint8_t i = 0; i < EXTRA_PADS; ++i) {
        hr_pad_held[i] = pads.joypads[i + 1];
        hr_pad_pressed[i] = flush ? 0 : pad_down[i];
        hr_pad_released[i] = flush ? 0 : pad_up[i];
        pad_down[i] = pad_up[i] = 0;
    }
}
