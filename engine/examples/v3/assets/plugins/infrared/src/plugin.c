/* Sample faster than a video frame. The sensor adapts to prolonged light.
   A short pulse shuts off in the timer handler even if gameplay is paused. */
uint8_t ir_seen, ir_events;
volatile uint8_t ir_active, ir_listening;
static volatile uint8_t warm, pending, previous;

static void sample(void) NONBANKED {
    if (ir_active) {
        if (!--ir_active) {
            RP_REG = ir_listening ? 0xc0 : 0;
            if (ir_listening)
                warm = 10;
            else
                TAC_REG = 0;
        }
        return;
    }
    if (!ir_listening) return;
    if (warm) {
        --warm;
        return;
    }
    uint8_t high = !(RP_REG & 2);
    if (high && !previous) pending = 1;
    previous = high;
}

static void clock_on(void) {
    TMA_REG = TIMA_REG = 248;
    TAC_REG = 4;
    IE_REG |= TIM_IFLAG;
}

void hr_ir_off(void) BANKED {
    CRITICAL {
        TAC_REG = 0;
        IE_REG &= ~TIM_IFLAG;
        RP_REG = 0;
        warm = pending = previous = ir_active = ir_listening = ir_seen = 0;
    }
}

void HR(init)(void) BANKED {
    hr_ir_off();
    CRITICAL {
        add_TIM(sample);
    }
}

void HR(restart)(void) BANKED {
    hr_ir_off();
    ir_events = 0;
}

uint8_t hr_ir_pulse(void) BANKED {
    if (_cpu != CGB_TYPE || ir_active) return 0;
    CRITICAL {
        ir_active = 2;
        RP_REG = 1;
        clock_on();
    }
    return 1;
}

void hr_ir_listen(uint8_t on) BANKED {
    if (!on) {
        hr_ir_off();
        return;
    }
    if (_cpu != CGB_TYPE || ir_listening) return;
    CRITICAL {
        ir_listening = 1;
        if (!ir_active) {
            warm = 10;
            RP_REG = 0xc0;
            clock_on();
        }
    }
}

void HR(input)(void) BANKED {
    CRITICAL {
        ir_seen = pending;
        pending = 0;
    }
    if (ir_seen && ir_events < 255) ++ir_events;
}
