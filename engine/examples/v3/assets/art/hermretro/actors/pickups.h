/* Keep the read, bounds check and write together. SDCC 4.5 can reuse a
   register clobbered by a jump table when several cases update one field. */
static uint8_t hr_change_counter(int16_t *value, int16_t amount) {
    int16_t old = *value;
    if (amount > 0 && old > 32767 - amount) return 0;
    if (amount < 0 && old < (-32767 - 1) - amount) return 0;
    *value = old + amount;
    return 1;
}
