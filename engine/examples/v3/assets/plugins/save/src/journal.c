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

/* CRC-16/CCITT-FALSE. Split the header from the payload so the
   inner loop can walk a contiguous byte range without skipping the CRC. */
static uint16_t hr_save_crc(uint16_t crc, const volatile uint8_t *p, uint16_t n) {
    while (n--) {
        uint8_t mix = (crc >> 8) ^ *p++;
        mix ^= mix >> 4;
        crc = (crc << 8) ^ ((uint16_t)mix << 12) ^ ((uint16_t)mix << 5) ^ mix;
    }
    return crc;
}

static uint16_t hr_save_checksum(hr_save_record_t p, uint16_t count) {
    uint16_t crc = hr_save_crc(0xffff, p + VERSION, CRC - VERSION);
    return hr_save_crc(crc, p + PAYLOAD, count - PAYLOAD);
}

/* Keep the bus read in its own function. SDCC 4.5 can reuse the byte
   just written in a direct volatile comparison, masking a failed write. */
static uint8_t hr_save_marker(hr_save_record_t p) {
    return p[MARK];
}

static uint8_t hr_save_matches(hr_save_record_t bank) {
    return bank[1] == HR_SAVE_SLOTS && hr_save_word(bank + 2) == HR_SAVE_CAPACITY &&
           hr_save_key_at(bank + 4) == HR_SAVE_NAMESPACE && hr_save_key_at(bank + 8) == ~HR_SAVE_NAMESPACE;
}

static uint8_t hr_save_layout(uint8_t writing) {
    hr_save_record_t bank = BANK_ZERO;
    if (bank[0] == DIRECTORY) return hr_save_matches(bank) ? 0 : SAVE_LAYOUT;
    if (bank[0] != 0 && bank[0] != 255) return SAVE_LAYOUT;
    if (!writing) return SAVE_EMPTY;
    /* A partly initialized directory is safe to retry. Never reinterpret a
       different partitioning, a foreign save or a damaged directory. */
    uint8_t blank = bank[HR_SAVE_DIRECTORY];
    if (blank != 0 && blank != 255) return SAVE_LAYOUT;
    for (hr_save_record_t p = bank + HR_SAVE_DIRECTORY; p != bank + 8192u; ++p)
        if (*p != blank) return SAVE_LAYOUT;
    bank[1] = HR_SAVE_SLOTS;
    hr_save_put_word(bank + 2, HR_SAVE_CAPACITY);
    hr_save_put_key(bank + 4, HR_SAVE_NAMESPACE);
    hr_save_put_key(bank + 8, ~HR_SAVE_NAMESPACE);
    if (!hr_save_matches(bank)) return SAVE_INVALID;
    bank[0] = DIRECTORY;
    return hr_save_marker(bank) == DIRECTORY ? 0 : SAVE_INVALID;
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
    /* Inspect the newer candidate first. A bad marker, length or checksum
       falls through to the other copy even across sequence wraparound. */
    hr_save_record_t newest = (uint8_t)(a[SEQUENCE] - b[SEQUENCE]) < 128 ? a : b;
    hr_save_record_t other = newest == a ? b : a;
    if (hr_save_valid(newest)) return newest;
    return hr_save_valid(other) ? other : 0;
}

/* Compute the expected checksum from the original bytes. A checksum
   taken only from SRAM could accept a missing write as valid data. */
static uint16_t hr_save_write(hr_save_record_t to, const uint8_t *data, uint16_t size, uint16_t crc) {
    crc = hr_save_crc(crc, data, size);
    while (size--) *to++ = *data++;
    return crc;
}

