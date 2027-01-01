/* The converter generates a banked function per independently timed track.
   A deferred track retries the same frame once capacity becomes available. */
#include "game_cycles.h"

void HR(animate)(void) BANKED {
    hr_play_cycles();
}
