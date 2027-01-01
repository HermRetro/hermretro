"""Fill one save slot to the last byte. Each cold boot writes the next triangular number."""

from hermretro import Game

g = Game("Full slot", generation=0)
# Seven header bytes, three six-byte field headers, a counter and two buffers.
g.save.enable(slots=1).blob("page_data", 4000).blob("edge_data", 63)
g.native("""
if (ticks == 3) {
    if (!hr_restore(0)) edge_data[62] = 0;
    ++generation;
    for (uint16_t i = 0; i < 4000; ++i) page_data[i] = (uint8_t)(i + generation);
    edge_data[62] += generation;
    hr_store(0);
}
""")
g.build()
