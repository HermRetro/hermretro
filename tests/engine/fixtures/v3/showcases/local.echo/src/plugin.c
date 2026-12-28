/* Crossing a doorway starts a new phrase even if the run continues. */
void HR(enter)(void) BANKED {
    HR(cursor) = HR(pad) = 0;
    memset(HR(history), 0, sizeof(HR(history)));
}

void HR(input)(void) BANKED {
    HR(pad) = HR(history)[HR(cursor)];
    HR(history)[HR(cursor)] = held & (J_LEFT | J_RIGHT | J_UP | J_DOWN);
    if (++HR(cursor) == HR(delay)) HR(cursor) = 0;
}