static uint8_t hr_save_store(hr_save_record_t to, hr_save_record_t last) {
    uint8_t header[CRC], field[6];
    to[MARK] = 0;
    if (hr_save_marker(to)) return SAVE_INVALID;
    header[VERSION] = HR_SAVE_VERSION;
    header[SEQUENCE] = last ? last[SEQUENCE] + 1 : 0;
    hr_save_put_word(header + SIZE, HR_SAVE_RECORD);
    uint16_t crc = hr_save_write(to + VERSION, header + VERSION, CRC - VERSION, 0xffff);
    uint16_t pos = PAYLOAD;
    for (uint8_t i = 0; i < HR_SAVE_FIELDS; ++i) {
        const hr_save_field_t *f = &hr_save_fields[i];
        hr_save_put_key(field, f->key);
        hr_save_put_word(field + 4, f->size);
        crc = hr_save_write(to + pos, field, sizeof field, crc);
        pos += sizeof field;
        crc = hr_save_write(to + pos, f->data, f->size, crc);
        pos += f->size;
    }
    if (pos != HR_SAVE_RECORD || hr_save_checksum(to, pos) != crc) return SAVE_INVALID;
    hr_save_put_word(to + CRC, crc);
    if (hr_save_word(to + CRC) != crc) return SAVE_INVALID;
    to[MARK] = COMMITTED;
    return hr_save_marker(to) == COMMITTED ? 0 : SAVE_INVALID;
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

/* Read the tagged value without invoking migration callbacks, restoring the
   world or touching the destination on a miss. Game fields come first. */
static uint8_t hr_save_peek(hr_save_record_t from, uint8_t field, int16_t *result) {
#if HR_SAVE_VALUES
    if (field >= HR_SAVE_VALUES || !result) return SAVE_FIELD;
    uint32_t wanted = hr_save_fields[field].key;
    uint16_t end = hr_save_word(from + SIZE);
    for (uint16_t pos = PAYLOAD; pos < end;) {
        uint32_t key = hr_save_migrate_key(from[VERSION], hr_save_key_at(from + pos));
        uint16_t size = hr_save_word(from + pos + 4);
        pos += 6;
        if (key == wanted && size == sizeof(int16_t)) {
            *result = (int16_t)hr_save_word(from + pos);
            return 0;
        }
        pos += size;
    }
#else
    (void)from;
    (void)field;
    (void)result;
#endif
    return SAVE_FIELD;
}

static uint8_t hr_save_forget(hr_save_record_t record) {
    if (hr_save_marker(record) != COMMITTED) return 0;
    record[MARK] = 0;
    return hr_save_marker(record) == 0 ? 0 : SAVE_INVALID;
}

static uint8_t hr_save_transaction(uint8_t slot, uint8_t op, SaveQuery *query) {
    uint8_t error = hr_save_layout(op == HR_JOURNAL_STORE);
    if (op == HR_JOURNAL_ERASE && error == SAVE_EMPTY) return 0;
    if (error) return error;
    hr_save_record_t a = BANK_ZERO + HR_SAVE_DIRECTORY + (uint16_t)slot * (2u * HR_SAVE_CAPACITY);
    hr_save_record_t b = a + HR_SAVE_CAPACITY;
    hr_save_record_t last = hr_save_current(a, b);
    if (last && !hr_save_supported(last[VERSION])) return SAVE_VERSION;
    if (op == HR_JOURNAL_STORE) return hr_save_store(last == a ? b : a, last);
    if (op == HR_JOURNAL_ERASE) {
        /* Retire the backup first. If interrupted, the most recent valid
           progress is still readable or the deletion has completed. */
        if (hr_save_forget(last == a ? b : a)) return SAVE_INVALID;
        return hr_save_forget(last == a ? a : b);
    }
    if (!last) return (a[MARK] == COMMITTED || b[MARK] == COMMITTED) ? SAVE_INVALID : SAVE_EMPTY;
    if (op == HR_JOURNAL_PEEK) {
#ifdef HR_SAVE_BATCH
        /* Validate the record once, including its checksum and version. */
        if (query->count) {
            for (uint8_t i = 0; i < query->count; ++i) {
                if (hr_save_peek(last, query->fields[i], query->result + i)) return SAVE_FIELD;
            }
            return 0;
        }
#endif
        return hr_save_peek(last, query->field, query->result);
    }
    if (op == HR_JOURNAL_RESTORE) hr_save_restore(last);
    return 0;
}

uint8_t HR(journal)(uint8_t slot, uint8_t op, SaveQuery *query) BANKED {
    if (slot >= HR_SAVE_SLOTS || !*(const uint8_t *)0x149) return SAVE_UNAVAILABLE;
    ENABLE_RAM;
    SWITCH_RAM(0);
    uint8_t result = hr_save_transaction(slot, op, query);
    DISABLE_RAM;
    return result;
}
