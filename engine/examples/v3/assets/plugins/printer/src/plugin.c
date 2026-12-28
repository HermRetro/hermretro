/* Four-shade, uncompressed 20x2-tile packets. Send small bursts between
   input samples, and wait for the printer to finish before reporting success. */
#include "game_printer.h"

enum { INITIALIZE = 1, START_PRINT = 2, DATA = 4, STATUS = 15 };
static const uint8_t settings[] = {1, 0x13, 0xe4, 0x40};
static uint16_t length, offset, checksum, polls;
static uint8_t HR(picture), command, printing;
uint8_t print_state, print_status, print_strips;

static void packet(uint8_t cmd, uint16_t bytes) {
    command = cmd;
    length = bytes;
    offset = checksum = 0;
}

static void stop(uint8_t result) {
    SC_REG = 0;
    print_state = result;
}

uint8_t hr_print(uint8_t id) BANKED {
    if (print_state == PRINT_BUSY || id >= sizeof(strips)) return 0;
    HR(picture) = id;
    print_state = PRINT_BUSY;
    print_status = print_strips = printing = 0;
    polls = 0;
    packet(INITIALIZE, 0);
    return 1;
}

void hr_cancel_print(void) BANKED {
    if (print_state == PRINT_BUSY) stop(PRINT_CANCELLED);
}

void HR(restart)(void) BANKED {
    stop(PRINT_IDLE);
}

static void next_packet(void) {
    if (print_status & 0xf1) {
        stop(PRINT_ERROR);
        return;
    }
    if (print_status & 2) printing = 1;
    if (command == INITIALIZE)
        packet(DATA, 640);
    else if (command == DATA && length) {
        ++print_strips;
        packet(DATA, print_strips < strips[HR(picture)] ? 640 : 0);
    } else if (command == DATA)
        packet(START_PRINT, 4);
    else if (command == STATUS && printing && !(print_status & 2))
        stop(PRINT_DONE);
    else if (++polls > 1200)
        stop(PRINT_TIMEOUT);
    else
        packet(STATUS, 0);
}

static uint8_t outgoing(void) {
    switch (offset) {
    case 0:
        return 0x88;
    case 1:
        return 0x33;
    case 2:
        return command;
    case 3:
        return 0;
    case 4:
        return length;
    case 5:
        return length >> 8;
    }
    uint16_t i = offset - 6;
    if (i < length) {
        if (command == DATA) return read_dot(HR(picture), print_strips * 640u + i);
        return settings[i];
    }
    if (i == length) return checksum;
    if (i == length + 1) return checksum >> 8;
    return 0;
}

static void transfer(void) {
    uint8_t value = outgoing();
    if (offset >= 2 && offset < length + 6) checksum += value;
    SB_REG = value;
    SC_REG = 0x81;
    uint16_t timeout = 1024;
    while (SC_REG & 0x80) {
        if (!--timeout) {
            stop(PRINT_TIMEOUT);
            return;
        }
    }
    uint8_t reply = SB_REG;
    if (offset == length + 8 && reply != 0x81) {
        stop(PRINT_MISSING);
        return;
    }
    if (++offset == length + 10) {
        print_status = reply;
        next_packet();
    }
}

void HR(input)(void) BANKED {
    for (uint8_t i = 0; i < 6 && print_state == PRINT_BUSY; ++i)
        transfer();
}
