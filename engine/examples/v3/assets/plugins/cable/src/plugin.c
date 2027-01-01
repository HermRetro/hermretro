/* GB Studio sends a byte count, then little-endian words. The joining
   console supplies the first clock. The host supplies the reply clock.
   Each receiver returns 0x55 on every byte, including the length byte. */
#include "game_cable.h"

#define READY_BYTE 0x55
enum { IDLE, READING_SIZE, READING, READ_DONE, WRITE_NEXT, WRITING, SENT, BAD_SIZE, BAD_PEER };
uint8_t cable_role, cable_state;
static uint8_t current, wait;
static volatile uint8_t phase, age, length, cursor;

static void listen_byte(void) NONBANKED {
    SB_REG = READY_BYTE;
    SC_REG = 0x80;
}

/* A Studio peer can send several bytes in one video frame. Only the
   interrupt touches the live receive buffer. No bank changes here. */
static void on_byte(void) NONBANKED {
    uint8_t value = SB_REG;
    SC_REG = 0;
    age = 0;
    if (phase == READING_SIZE) {
        if (value != length) {
            phase = BAD_SIZE;
            return;
        }
        cursor = 0;
        phase = READING;
        listen_byte();
    } else if (phase == READING) {
        ((volatile uint8_t *)inbox)[cursor++] = value;
        if (cursor == length)
            phase = READ_DONE;
        else
            listen_byte();
    } else if (phase == WRITING) {
        if (value != READY_BYTE) {
            phase = BAD_PEER;
        } else if (cursor < length) {
            phase = WRITE_NEXT;
        } else if (cable_role == CABLE_JOIN) {
            phase = READING_SIZE;
            listen_byte();
        } else {
            phase = SENT;
        }
    }
}

static void finish(uint8_t state) {
    CRITICAL {
        SC_REG = 0;
        IE_REG &= ~SIO_IFLAG;
        IF_REG &= ~SIO_IFLAG;
        phase = IDLE;
    }
    cable_state = state;
}

void hr_cable_open(uint8_t role) BANKED {
    finish(CABLE_IDLE);
    cable_role = role <= CABLE_HOST ? role : CABLE_OFF;
}

void HR(init)(void) BANKED {
    CRITICAL {
        add_SIO(on_byte);
    }
}

void HR(restart)(void) BANKED {
    hr_cable_open(CABLE_OFF);
}

static void write_byte(uint8_t value) {
    phase = WRITING;
    SB_REG = value;
    SC_REG = 0x81;
}

static void begin_write(void) {
    cursor = 0;
    write_byte(length);
}

uint8_t hr_cable_begin(uint8_t id) BANKED {
    if (cable_state == CABLE_BUSY || !cable_role) return 0;
    length = load_packet(id);
    if (!length) return 0;
    current = id;
    age = 0;
    cable_state = CABLE_BUSY;
    CRITICAL {
        IF_REG &= ~SIO_IFLAG;
        IE_REG |= SIO_IFLAG;
        if (cable_role == CABLE_HOST) {
            phase = READING_SIZE;
            listen_byte();
        } else {
            /* Give a second machine started on the same tick time to listen. */
            phase = IDLE;
            wait = 2;
        }
    }
    return 1;
}

void HR(input)(void) BANKED {
    if (cable_state != CABLE_BUSY) return;
    switch (phase) {
    case IDLE:
        if (!--wait) begin_write();
        break;
    case WRITE_NEXT:
        write_byte(((uint8_t *)outbox)[cursor++]);
        break;
    case READ_DONE:
        if (cable_role == CABLE_HOST) {
            prepare_reply(current);
            begin_write();
            break;
        }
        /* A joiner completes on receipt, a host after its last reply byte. */
    case SENT:
        deliver(current);
        finish(CABLE_RECEIVED);
        break;
    case BAD_SIZE:
        finish(CABLE_MISMATCH);
        break;
    case BAD_PEER:
        finish(CABLE_INVALID);
        break;
    default:
        if (++age >= HR(timeout)) finish(CABLE_TIMEOUT);
        break;
    }
}
