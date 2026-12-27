#include "journal.h"

/* One 8 KiB bank, partitioned at conversion time. Every byte of the live
   record stays untouched until its replacement has a valid checksum and
   commit marker. SRAM access must remain volatile, including invalidation. */
typedef volatile uint8_t *hr_save_record_t;
typedef struct {
    uint32_t key;
    uint8_t *data;
    uint16_t size, initial;
} hr_save_field_t;
#include "game_fields.h"
#include "game_save.h"

#define BANK_ZERO ((hr_save_record_t)0xA000)
#define COMMITTED 0xB3
#define DIRECTORY 0xD3
enum { MARK, VERSION, SEQUENCE, SIZE, CRC = SIZE + 2, PAYLOAD = CRC + 2 };

static uint16_t hr_save_word(hr_save_record_t p) {
    return (uint16_t)p[0] | ((uint16_t)p[1] << 8);
}
static void hr_save_put_word(hr_save_record_t p, uint16_t n) {
    p[0] = n;
    p[1] = n >> 8;
}
static uint32_t hr_save_key_at(hr_save_record_t p) {
    return hr_save_word(p) | ((uint32_t)hr_save_word(p + 2) << 16);
}
static void hr_save_put_key(hr_save_record_t p, uint32_t key) {
    hr_save_put_word(p, key);
    hr_save_put_word(p + 2, key >> 16);
}

/* CRC-16/CCITT-FALSE, four input bits per table lookup. */
static const uint16_t hr_save_table[] = {0,      0x1021, 0x2042, 0x3063, 0x4084, 0x50a5, 0x60c6, 0x70e7,
                                         0x8108, 0x9129, 0xa14a, 0xb16b, 0xc18c, 0xd1ad, 0xe1ce, 0xf1ef};
static uint16_t hr_save_checksum(hr_save_record_t p, uint16_t count) {
    uint16_t crc = 0xffff;
    for (uint16_t i = VERSION; i < count; ++i) {
        if (i == CRC || i == CRC + 1) continue;
        crc ^= (uint16_t)p[i] << 8;
        crc = (crc << 4) ^ hr_save_table[crc >> 12];
        crc = (crc << 4) ^ hr_save_table[crc >> 12];
    }
    return crc;
}

static uint8_t hr_save_layout(uint8_t writing) {
    hr_save_record_t bank = BANK_ZERO;
    if (bank[0] == DIRECTORY) {
        if (bank[1] != HR_SAVE_SLOTS || hr_save_word(bank + 2) != HR_SAVE_CAPACITY ||
            hr_save_key_at(bank + 4) != HR_SAVE_NAMESPACE || hr_save_key_at(bank + 8) != ~HR_SAVE_NAMESPACE)
            return SAVE_LAYOUT;
        return 0;
    }
    if (bank[0] != 0 && bank[0] != 255) return SAVE_LAYOUT;
    if (!writing) return SAVE_EMPTY;
    /* A partly initialized directory is safe to retry. Never reinterpret a
       different partitioning, a foreign save or a damaged directory. */
    uint8_t blank = bank[HR_SAVE_DIRECTORY];
    if (blank != 0 && blank != 255) return SAVE_LAYOUT;
    for (uint16_t i = HR_SAVE_DIRECTORY; i < 8192u; ++i)
        if (bank[i] != blank) return SAVE_LAYOUT;
    bank[1] = HR_SAVE_SLOTS;
    hr_save_put_word(bank + 2, HR_SAVE_CAPACITY);
    hr_save_put_key(bank + 4, HR_SAVE_NAMESPACE);
    hr_save_put_key(bank + 8, ~HR_SAVE_NAMESPACE);
    bank[0] = DIRECTORY;
    return 0;
}

