# Game Boy display limits

- Screen: 160 × 144 pixels, or 20 × 18 background tiles.
- Background/window tiles: 8 × 8 pixels, two bits per pixel, four color indices.
- CGB background palettes: eight independent palettes of four colors each.
- CGB object palettes: eight additional palettes of four entries each. Object
  color index zero is transparent, so each hardware object has three opaque colors.
- Color encoding: little-endian RGB555 with five bits each for red, green, blue.
  Quantize an 8-bit channel to a five-bit value before comparing the final palette.
  Nearby desktop RGB colors may collapse to the same hardware color.
- Hardware objects: either 8 × 8 or 8 × 16 pixels. OAM has 40 entries, and the
  PPU selects no more than 10 objects on any single horizontal scanline.
- A 16 × 16 character is commonly composed of two 8 × 16 hardware objects. Five
  such characters aligned on one scanline can consume its entire object allowance.
  Wider bosses, projectiles, particles, and overlapping effects increase pressure.
- An object hidden only by moving its X coordinate off-screen may still consume a
  scanline slot because selection uses its Y coordinate.
- CGB background attributes select one palette and can flip an individual tile.
  Hardware capability does not mean every editor mode exposes or enables it.
