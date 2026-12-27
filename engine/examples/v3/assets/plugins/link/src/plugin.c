/* One frame-paced exchange. Both consoles send a record and acknowledge
   a valid peer. The game decides what a delivered value means. */
#define MAGIC 0xA7
#define ACCEPT 0x52
static uint8_t tx[6], rx[6], index, host, armed, age, wait;
uint8_t link_state;
uint16_t link_value;

static void stop(uint8_t reason) {
    SC_REG = 0;
    link_state = reason;
}

void hr_link_cancel(void) BANKED {
    stop(LINK_IDLE);
}

void HR(restart)(void) BANKED {
    hr_link_cancel();
}

static uint8_t check(const uint8_t *data) {
    return (uint8_t)(data[0] + data[1] + data[2] + data[3]);
}

static void start(void) {
    SB_REG = tx[index];
    SC_REG = 0x80 | host;
    armed = 1;
}

uint8_t hr_exchange(uint8_t clock, uint8_t channel, uint16_t value) BANKED {
    if (link_state == LINK_BUSY || clock > 1) return 0;
    host = clock;
    tx[0] = MAGIC;
    tx[1] = channel;
    tx[2] = (uint8_t)value;
    tx[3] = value >> 8;
    tx[4] = check(tx);
    tx[5] = 0;
    index = age = armed = 0;
    wait = 2;
    link_state = LINK_BUSY;
    if (!host) start();
    return 1;
}

static uint8_t validate(void) {
    if (rx[0] != MAGIC || rx[4] != check(rx)) return LINK_INVALID;
    if (rx[1] != tx[1]) return LINK_MISMATCH;
    return LINK_RECEIVED;
}

void HR(input)(void) BANKED {
    if (link_state != LINK_BUSY) return;
    if (++age >= HR(timeout)) {
        stop(LINK_TIMEOUT);
        return;
    }
    if (!armed) {
        if (!--wait) start();
        return;
    }
    if (SC_REG & 0x80) return;
    age = armed = 0;
    rx[index++] = SB_REG;
    if (index == 5 && validate() == LINK_RECEIVED) tx[5] = ACCEPT;
    if (index == 6) {
        uint8_t result = validate();
        if (result == LINK_RECEIVED) {
            if (rx[5] != ACCEPT)
                result = LINK_INVALID;
            else
                link_value = ((uint16_t)rx[3] << 8) | rx[2];
        }
        stop(result);
        return;
    }
    if (host)
        wait = 1;
    else
        start();
}
