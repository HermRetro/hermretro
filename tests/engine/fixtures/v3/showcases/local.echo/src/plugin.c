/* Each room and every retry start with idle samples. */
static uint8_t history[HR(delay)];
static uint8_t cursor;

void HR(enter)(void) BANKED {
    cursor = HR(pad) = 0;
    memset(history, 0, sizeof(history));
}

void HR(input)(void) BANKED {
    HR(pad) = history[cursor];
    history[cursor] = held & (J_LEFT | J_RIGHT | J_UP | J_DOWN);
    if (++cursor == HR(delay)) cursor = 0;
}
