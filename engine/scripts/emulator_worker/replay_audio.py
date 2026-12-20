"""Bounded PCM evidence from the end of a replay. Never retain a game's audio buffers."""

from . import inspect_hw
from .protocol import APU_CHANNELS


class AudioWindow:
    def __init__(self, frames, end, emulated):
        if type(frames) is not int or not 1 <= frames <= 120:
            raise ValueError("audioFrames must be an integer from 1 to 120")
        if not emulated:
            raise ValueError("Record again with sound emulation before testing audio")
        if end < frames:
            raise ValueError(f"Audio needs {frames} frames but this replay ends at frame {end}")
        self.start = end - frames
        self.frames = 0
        self.signal = 0
        self.channels = {name: 0 for name, _, _ in APU_CHANNELS}
        self.missing = False

    def sample(self, worker):
        sound = worker.emulator.sound
        # Compare within each stereo side. Different constant offsets are still silence.
        raw = sound.raw_buffer[:sound.raw_buffer_head]
        if len(raw) < 4 or len(raw) % 2:
            self.missing = True
            return
        self.frames += 1
        if all(min(side) == max(side) for side in (raw[::2], raw[1::2])):
            return
        self.signal += 1
        for channel in inspect_hw.audio(worker, {})["channels"]:
            if channel["active"]:
                self.channels[channel["channel"]] += 1

    def report(self):
        return {"frames": self.frames, "signalFrames": self.signal, "activeDuringSignal": self.channels,
                "missing": self.missing}
