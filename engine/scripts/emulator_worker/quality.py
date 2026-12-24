"""HermRetro frame observations. OAM comes from the running frame, breakpoints only from a copy."""

from __future__ import annotations

import io

from . import frame_profile
from .protocol import RequestValidationError
from .watch import create_pyboy, png_sample


def _row(oam, height, frame, line):
    slots = [i for i in range(40) if 0 <= line + 16 - oam[4 * i] < height]
    row = {"frame": frame, "line": line, "peak": len(slots), "overLineSlots": slots[10:]}
    row["atRisk"] = [
        {"slot": i, "x": oam[4 * i + 1] - 8, "y": oam[4 * i] - 16,
         "tile": oam[4 * i + 2] & (0xfe if height == 16 else 0xff),
         "bank": (oam[4 * i + 3] >> 3) & 1}
        for i in slots[10:] if 0 < oam[4 * i + 1] < 168
    ][:4]
    hidden = [i for i in slots[:10] if not 0 < oam[4 * i + 1] < 168]
    if hidden:
        row["hiddenBlockers"] = hidden
    return row


class Sprites:
    """End-of-frame OAM estimates selection pressure, not which pixels the LCD actually drew."""

    def __init__(self):
        self.peak = self.full = self.over = self.excluded = 0
        self.frames = self.run = self.longest = 0
        self.examples = []
        self.worst = {}
        self.first_risk = None
        self.risk_png = None
        self.unavailable = False

    def sample(self, memory, frame, image=None):
        if self.unavailable:
            return
        try:
            self._inspect(memory, frame)
            if image is not None and self.first_risk and self.first_risk["frame"] == frame:
                # Capture before the emulator reuses the framebuffer. Never advance to get a picture.
                try:
                    self.risk_png = png_sample(image())["pngBase64"]
                except Exception:
                    pass
            self.frames += 1
        except Exception:
            # An advisory observation must never interrupt or repeat a delivered input.
            self.unavailable = True

    def _inspect(self, memory, frame):
        lcd = memory[0xff40]
        if lcd & 0x82 != 0x82:
            self.run = 0
            return
        height = 16 if lcd & 4 else 8
        oam = memory[0xfe00:0xfea0]
        lines = [0] * 144
        active = 0
        lost = []
        first_line = 144
        for offset in range(0, 160, 4):
            y = oam[offset] - 16
            if y + height <= 0 or y >= 144:
                continue
            active += 1
            selected = False
            # Even objects hidden horizontally consume the first ten slots in OAM order.
            for line in range(max(0, y), min(144, y + height)):
                lines[line] += 1
                selected |= lines[line] <= 10
                if lines[line] > 10 and line < first_line and not self.first_risk and 0 < oam[offset + 1] < 168:
                    first_line = line
            if not selected and 0 < oam[offset + 1] < 168:
                lost.append(offset // 4)
        if first_line < 144:
            self.first_risk = _row(oam, height, frame, first_line)
        if active == 40:
            self.full += 1
            if self.full == 1:
                self.first_full = frame
        peak = max(lines)
        if peak > self.peak:
            self.peak = peak
            self.worst = {"frame": frame, "line": lines.index(peak)}
            if peak > 10:
                # Objects may be excluded on just part of their height. Keep the exact peak row
                # separate from the existing count of objects excluded on every visible row.
                self.worst = _row(oam, height, frame, self.worst["line"])
        if peak > 10:
            self.run += 1
            if self.run > self.longest:
                self.longest = self.run
                self.run_start = frame - self.run + 1
            self.over += 1
            self.excluded += len(lost)
            if len(self.examples) < 3:
                self.examples.append({"frame": frame, "line": lines.index(peak), "peak": peak, "excluded": lost[:5]})
        else:
            self.run = 0

    def report(self):
        result = {"frames": self.frames, "peak": self.peak, **self.worst}
        if self.first_risk:
            result["firstRisk"] = self.first_risk
        if self.over:
            result.update(over=self.over, excludedObjects=self.excluded, examples=self.examples,
                          longestOver=self.longest, overStart=self.run_start)
        if self.full:
            result.update(full=self.full, firstFull=self.first_full)
        if self.unavailable:
            result["partial"] = True
        return result


class Monitor(Sprites):
    def __init__(self, hooks, start):
        super().__init__()
        frame_profile.validate(1, hooks)
        if hooks.keys() - {"joypad", "vsync"}:
            raise RequestValidationError("Expected joypad and vsync probes only")
        self.hooks = hooks
        self.start = start

    def capture(self, worker):
        if not self.hooks or worker.controller_dirty:
            return None
        try:
            state = io.BytesIO()
            worker.require_emulator().save_state(state)
            return state, set(worker.sampled_buttons)
        except Exception:
            return None

    def result(self, worker, snapshot, inputs):
        observations = {"startFrame": self.start, "sprites": self.report()}
        if self.risk_png:
            observations["riskPng"] = self.risk_png
        result = {"monitor": observations}
        if not snapshot:
            observations["pacingUnavailable"] = True
            return result
        frames = worker.frame - self.start
        try:
            game = create_pyboy(worker.rom_bytes, worker.cgb, worker.runtime["soundEmulated"])
            try:
                game.set_emulation_speed(0)
                profile = frame_profile.measure(game, snapshot[0], worker.cancel_event, frames,
                                                self.hooks, inputs, snapshot[1], monitor=True)
            finally:
                game.stop(save=False)
        except Exception:
            observations["pacingUnavailable"] = True
            return result
        observations["profileFrames"] = frames
        for name in self.hooks:
            counts = profile[name]
            observations[name] = counts
            if name == "joypad" and 0 < counts["activeFrames"] < frames and frames >= 12:
                result["inputGaps"] = {"startFrame": self.start, "frames": frames,
                                       "skipped": frames - counts["activeFrames"], "longestGap": counts["longestGap"],
                                       "firstGap": counts["firstGaps"][0]}
        return result
