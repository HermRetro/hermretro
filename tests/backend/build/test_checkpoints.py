"""Exact source excerpts without a Python character lookup for every matching character."""

import unittest

from backend.build import checkpoints


class CountedText(str):
    lookups = 0

    def __getitem__(self, index):
        if isinstance(index, int):
            self.lookups += 1
        return super().__getitem__(index)


class SourceChange(unittest.TestCase):
    def assert_change(self, current, old, expected):
        text = CountedText(current)
        self.assertEqual(checkpoints._change(text, old), expected)
        self.assertLess(text.lookups, len(text) // 8)

    def test_edit_across_block_boundaries_keeps_whole_lines(self):
        for offset in (-1, 0, 1):
            with self.subTest(offset=offset):
                size = 32768 + offset
                prefix = "a" * (size - 1) + "\n"
                suffix = "\r\n" + "b" * (size - 2)
                self.assert_change(
                    prefix + "é水🌱" + suffix,
                    prefix + "old value" + suffix,
                    {"line": 2, "current": "é水🌱\r\n", "previous": "old value\r\n"},
                )

    def test_insertion_and_deletion_never_rescan_a_repeated_prefix(self):
        text = "data\n" * 20000
        self.assert_change(text + "data\n", text, {"line": 20001, "current": "data\n", "previous": ""})
        self.assert_change(text, text + "data\n", {"line": 20001, "current": "", "previous": "data\n"})

    def test_edit_on_the_first_line_respects_the_combined_excerpt_limit(self):
        suffix = "\n" + "data\n" * 20000
        old = "a" * 299
        new = "🌱" * 299
        self.assert_change(new + suffix, old + suffix, {"line": 1, "current": new + "\n", "previous": old + "\n"})
        self.assert_change(new + "!" + suffix, old + suffix, {"line": 1})
