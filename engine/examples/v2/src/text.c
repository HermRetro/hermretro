#include <string.h>
#include "runtime.h"

#define LINE 142
#define PANEL_ROWS 6
static uint8_t panel[32 * PANEL_ROWS];

static uint8_t printable(uint8_t c) {
    return c >= 32 && c < 128 ? c : '?';
}

static void put(uint8_t x, uint8_t y, uint8_t tile) {
    uint16_t at;
    if (x >= 32 || y >= 64) return;
    if (y & WIN) {
        y -= WIN;
        if (y < PANEL_ROWS) panel[(y << 5) + x] = tile;
        set_win_tile_xy(x, y, tile);
        return;
    }
    at = ((uint16_t)y << 5) + x;
    cells[at] = tile;
    attrs[at] = TEXT_PALETTE;
    cells_changed = 1;
}
void text(uint8_t x, uint8_t y, const char *s) {
    uint8_t at = x;
    uint8_t limit = y < WIN ? WIN : 64;
    for (; *s && y < limit; s++) {
        if (*s == '\n') { at = x; y++; }
        else if (at < 32) put(at++, y, printable(*s) + GLYPH);
    }
}
uint8_t choose(uint8_t x, uint8_t y, const char *lines, void (*draw)(void)) {
    uint8_t n = 1, at = 0, i, step, row = y;
    const char *s;
    uint8_t limit = y < WIN ? WIN : 64;
    if (x > 29 || y >= limit || !*lines) return 255;
    for (s = lines; *s && n < 32; s++) if (*s == '\n') n++;
    step = n > 4 ? 1 : 2;                               /* a free row between the lines of a short menu */
    if (y + (n - 1) * step >= limit) return 255;
    for (s = lines, i = x + 2; *s && row < limit; s++) {
        if (*s == '\n') { i = x + 2; row += step; }
        else if (i < 32) put(i++, row, printable(*s) + GLYPH);
    }
    for (;;) {
        for (i = 0, row = y; i != n; i++, row += step) put(x, row, GLYPH + (i == at ? '>' : ' '));
        do {
            if (draw) { draw(); frame(); } else wait(1);
        } while (!pressed);
        if (pressed & J_DOWN) at = at + 1 == n ? 0 : at + 1;
        if (pressed & J_UP) at = at ? at - 1 : n - 1;
        if (pressed & (J_A | J_START | J_B)) break;
    }
    if (pressed & J_B) at = 255;
    pressed = 0;
    return at;
}
void num(uint8_t x, uint8_t y, uint16_t value, uint8_t digits) {
    static const uint16_t tens[] = {1, 10, 100, 1000, 10000};
    const uint16_t *p;
    uint8_t d;
    if (digits > 5) digits = 5;
    p = &tens[digits];
    if (digits && digits < 5) while (value >= *p) value -= *p;
    while (digits-- && x < 32) {
        p--;
        for (d = '0'; value >= *p; d++) value -= *p;
        put(x++, y, GLYPH + d);
    }
}
void window(uint8_t line) {
    scene_lines = line > 119 && line < 144 ? line : 144;
    WY_REG = line;
    WX_REG = 7;
    if (line > 143) HIDE_WIN; else SHOW_WIN;
}
static void wipe_window(uint8_t rows) {
    VBK_REG = 1; fill_win_rect(0, 0, 32, rows, 0x80 | TEXT_PALETTE);
    VBK_REG = 0; fill_win_rect(0, 0, 32, rows, (uint8_t)(GLYPH + ' '));
}
void clear_window(void) {
    wipe_window(18);
    memset(panel, GLYPH + ' ', sizeof panel);
}
/* ---- say(): letters as wide as they are, drawn into letter tiles that the background does not show ---- */
#define LETTER_TILES 72
static uint8_t spare[LETTER_TILES + 4], page, framed;
static uint8_t inks[32], shades[32];            /* the two columns of cells under the pen */
static uint8_t pen, across, shortest;

