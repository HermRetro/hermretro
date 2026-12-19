#ifndef CAMERA_H
#define CAMERA_H

#include <stdint.h>

/* Follow one axis in pixels. Keep target inside the screen band [near_edge, far_edge],
   moving at most step per update (0 snaps). Limit is the last legal camera origin,
   e.g. world width minus 160. A nonpositive limit pins the view to 0. */
int16_t camera_follow(int16_t origin, int16_t target, uint8_t near_edge, uint8_t far_edge,
                      int16_t limit, uint8_t step);

#endif
