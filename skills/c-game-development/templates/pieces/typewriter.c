#include "typewriter.h"

void typewriter_begin(typewriter_t *writer, const char *text) {
    writer->cursor = text && *text ? text : 0;
    writer->wait = 0;
}

uint8_t typewriter_tick(typewriter_t *writer, uint8_t gap) {
    uint8_t glyph;
    if (!writer->cursor) return 0;
    if (writer->wait) {
        writer->wait--;
        return 0;
    }
    glyph = (uint8_t)*writer->cursor++;
    if (!*writer->cursor) writer->cursor = 0;
    writer->wait = gap;
    return glyph;
}