static uint8_t hr_save_valid(hr_save_record_t p) {
    if (p[MARK] != COMMITTED) return 0;
    uint16_t end = hr_save_word(p + SIZE);
    if (end <= PAYLOAD || end > HR_SAVE_CAPACITY || hr_save_word(p + CRC) != hr_save_checksum(p, end))
        return 0;
    /* Bound every field before applying even the first one. */
    uint16_t pos = PAYLOAD;
    while (pos < end) {
        if (end - pos < 6) return 0;
        uint16_t length = hr_save_word(p + pos + 4);
        pos += 6;
        if (!length || length > end - pos) return 0;
        pos += length;
    }
    return 1;
}

static hr_save_record_t hr_save_current(hr_save_record_t a, hr_save_record_t b) {
    if (!hr_save_valid(a)) return hr_save_valid(b) ? b : 0;
    if (!hr_save_valid(b)) return a;
    return (uint8_t)(a[SEQUENCE] - b[SEQUENCE]) < 128 ? a : b;
}

static uint8_t hr_save_store(hr_save_record_t to, hr_save_record_t last) {
    to[MARK] = 0;
    to[VERSION] = HR_SAVE_VERSION;
    to[SEQUENCE] = last ? last[SEQUENCE] + 1 : 0;
    hr_save_put_word(to + SIZE, HR_SAVE_RECORD);
    uint16_t pos = PAYLOAD;
    for (uint8_t i = 0; i < HR_SAVE_FIELDS; ++i) {
        const hr_save_field_t *f = &hr_save_fields[i];
        hr_save_put_key(to + pos, f->key);
        hr_save_put_word(to + pos + 4, f->size);
        pos += 6;
        for (uint16_t j = 0; j < f->size; ++j)
            to[pos++] = f->data[j];
    }
    if (pos != HR_SAVE_RECORD) return SAVE_INVALID;
    hr_save_put_word(to + CRC, hr_save_checksum(to, pos));
    to[MARK] = COMMITTED;
    return hr_save_valid(to) ? 0 : SAVE_INVALID;
}

static void hr_save_restore(hr_save_record_t from) {
    uint16_t end = hr_save_word(from + SIZE), pos = PAYLOAD;
    uint8_t version = from[VERSION];
    for (uint8_t i = 0; i < HR_SAVE_FIELDS; ++i) {
        const hr_save_field_t *f = &hr_save_fields[i];
        memset(f->data, 0, f->size);
        f->data[0] = f->initial;
        if (f->size > 1) f->data[1] = f->initial >> 8;
    }
    while (pos < end) {
        uint32_t key = hr_save_migrate_key(version, hr_save_key_at(from + pos));
        uint16_t size = hr_save_word(from + pos + 4);
        pos += 6;
        for (uint8_t i = 0; i < HR_SAVE_FIELDS; ++i) {
            const hr_save_field_t *f = &hr_save_fields[i];
            if (f->key != key || f->size != size) continue;
            for (uint16_t j = 0; j < size; ++j)
                f->data[j] = from[pos + j];
            break;
        }
        pos += size;
    }
    hr_save_migrated(version);
}

static uint8_t hr_save_transaction(uint8_t slot, uint8_t op) {
    uint8_t error = hr_save_layout(op == STORE);
    if (error) return error;
    hr_save_record_t a = BANK_ZERO + HR_SAVE_DIRECTORY + (uint16_t)slot * (2u * HR_SAVE_CAPACITY);
    hr_save_record_t b = a + HR_SAVE_CAPACITY;
    hr_save_record_t last = hr_save_current(a, b);
    if (last && !hr_save_supported(last[VERSION])) return SAVE_VERSION;
    if (op == STORE) return hr_save_store(last == a ? b : a, last);
    if (!last) return (a[MARK] == COMMITTED || b[MARK] == COMMITTED) ? SAVE_INVALID : SAVE_EMPTY;
    if (op == RESTORE) hr_save_restore(last);
    return 0;
}

uint8_t HR(journal)(uint8_t slot, uint8_t op) BANKED {
    if (slot >= HR_SAVE_SLOTS || !*(const uint8_t *)0x149) return SAVE_UNAVAILABLE;
    ENABLE_RAM;
    SWITCH_RAM(0);
    uint8_t result = hr_save_transaction(slot, op);
    DISABLE_RAM;
    return result;
}
