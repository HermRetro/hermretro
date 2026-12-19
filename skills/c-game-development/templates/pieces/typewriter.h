#ifndef TYPEWRITER_H
#define TYPEWRITER_H

#include <stdint.h>

/* Begin on a zero-terminated string in accessible ROM or RAM. Tick returns
   the next byte or 0 between glyphs. A null cursor means finished. Handle
   newlines, wrapping and glyphs yourself. For instant reveal drain with gap 0. */
typedef struct {
    const char *cursor;
    uint8_t wait;
} typewriter_t;

void typewriter_begin(typewriter_t *writer, const char *text);
uint8_t typewriter_tick(typewriter_t *writer, uint8_t gap);

#endif