static void find_spare(void) {
    static uint8_t used[12];
    const uint8_t *c = cells, *a = attrs;
    uint16_t left = 1024;
    uint8_t n = 0, t;
    memset(used, 0, sizeof used);
    do {
        t = *c++ - (GLYPH + 32);
        if (!(*a++ & 8) && t < 96) used[t >> 3] |= 1 << (t & 7);
    } while (--left);
    for (t = 1; t != 95 && n != sizeof spare; t++) if (!(used[t >> 3] & 1 << (t & 7))) spare[n++] = GLYPH + 32 + t;
    page = n >= LETTER_TILES ? 3 : 2;
    framed = n == sizeof spare;
}

/* Top left corner, rail, side and a rail with a prompt. Mirror the other
   edges with CGB attributes. Leave background letters untouched. */
#define EDGE(bits) (0xff ^ (bits)), (bits)
#define LIGHT(bits) 0xff, (bits)
static const uint8_t trim[] = {
    EDGE(0), EDGE(0), EDGE(0), EDGE(0x0f), EDGE(0x10), LIGHT(4), EDGE(0x10), EDGE(0x10),
    EDGE(0), EDGE(0), EDGE(0), EDGE(0xff), EDGE(0), EDGE(0), EDGE(0), EDGE(0),
    EDGE(0x10), EDGE(0x10), EDGE(0x10), EDGE(0x10), EDGE(0x10), EDGE(0x10), EDGE(0x10), EDGE(0x10),
    EDGE(0), EDGE(0), LIGHT(8), LIGHT(0x1c), LIGHT(0x3e), EDGE(0), EDGE(0), EDGE(0)
};

