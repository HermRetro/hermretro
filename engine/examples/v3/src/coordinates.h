#ifndef HR_COORDINATES_H
#define HR_COORDINATES_H
#include <stdint.h>

/* A full screen, including offscreen spawns, fits in signed sixteenths.
   For a long room keep a wider accumulator. Widen BEFORE multiplying.
   SDCC arithmetic right shift rounds negative positions towards the left. */
typedef int16_t hr_coord_t;  /* -2048 through 2047 + 15/16 pixels */
typedef int32_t hr_world_t;  /* -8388608 through 8388607 + 255/256 pixels */
#define HR_Q4(pixels) ((hr_coord_t)((uint16_t)(pixels) * 16u))
#define HR_PX4(value) ((hr_coord_t)(value) >> 4)
#define HR_Q8(pixels) ((hr_world_t)(pixels) * 256L)
#define HR_PX8(value) ((hr_world_t)(value) >> 8)
#endif
