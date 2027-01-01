"""Bounded PCM evidence for replay windows and paired inputs. Never retain audio buffers."""

import hashlib

from . import inspect_hw
from .protocol import APU_CHANNELS


def samples(worker):
    sound = worker.emulator.sound
    raw = sound.raw_buffer[:sound.raw_buffer_head]
    if len(raw) < 4 or len(raw) % 2:
        return None, False
    # Different constant offsets on the two stereo sides are still silence.
    return raw, any(min(side) != max(side) for side in (raw[::2], raw[1::2]))


class StepSignal:
    """Distinguish a new signal from the same background playing on both paths."""
    def __init__(self, start):
        self.start = start
        self.frames = self.signal = 0
        self.first = None
        self.digest = hashlib.sha256()

    def sample(self, worker):
        raw, active = samples(worker)
        if raw is None:
            return
        self.frames += 1
        self.digest.update(len(raw).to_bytes(4, "little"))
        self.digest.update(bytes(raw))
        if active:
            if self.first is None:
                self.first = worker.frame
            self.signal += 1

    def report(self):
        return {"frames": self.frames, "signalFrames": self.signal, "firstSignal": self.first,
                "pcmSha256": self.digest.hexdigest()}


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
        raw, active = samples(worker)
        if raw is None:
            self.missing = True
            return
        self.frames += 1
        if not active:
            return
        self.signal += 1
        for channel in inspect_hw.audio(worker, {})["channels"]:
            if channel["active"]:
                self.channels[channel["channel"]] += 1

    def report(self):
        return {"frames": self.frames, "signalFrames": self.signal, "activeDuringSignal": self.channels,
                "missing": self.missing}
