/* Only SameBoy instances exchange data here. Advance whichever CPU is
   behind so the guest has time to prepare the next serial byte. */
#include <Core/gb.h>
#include <Core/random.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    GB_gameboy_t *gb;
    uint64_t cycles;
    unsigned frame;
    uint8_t *keys;
    uint32_t pixels[160 * 144];
} Console;

static Console player[2];
static unsigned frames, bits, pulses;
static bool wire[2], damaged;
static uint32_t paper[160 * 200];
static unsigned lines, prints, completed;
static unsigned feed_top, feed_bottom;

static void quiet(GB_gameboy_t *gb, const char *message, GB_log_attributes_t attr) {}

static void vblank(GB_gameboy_t *gb, GB_vblank_type_t type) {
    if (!gb->boot_rom_finished)
        return;
    Console *p = GB_get_user_data(gb);
    if (p->frame < frames)
        GB_set_key_mask(gb, p->keys[p->frame]);
    ++p->frame;
}

static void start_bit(GB_gameboy_t *gb, bool value) { wire[gb == player[1].gb] = value; }

static bool end_bit(GB_gameboy_t *gb) {
    unsigned sender = gb == player[1].gb;
    GB_gameboy_t *peer = player[1 - sender].gb;
    bool value = GB_serial_get_data_bit(peer);
    ++bits;
    GB_serial_set_data_bit(peer, wire[sender] ^ (damaged && bits == 20));
    return value;
}

static void infrared(GB_gameboy_t *gb, bool on) {
    GB_set_infrared_input(player[1].gb, on);
    if (on)
        ++pulses;
}

static void print_image(GB_gameboy_t *gb, uint32_t *image, uint8_t height, uint8_t top, uint8_t bottom,
                        uint8_t exposure) {
    ++prints;
    feed_top = top;
    feed_bottom = bottom;
    if (height > 200)
        return;
    lines = height;
    memcpy(paper, image, 160 * height * sizeof(*image));
}

static void done(GB_gameboy_t *gb) { ++completed; }
static uint32_t rgb(GB_gameboy_t *gb, uint8_t r, uint8_t g, uint8_t b) {
    return ((uint32_t)r << 16) | ((uint32_t)g << 8) | b;
}

static bool prepare(Console *p, const char *boot, const char *rom) {
    GB_gameboy_t *gb = p->gb = GB_init(GB_alloc(), GB_MODEL_CGB_E);
    GB_set_log_callback(gb, quiet);
    GB_set_user_data(gb, p);
    if (GB_load_boot_rom(gb, boot) || GB_load_rom(gb, rom))
        return false;
    p->keys = malloc(frames);
    if (!p->keys || fread(p->keys, 1, frames, stdin) != frames)
        return false;
    GB_set_pixels_output(gb, p->pixels);
    GB_set_rgb_encode_callback(gb, rgb);
    GB_set_rendering_disabled(gb, true);
    GB_set_turbo_mode(gb, true, true);
    GB_set_vblank_callback(gb, vblank);
    return true;
}

int ports(const char *mode, const char *boot, const char *rom, const char *peer, unsigned length) {
    if (!length || length > 36000)
        return 2;
    frames = length;
    GB_random_seed(1);
    unsigned count = strcmp(mode, "print") == 0 ? 1 : 2;
    damaged = strcmp(mode, "damage") == 0;
    for (unsigned i = 0; i < count; ++i)
        if (!prepare(&player[i], boot, i ? peer : rom))
            return 3;
    GB_gameboy_t *gb = player[0].gb;
    if (count == 1)
        GB_connect_printer(gb, print_image, done);
    else {
        for (unsigned i = 0; i < count; ++i) {
            GB_set_serial_transfer_bit_start_callback(player[i].gb, start_bit);
            GB_set_serial_transfer_bit_end_callback(player[i].gb, end_bit);
        }
        GB_set_infrared_callback(gb, infrared);
    }
    uint64_t limit = 8388608ull * 15 + 160000ull * frames;
    while (player[0].frame <= frames || (count == 2 && player[1].frame <= frames)) {
        Console *p = &player[0];
        if (count == 2 && (p->frame > frames || (player[1].frame <= frames && p->cycles > player[1].cycles)))
            p = &player[1];
        p->cycles += GB_run(p->gb);
        if (p->cycles > limit)
            return 4;
    }
    printf("{\"bits\":%u,\"pulses\":%u,\"prints\":%u,\"lines\":%u,\"done\":%u,\"feed\":[%u,%u]}\n",
           bits, pulses, prints, lines, completed, feed_top, feed_bottom);
    for (unsigned i = 0; i < count; ++i) {
        Console *p = &player[i];
        fwrite(p->gb->ram, 1, 0x2000, stdout);
        free(p->keys);
        GB_free(p->gb);
        GB_dealloc(p->gb);
    }
    fwrite(paper, sizeof(*paper), lines * 160, stdout);
    return ferror(stdout) ? 5 : 0;
}
