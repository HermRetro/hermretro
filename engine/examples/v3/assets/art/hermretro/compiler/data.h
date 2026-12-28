/* The index lives in fixed ROM. Only a page's byte array is banked. */
typedef struct {
    uint8_t bank;
    const uint8_t *bytes;
} hr_page_t;
typedef struct {
    uint32_t size;
    hr_page_t pages[];
} hr_data_t;

uint8_t hr_read(const hr_data_t *data, uint32_t offset) NONBANKED;
uint8_t hr_copy(const hr_data_t *data, uint32_t offset, void *dest, uint16_t count) NONBANKED;
