import struct
import unittest
import zlib

from backend.game import game_cover


def png(width, height, colour, rows, *, depth=8, palette=None, transparency=None):
    def chunk(kind, body):
        return struct.pack(">I", len(body)) + kind + body + struct.pack(">I", zlib.crc32(kind + body))

    header = struct.pack(">IIBBBBB", width, height, depth, colour, 0, 0, 0)
    data = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", header)
    if palette:
        data += chunk(b"PLTE", palette)
    if transparency:
        data += chunk(b"tRNS", transparency)
    return data + chunk(b"IDAT", zlib.compress(rows)) + chunk(b"IEND", b"")


class PngSampling(unittest.TestCase):
    def test_rgb_and_rgba_match_full_decode_at_exact_scales_and_other_sizes(self):
        for width, height, scale in ((3, 2, 1), (6, 4, 2), (12, 8, 4), (6, 6, 1), (7, 4, 1), (2, 1, 1)):
            for colour, channels in ((2, 3), (6, 4)):
                with self.subTest(width=width, height=height, colour=colour):
                    rows = b"".join(b"\0" + bytes(range(y, y + width * channels)) for y in range(height))
                    data = png(width, height, colour, rows)
                    _, _, pixels = game_cover.decode_png(data)
                    expected = b"".join(
                        bytes(pixels[y * width + x]) for y in range(0, height, scale) for x in range(0, width, scale)
                    )
                    self.assertEqual(game_cover.sample_png(data, (3, 2)), (width // scale, expected))

    def test_equivalent_encodings_match_including_transparency_and_filtered_rows(self):
        rgb = b"\x11\x11\x11\x22\x22\x22"
        rgba = b"\x11\x11\x11\0\x22\x22\x22\xff"
        for data in (
            png(2, 1, 6, b"\0" + rgba),
            png(2, 1, 6, b"\1" + rgba[:4] + b"\x11\x11\x11\xff"),
            png(2, 1, 2, b"\0" + rgb, transparency=struct.pack(">HHH", 17, 17, 17)),
            png(2, 1, 3, b"\0\x40", depth=1, palette=rgb, transparency=b"\0"),
            png(2, 1, 0, b"\0\x12", depth=4, transparency=b"\0\1"),
            png(2, 1, 4, b"\0\x11\0\x22\xff"),
        ):
            with self.subTest(data=data):
                self.assertEqual(game_cover.sample_png(data, (2, 1)), (2, rgba))

    def test_damage_in_an_unsampled_row_is_still_an_error(self):
        for data in (
            png(2, 2, 2, bytes(7) + b"\5" + bytes(6)),
            png(2, 2, 6, bytes(17)),
            png(2, 2, 3, bytes(5) + b"\1", palette=bytes(3)),
        ):
            with self.subTest(data=data), self.assertRaises(game_cover.PngError):
                game_cover.sample_png(data, (1, 1))
