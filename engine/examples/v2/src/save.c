#pragma bank 255
#include <gb/gb.h>
#include "save.h"

/* The commit byte is invalidated first and restored last, even on a reused
   slot. Keep every SRAM access volatile, including the two marker writes. */
typedef volatile uint8_t *slot_t;
#define A_SLOT ((slot_t)0xA000)
#define B_SLOT ((slot_t)0xA200)
#define COMMITTED 0xA7
#define FORMAT 0x52
enum { MARK, TAG, VERSION, SEQUENCE, LO, HI, CRC_LO, CRC_HI, PAYLOAD };

static uint16_t word(slot_t p) {
    return p[0] | ((uint16_t)p[1] << 8);
}

static uint16_t checksum(slot_t record, uint16_t bytes) {
    uint16_t crc = 0xFFFF;
    uint16_t i;
    uint8_t bit;
    for (i = TAG; i < PAYLOAD + bytes; ++i) {
        if (i == CRC_LO || i == CRC_HI) continue;
        crc ^= (uint16_t)record[i] << 8;
        for (bit = 0; bit < 8; ++bit) {
            if (crc & 0x8000u) crc = (crc << 1) ^ 0x1021u;
            else crc <<= 1;
        }
    }
    return crc;
}

static uint8_t valid(slot_t record) {
    uint16_t bytes;
    if (record[MARK] != COMMITTED || record[TAG] != FORMAT) return 0;
    bytes = word(record + LO);
    return bytes && bytes <= SAVE_CAPACITY && word(record + CRC_LO) == checksum(record, bytes);
}

static slot_t newest(void) {
    if (!valid(A_SLOT)) return valid(B_SLOT) ? B_SLOT : 0;
    if (!valid(B_SLOT)) return A_SLOT;
    return (uint8_t)(A_SLOT[SEQUENCE] - B_SLOT[SEQUENCE]) < 128 ? A_SLOT : B_SLOT;
}

static uint8_t open_save(const void *data, uint16_t bytes) {
    /* The cartridge RAM size byte is zero on a build without a battery save. */
    if (!data || !bytes || bytes > SAVE_CAPACITY || !*(const uint8_t *)0x149) return 0;
    ENABLE_RAM;
    SWITCH_RAM(0);
    return 1;
}

uint8_t save_load(void *data, uint16_t bytes, uint8_t version) BANKED {
    slot_t from;
    uint8_t *out = data, ok;
    uint16_t i;
    if (!open_save(data, bytes)) return 0;
    from = newest();
    ok = from && from[VERSION] == version && word(from + LO) == bytes;
    if (ok) for (i = 0; i < bytes; ++i) out[i] = from[PAYLOAD + i];
    DISABLE_RAM;
    return ok;
}

uint8_t save_store(const void *data, uint16_t bytes, uint8_t version) BANKED {
    slot_t last, to;
    const uint8_t *in = data;
    uint16_t i, crc;
    uint8_t ok;
    if (!open_save(data, bytes)) return 0;
    last = newest();
    to = last == A_SLOT ? B_SLOT : A_SLOT;
    to[MARK] = 0;
    to[TAG] = FORMAT;
    to[VERSION] = version;
    to[SEQUENCE] = last ? last[SEQUENCE] + 1 : 0;
    to[LO] = (uint8_t)bytes;
    to[HI] = bytes >> 8;
    for (i = 0; i < bytes; ++i) to[PAYLOAD + i] = in[i];
    crc = checksum(to, bytes);
    to[CRC_LO] = (uint8_t)crc;
    to[CRC_HI] = crc >> 8;
    to[MARK] = COMMITTED;
    ok = valid(to);
    DISABLE_RAM;
    return ok;
}
