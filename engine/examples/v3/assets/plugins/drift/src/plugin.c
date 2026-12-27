void HR(init)(void) BANKED {
    HR(x) = 76;
    HR(y) = 68;
}

void HR(before_movement)(void) BANKED {
    if (held & J_LEFT) HR(x) -= HR(speed);
    if (held & J_RIGHT) HR(x) += HR(speed);
    if (held & J_UP) HR(y) -= HR(speed);
    if (held & J_DOWN) HR(y) += HR(speed);
    if (HR(x) < 0) HR(x) = 0;
    if (HR(y) < 0) HR(y) = 0;
    if (HR(x) > 160 - HR(margin)) HR(x) = 160 - HR(margin);
    if (HR(y) > 144 - HR(margin)) HR(y) = 144 - HR(margin);
}
