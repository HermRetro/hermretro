/* Development only. Compile against SameBoy's core in a temporary directory.
   Sample the bus at the time of the access, not once per rendered frame. */
#include <Core/gb.h>
#include <Core/random.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "models.h"

enum { VRAM, OAM, PALETTE, DMA, LCD_OFF, SRAM_OFF, COUNT };
static unsigned faults[COUNT], frames, writes, transfers, first_pc, pc, first_frame;
static unsigned min_sp = 0xE000;
static unsigned drop_write;
static uint8_t *keys;
static unsigned players = 1;
static unsigned length;
static bool latched;
static bool lcd_written;
static uint32_t pixels[256 * 224];
static uint8_t journal[HR_MAX_WRITES][3];

static void fault(unsigned kind) {
    if (!first_pc) {
        first_pc = pc;
        first_frame = frames;
    }
    faults[kind]++;
}

static void instruction(GB_gameboy_t *gb, uint16_t address, uint8_t op) {
    if (!gb->boot_rom_finished) return;
    pc = address;
    lcd_written = false;
    uint16_t sp = gb->registers[GB_REGISTER_SP];
    if (sp >= 0xC000 && sp < min_sp) min_sp = sp;
}

static bool writing(GB_gameboy_t *gb, uint16_t a, uint8_t value) {
    if (!gb->boot_rom_finished) return true;
    if (a == 0xFF00) joypad_write(gb, value, frames);
    /* SameBoy 1.0.5's GB_CONFLICT_SGB_LCDC emits new, old, new for one
       CPU store. The second falling edge sees an already reset scanline. */
    if (a == 0xFF40 && GB_is_sgb(gb)) {
        if (lcd_written) return true;
        lcd_written = true;
    }
    if (a >= 0x8000 && a < 0xA000) {
        GB_display_sync(gb);
        if (gb->vram_write_blocked) fault(VRAM);
    } else if (a >= 0xFE00 && a < 0xFEA0) {
        GB_display_sync(gb);
        if (gb->oam_write_blocked) fault(OAM);
    } else if (a == 0xFF69 || a == 0xFF6B) {
        GB_display_sync(gb);
        if (gb->cgb_palettes_blocked) fault(PALETTE);
    } else if (a == 0xFF40 && !(value & 0x80) && (gb->io_registers[GB_IO_LCDC] & 0x80)) {
        GB_display_sync(gb);
        if (gb->current_line < 144) fault(LCD_OFF);
    } else if (a == 0xFF55 || a == 0xFF46) {
        transfers++;
    } else if (a >= 0xA000 && a < 0xC000) {
        if (!gb->mbc_ram_enable) fault(SRAM_OFF);
        /* A missed write leaves the CPU running. Log only writes reaching SRAM. */
        if (drop_write && !--drop_write) return false;
        if (writes < HR_MAX_WRITES) {
            journal[writes][0] = a & 255;
            journal[writes][1] = (a >> 8) - 0xA0;
            journal[writes][2] = value;
        }
        writes++;
    }
    return true;
}

static uint8_t reading(GB_gameboy_t *gb, uint16_t address, uint8_t value) {
    /* GDMA reads its source via the bus but writes VRAM directly. */
    if (gb->boot_rom_finished && gb->hdma_in_progress && !gb->in_dma_read) {
        GB_display_sync(gb);
        if (gb->vram_write_blocked) fault(DMA);
    }
    return value;
}

static void vblank(GB_gameboy_t *gb, GB_vblank_type_t type) {
    if (!gb->boot_rom_finished || frames == length) return;
    /* A mask takes effect over the interval after the VBlank that latched it. */
    if (latched) ++frames;
    if (frames < length) {
        for (unsigned player = 0; player < players; ++player)
            GB_set_key_mask_for_player(gb, keys[player * length + frames], player);
    }
    latched = true;
}

static void quiet(GB_gameboy_t *gb, const char *message, GB_log_attributes_t attr) {}

static uint32_t rgb(GB_gameboy_t *gb, uint8_t r, uint8_t g, uint8_t b) {
    return ((uint32_t)r << 16) | ((uint32_t)g << 8) | b;
}

