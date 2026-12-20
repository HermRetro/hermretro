"""Only changing PCM counts as playback, even when an APU channel is active."""

import unittest
from types import SimpleNamespace
from unittest.mock import patch

from engine.scripts.emulator_worker import replay_audio


class Playback(unittest.TestCase):
    def test_mixed_signal_and_active_channels_are_separate(self):
        window = replay_audio.AudioWindow(3, 23, True)
        self.assertEqual(window.start, 20)
        levels = {"channels": [{"channel": "noise", "active": True}, {"channel": "wave", "active": False}]}
        with patch.object(replay_audio.inspect_hw, "audio", return_value=levels):
            for samples in ([0, 0, 0, 0], [2, 5, 2, 5], [3, 2, 3, 4]):
                sound = SimpleNamespace(raw_buffer=samples + [9, 9], raw_buffer_head=4)
                window.sample(SimpleNamespace(emulator=SimpleNamespace(sound=sound)))
        report = window.report()
        self.assertEqual(report["frames"], 3)
        self.assertEqual(report["signalFrames"], 1)
        self.assertEqual(report["activeDuringSignal"], {"pulse1": 0, "pulse2": 0, "wave": 0, "noise": 1})
        self.assertFalse(report["missing"])

    def test_unsupported_and_incomplete_windows_never_pass_as_silence(self):
        for frames, end, enabled in [(0, 10, True), (True, 10, True), (121, 130, True), (4, 3, True), (1, 10, False)]:
            with self.assertRaises(ValueError):
                replay_audio.AudioWindow(frames, end, enabled)
        window = replay_audio.AudioWindow(1, 5, True)
        sound = SimpleNamespace(raw_buffer=[], raw_buffer_head=0)
        window.sample(SimpleNamespace(emulator=SimpleNamespace(sound=sound)))
        self.assertTrue(window.report()["missing"])
