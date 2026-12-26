"""The Discover picker normalizes browser PNGs without decoding individual pixels."""

import random
import struct
import unittest
import zlib
from unittest.mock import patch

from backend.game import PNG_MAGIC, game_cover
from backend.publish.gateway import discover_listing as listing


def png(colour, rows):
    header = struct.pack(">IIBBBBB", 160, 144, 8, colour, 0, 0, 0)
    return (
        PNG_MAGIC
        + listing._chunk(b"IHDR", header)
        + listing._chunk(b"IDAT", zlib.compress(rows))
        + listing._chunk(b"IEND", b"")
    )


class DiscoverPng(unittest.TestCase):
    def test_up_rows_match_the_decoder_without_building_pixel_tuples(self):
        rng = random.Random(42)
        for colour, channels in ((2, 3), (6, 4)):
            rows = bytearray()
            for y in range(144):
                row = bytearray(rng.randbytes(160 * channels))
                # The first column accumulates 144 * 255 without carrying into its neighbour.
                row[:2] = b"\xff\0"
                if channels == 4:
                    row[3::4] = bytes([255 if y == 0 else 0]) * 160
                rows.extend(b"\x02" + row)
            image = png(colour, rows)
            with self.subTest(colour=colour):
                with patch.object(game_cover, "decode_png", side_effect=AssertionError):
                    clean = listing._normalize(image, "")
                self.assertEqual(game_cover.decode_png(clean), game_cover.decode_png(image))

    def test_one_different_filter_keeps_the_whole_image_on_the_decoder(self):
        red = b"\xff\0\0" * 160
        rows = b"\x02" + red + (b"\x02" + bytes(480)) * 142
        up = png(2, rows + b"\x02" + bytes(480))
        mixed = png(2, rows + b"\0" + red)
        with patch.object(game_cover, "decode_png", wraps=game_cover.decode_png) as decode:
            self.assertEqual(listing._normalize(up, ""), listing._normalize(mixed, ""))
            decode.assert_called_once_with(mixed)

    def test_up_alpha_is_checked_after_reconstruction(self):
        first = b"\x02" + b"\0\0\0\xff" * 160
        rows = first + (b"\x02" + bytes(640)) * 143
        with patch.object(game_cover, "decode_png", side_effect=AssertionError):
            with self.assertRaises(listing.JobError):
                listing._normalize(png(6, rows[:-1] + b"\x01"), "not opaque")
