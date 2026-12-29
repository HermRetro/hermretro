/* World tile coordinates. columns=0 selects 8px, otherwise 2x2 in a sheet. */
uint8_t hr_swap_at(const hr_data_t *data, uint16_t x, uint16_t y, int16_t first,
                   uint16_t columns, int16_t frames, int16_t *cursor) BANKED;
#define HR_TILE_BACKGROUND 0u
#define HR_TILE_SPRITES 1u
#define HR_TILE_NOW 2u
#define HR_TILE_BANK1 4u
#define HR_MAP_BACKGROUND 0u
#define HR_MAP_WINDOW 1u
#define HR_MAP_ATTRIBUTES 2u
/* Offset is in bytes, aligned to 16. Zero means no tile was transferred. */
uint8_t hr_load_tiles(const hr_data_t *data, uint32_t offset, uint8_t first, uint8_t count,
                      uint8_t flags) BANKED;
uint8_t hr_load_map(const hr_data_t *data, uint32_t offset, uint8_t x, uint8_t y, uint8_t width,
                    uint8_t height, uint8_t flags) BANKED;