int ports(const char *mode, const char *boot, const char *rom, const char *peer, unsigned length);

int main(int argc, char **argv) {
    if ((argc == 6 || argc == 7) && !strcmp(argv[1], "--ports"))
        return ports(argv[2], argv[3], argv[4], argc == 7 ? argv[6] : argv[4], strtoul(argv[5], NULL, 10));
    GB_model_t model = GB_MODEL_CGB_E;
    if (argc < 8 || argc > 10 || (argc >= 9 && !choose_model(argv[8], &model))) return 2;
    if (argc == 10) players = strtoul(argv[9], NULL, 10);
    if (!players || players > 4) return 2;
    drop_write = strtoul(argv[7], NULL, 10);
    bool render = atoi(argv[5]) != 0;
    length = strtoul(argv[3], NULL, 10);
    if (!length || length > 36000) return 2;
    int fill = atoi(argv[4]);
    GB_random_seed(1);
    GB_gameboy_t *gb = GB_init(GB_alloc(), model);
    GB_set_border_mode(gb, GB_BORDER_SGB);
    /* Frame-exact input replays need settled contacts. Keep physical switch
       chatter enabled for raw audits and an independent stress pass. */
    GB_set_emulate_joypad_bouncing(gb, atoi(argv[6]) != 0);
    GB_set_log_callback(gb, quiet);
    if (GB_load_boot_rom(gb, argv[1]) || GB_load_rom(gb, argv[2])) return 3;
    keys = malloc(players * length);
    if (!keys || fread(keys, length, players, stdin) != players) return 4;
    if (fill >= 0) memset(gb->ram, fill, gb->ram_size);
    if (gb->mbc_ram_size) {
        memset(gb->mbc_ram, 0xFF, gb->mbc_ram_size);
        size_t count = fread(gb->mbc_ram, 1, gb->mbc_ram_size, stdin);
        if (count && count != gb->mbc_ram_size) return 5;
    }
    GB_set_pixels_output(gb, pixels);
    GB_set_rgb_encode_callback(gb, rgb);
    GB_set_color_correction_mode(gb, GB_COLOR_CORRECTION_DISABLED);
    GB_set_rendering_disabled(gb, !render);
    GB_set_turbo_mode(gb, true, true);
    GB_set_vblank_callback(gb, vblank);
    GB_set_execution_callback(gb, instruction);
    GB_set_write_memory_callback(gb, writing);
    GB_set_read_memory_callback(gb, reading);
    uint64_t remaining = 8388608ull * 15 + 160000ull * length;
    while (frames < length) {
        unsigned cycles = GB_run(gb);
        if (cycles > remaining) return 6;
        remaining -= cycles;
    }
    if (drop_write) return 7; /* Never reached the requested fault. */
    printf("{\"frames\":%u,\"minSP\":%u,\"transfers\":%u,\"sramWrites\":%u,\"sramBytes\":%u,"
           "\"pc\":%u,\"firstFrame\":%u,\"vram\":%u,\"oam\":%u,\"palette\":%u,"
           "\"dma\":%u,\"lcdOff\":%u,\"sramOff\":%u",
           frames, min_sp, transfers, writes, gb->mbc_ram_size, first_pc, first_frame,
           faults[VRAM], faults[OAM], faults[PALETTE], faults[DMA], faults[LCD_OFF], faults[SRAM_OFF]);
    sgb_report(gb);
    printf("}\n");
    padded(gb->ram, gb->ram_size, 0x8000);
    padded(gb->vram, gb->vram_size, 0x4000);
    fwrite(gb->oam, 1, 160, stdout);
    if (gb->mbc_ram_size) fwrite(gb->mbc_ram, 1, gb->mbc_ram_size, stdout);
    fwrite(journal, sizeof *journal, writes < HR_MAX_WRITES ? writes : HR_MAX_WRITES, stdout);
    if (render) fwrite(pixels, sizeof *pixels, GB_get_screen_width(gb) * GB_get_screen_height(gb), stdout);
    free(keys);
    GB_free(gb);
    GB_dealloc(gb);
    return ferror(stdout) ? 7 : 0;
}
