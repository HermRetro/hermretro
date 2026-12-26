import io
import unittest

from backend.player import mp4
from tests.backend.player.mp4_files import HEADER, NO_KEY_FRAME, fragment, read, recording


def made_ordinary(data):
    file = io.BytesIO(data)
    return file.getvalue() if mp4.make_ordinary(file) else None


class Mp4Test(unittest.TestCase):
    def test_every_sample_keeps_its_bytes_and_lasts_until_the_next(self):
        picture, sound = read(made_ordinary(recording(3)))
        self.assertEqual(
            picture.samples,
            [
                (round((1500 * n + 500 * i) / 30_000, 4), f"picture {n} {name}".encode(), i == 0)
                for n in range(3)
                for i, name in enumerate(("a", "bc", "def"))
            ],
        )
        self.assertEqual(
            sound.samples,
            [
                (round((5760 * n + 2880 * i) / 48_000, 4), f"sound {n} {name}".encode(), True)
                for n in range(3)
                for i, name in enumerate(("a", "bc"))
            ],
        )
        self.assertEqual((picture.kind, picture.lasts, sound.kind, sound.lasts), ("vide", 0.15, "soun", 0.36))

    def test_a_clip_out_of_the_middle_starts_with_its_picture(self):
        for after in (-0.025, 0, 0.025):
            with self.subTest(sound_after=after):
                picture, sound = read(made_ordinary(recording(2, start=3600, sound_after=after)))
                self.assertEqual((picture.samples[0][0], sound.samples[0][0]), (0, after))
                self.assertEqual((picture.lasts, sound.lasts), (0.1, 0.24 + after))

    def test_playing_can_start_only_at_a_key_frame(self):
        last = fragment([3000, (500, b"a"), (500, b"b")], [], first=NO_KEY_FRAME)
        picture, _ = read(made_ordinary(recording(2) + last))
        self.assertEqual([key for _, _, key in picture.samples], [True, False, False] * 2 + [False, False])

    def test_a_recording_cut_off_anywhere_keeps_its_whole_fragments(self):
        whole = [len(HEADER), *(len(recording(n)) for n in (1, 2, 3))]
        for size in range(len(recording(3)) + 1):
            kept = sum(size >= end for end in whole[1:])
            with self.subTest(size=size):
                made = made_ordinary(recording(3)[:size])
                self.assertEqual(made, made_ordinary(recording(kept)) if kept else None)
        long = fragment([1500, (500, bytes(5000))], [])[:-1]
        self.assertEqual(made_ordinary(recording(1) + long), made_ordinary(recording(1)))

    def test_an_interruption_even_partway_through_the_new_header_loses_nothing(self):
        class Stops(io.BytesIO):
            writes = 0

            def write(self, data):
                if self.writes == stop_at:
                    super().write(data[:cut])
                    raise OSError("stopped")
                self.writes += 1
                return super().write(data)

        expected = made_ordinary(recording(3))
        for stop_at, cut in [(0, 90), (0, -1), *((1, n) for n in range(17))]:
            with self.subTest(stop_at=stop_at, cut=cut):
                file = Stops(recording(3))
                with self.assertRaises(OSError):
                    mp4.make_ordinary(file)
                self.assertEqual(made_ordinary(file.getvalue()), expected)

    def test_an_index_is_complete_before_the_header_changes(self):
        class ShortWrite(io.BytesIO):
            def write(self, data):
                return super().write(data[:-1])

        file = ShortWrite(recording(2))
        with self.assertRaises(OSError):
            mp4.make_ordinary(file)
        self.assertEqual(made_ordinary(file.getvalue()), made_ordinary(recording(2)))

    def test_a_marker_without_the_matching_file_and_index_cannot_change_an_ordinary_video(self):
        ordinary = made_ordinary(recording(2))
        first = int.from_bytes(ordinary[:4], "big")
        for header, end in ((0, 1), (first + 1, len(recording(2))), (first, len(HEADER))):
            data = ordinary + mp4.PENDING.pack(b"hr-index", header, end)
            with self.subTest(header=header, end=end):
                self.assertEqual(made_ordinary(data), data)

    def test_leaves_other_layouts_and_ordinary_files_alone(self):
        for pictures in ([1, (500, b"a")], [0, (500, b"a")]):
            other = recording(1, start=1) + fragment(pictures, [], listed=0x705 if pictures[0] else 0x305)
            file = io.BytesIO(other)
            with self.subTest(pictures=pictures), self.assertRaises(mp4.Unsupported):
                mp4.make_ordinary(file)
            self.assertEqual(file.getvalue(), other)
        ordinary = made_ordinary(recording(2))
        self.assertEqual(made_ordinary(ordinary), ordinary)


if __name__ == "__main__":
    unittest.main()
