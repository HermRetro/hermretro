/* Optional model probes share the main bus and stack checks. Keep a fixed
   WRAM/VRAM record size without reading past the smaller DMG allocations. */
static bool choose_model(const char *name, GB_model_t *model) {
    static const struct { const char *name; GB_model_t value; } options[] = {
        {"dmg", GB_MODEL_DMG_B}, {"mgb", GB_MODEL_MGB}, {"cgb", GB_MODEL_CGB_E},
        {"agb", GB_MODEL_AGB}, {"sgb", GB_MODEL_SGB}, {"pal", GB_MODEL_SGB_PAL},
        {"sgb2", GB_MODEL_SGB2},
    };
    for (size_t i = 0; i < sizeof options / sizeof *options; ++i) {
        if (strcmp(name, options[i].name)) continue;
        *model = options[i].value;
        return true;
    }
    return false;
}

static void padded(const uint8_t *data, size_t size, size_t total) {
    static const uint8_t zero[0x8000];
    if (size > total || total > sizeof zero) exit(8);
    fwrite(data, 1, size, stdout);
    fwrite(zero, 1, total - size, stdout);
}

static struct { unsigned frame, command; } packets[256];
static unsigned packet_count;

static void joypad_write(GB_gameboy_t *gb, uint8_t value, unsigned frame) {
    if (!GB_is_hle_sgb(gb)) return;
    GB_sgb_t *sgb = gb->sgb;
    unsigned old = (gb->io_registers[GB_IO_JOYP] >> 4) & 3;
    if (!sgb->ready_for_write || !sgb->ready_for_stop || old == 0 || old == 3 || (value & 0x30) != 0x30)
        return;
    /* The final stop bit commits one packet to the receiver. */
    if (packet_count == sizeof packets / sizeof *packets) exit(9);
    packets[packet_count].command = sgb->command[0] >> 3;
    packets[packet_count++].frame = frame;
}

static void sgb_report(GB_gameboy_t *gb) {
    if (!GB_is_hle_sgb(gb)) return;
    GB_sgb_t *sgb = gb->sgb;
    printf(",\"mask\":%u,\"packets\":[", sgb->mask_mode);
    for (unsigned i = 0; i < packet_count; i++)
        printf("%s[%u,%u]", i ? "," : "", packets[i].frame, packets[i].command);
    printf("],\"palettes\":[");
    for (unsigned i = 0; i < 16; i++)
        printf("%s%u", i ? "," : "", sgb->effective_palettes[i]);
    printf("],\"regions\":\"");
    for (unsigned i = 0; i < 360; i++) printf("%u", sgb->attribute_map[i]);
    printf("\"");
}