static void border(void) {
    uint8_t y, i;
    const uint8_t *tiles = spare + LETTER_TILES;
    for (i = 0; i < 4; i++) set_bkg_data(tiles[i], 1, trim + i * 16);
    for (y = 0; y <= 5; y += 5) {
        set_win_tile_xy(0, y, tiles[0]);
        fill_win_rect(1, y, 18, 1, tiles[1]);
        set_win_tile_xy(19, y, tiles[0]);
    }
    fill_win_rect(0, 1, 1, 4, tiles[2]);
    fill_win_rect(19, 1, 1, 4, tiles[2]);
    VBK_REG = 1;
    fill_win_rect(19, 0, 1, 5, 0xa0 | TEXT_PALETTE);
    fill_win_rect(0, 5, 19, 1, 0xc0 | TEXT_PALETTE);
    set_win_tile_xy(19, 5, 0xe0 | TEXT_PALETTE);
    VBK_REG = 0;
}
static uint8_t line_of(const char *s, const char *end, uint8_t most) {   /* letters of s that fit one line, across pixels wide */
    uint8_t n = 0, fit = 0, x = 0;
    for (;; n++) {
        if (s + n == end || s[n] == '\n') { across = x; return n; }
        if (s[n] == ' ') { fit = n; across = x; }
        x += page == 2 ? 8 : art_letters[printable(s[n]) - 32] & 15;
        if (x > most) {
            if (fit) return fit;
            across = most;
            return n;
        }
    }
}
static const char *next_line(const char *s, const char *end, uint8_t most) {
    s += line_of(s, end, most);
    return s != end && *s <= ' ' ? s + 1 : s;
}
static uint8_t lines_of(const char *s, const char *end, uint8_t most) {
    uint8_t n = 0;
    for (shortest = LINE; s != end && n < 252; n++) {
        s = next_line(s, end, most);
        if (across < shortest) shortest = across;
    }
    return n;
}
static const char *sentence(const char *s) {
    for (; *s && *s != '\f'; s++) if (s[1] == ' ' && (*s == '.' || *s == '!' || *s == '?')) return s + 1;
    return s;
}
static void show_cells(uint8_t column, uint8_t top, uint8_t from) {      /* one column of the line that starts top pixels down */
    uint8_t row = top >> 3, tile[16], n, i, *t;
    for (;;) {
        n = spare[(row << 4) + (row << 1) + column];
        for (t = tile, i = 8; i; i--, from++) { *t++ = ~shades[from] | inks[from]; *t++ = inks[from] | shades[from]; }
        set_bkg_data(n, 1, tile);
        set_win_tile_xy(column + 1, row + 1, n);
        if (!(top & 7) || row != top >> 3) return;
        row++;
    }
}
static void type(uint8_t c, uint8_t top) {
    const uint8_t *g = art_font + ((uint16_t)(uint8_t)(c - 32) << 4);
    uint8_t size = art_letters[c - 32], x = pen & 7, column = pen >> 3, by = 8 + (size >> 4) - x, i = top & 7, end = i + 8, bank = CURRENT_BANK, low, high;
    uint16_t v;
    if (page == 2) { set_win_tile_xy(column + 1, (top >> 3) + 1, c + GLYPH); pen += 8; return; }
    size &= 15;
    SWITCH_ROM(BANK(art_shared));
    for (; i != end; i++) {
        low = *g++; high = *g++;
        v = (uint16_t)(uint8_t)(low & high) << by; inks[i] |= v >> 8; inks[i + 16] |= (uint8_t)v;
        v = (uint16_t)(uint8_t)(high & ~low) << by; shades[i] |= v >> 8; shades[i + 16] |= (uint8_t)v;
    }
    SWITCH_ROM(bank);
    show_cells(column, top, 0);
    pen += size;
    if (x + size < 8) return;
    if (x + size > 8) show_cells(column + 1, top, 16);
    memcpy(inks, inks + 16, 16); memset(inks + 16, 0, 16);
    memcpy(shades, shades + 16, 16); memset(shades + 16, 0, 16);
}
static const char *print_page(const char *s, const char *end, uint8_t most) {
    static const uint8_t tops[] = {12, 4, 20, 0, 12, 24, 8, 0, 16};      /* where the lines of a page start: of one, two, three; plain ones */
    uint8_t lines = lines_of(s, end, most), n;
    const uint8_t *top;
    if (lines > page) lines = page;
    top = page == 2 ? &tops[5 + lines] : lines == 3 ? &tops[3] : &tops[lines - 1];
    fill_win_rect(1, 1, 18, 4, (uint8_t)(GLYPH + ' '));
    set_win_tile_xy(18, 5, framed ? spare[LETTER_TILES + 1] : (uint8_t)(GLYPH + ' '));
    for (; lines; lines--, top++) {
        pen = 0;
        memset(inks, 0, 32); memset(shades, 0, 32);
        for (n = line_of(s, end, most); n; n--) {
            type(printable(*s++), *top);
            if (!(held & J_B)) frame();
        }
        if (s != end && *s <= ' ') s++;
    }
    do {
        if (framed) set_win_tile_xy(18, 5, spare[LETTER_TILES + (tick & 16 ? 3 : 1)]);
        else set_win_tile_xy(18, 5, (uint8_t)(GLYPH + (tick & 16 ? 127 : ' ')));
        frame();
    } while (!(pressed & (J_A | J_B | J_START)));
    return s;
}
void say(const char *s) {
    uint8_t line = WY_REG, was = LCDC_REG & 0x20, bank = CURRENT_BANK, wide, w, n, best, count, seen;
    const char *end, *more;
    hold_sprites();
    find_spare();
    wipe_window(PANEL_ROWS);
    if (framed) border();
    window(96);
    while (*s) {
        if (*s == '\f') {
            ++s;
            continue;
        }
        for (end = sentence(s); *end == ' '; end = more) {      /* as many whole sentences as one page takes */
            more = sentence(end + 1);
            if (lines_of(s, more, LINE) > page) break;
        }
        n = lines_of(s, end, LINE);
        while (n > page && n % page) n++;
        for (best = seen = 0, wide = w = LINE; w > 55; w -= 8) {   /* full pages first, then the width that leaves no word alone */
            count = lines_of(s, end, w);
            if (count > n) break;
            if (count != seen) { seen = count; best = 0; }
            if (shortest > best) { best = shortest; wide = w; }
        }
        while (s != end) s = print_page(s, end, wide);
        while (*s == ' ' || *s == '\f') s++;
    }
    release_sprites();
    pressed = 0;
    wipe_window(PANEL_ROWS);
    SWITCH_ROM(BANK(art_shared));
    load_tiles((uint8_t)(GLYPH + 32), 96, art_font, 0);
    SWITCH_ROM(bank);
    set_win_tiles(0, 0, 32, PANEL_ROWS, panel);
    window(was ? line : 144);
}
