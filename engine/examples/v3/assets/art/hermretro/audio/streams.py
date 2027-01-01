"""Convert score events into frame-timed APU register streams."""

import math

from .instruments import NOISE, PARTS, SongError


# ---- frames to register writes
def period(midi, wave):
    if not -128 <= midi <= 256:
        raise SongError("Pitch outside the available octave range")
    f = 440 * 2 ** ((midi - 69) / 12)
    p = 2048 - (65536 if wave else 131072) / f
    return max(0, min(2047, round(p)))


def env_byte(vol, pace):
    if pace == 0:
        return max(1, vol) << 4 if vol else 0x08
    return vol << 4 | (8 if pace > 0 else 0) | min(7, abs(pace)) or 0x08


class Track:
    """The writes of one channel by frame."""

    def __init__(self, chan):
        self.c, self.w, self.wave = chan, {}, None

    def put(self, f, regs):
        self.w.setdefault(f, []).append(regs)

    def note(
        self,
        f0,
        frames,
        inst,
        midi,
        vol,
        vib=None,
        glide_from=None,
        chord=None,
        seq=None,
        release=True,
        short=False,
        duty=None,
    ):
        """One note from frame f0: a whole write, then only what moves."""
        wavey = self.c == 2
        start, pace = inst.env
        start = vol if vol is not None else start
        gate = min(frames, max(1, frames * (45 if short else inst.gate) // 100))
        gate = min(gate, inst.len) if inst.len else gate
        vib = vib or inst.vib
        prev = None
        if wavey and self.wave != inst.wave:
            self.put(f0, ("wave", inst.wave))
            self.wave = inst.wave
        for k in range(int(gate)):
            p = midi + inst.tune / 100
            if chord:
                p += chord[k // 2 % len(chord)]
            elif inst.arp:
                p += inst.arp[min(k, len(inst.arp) - 1)]
            if inst.bend and k < inst.bend[1]:
                p += inst.bend[0] * (1 - k / inst.bend[1])
            if glide_from is not None and k < 6:
                p += (glide_from - midi) * (1 - (k + 1) / 7)
            if seq:
                p = seq(k)
            if vib and k >= vib[2] and not chord:
                p += vib[0] / 100 * math.sin(2 * math.pi * ((k - vib[2]) // 2 * 2) / vib[1])
            per = period(p, wavey)
            if wavey:
                level = max(0, start + (k / (abs(pace) * 0.933) * (1 if pace > 0 else -1) if pace else 0))
                lv = 0x20 if level >= 11 else 0x40 if level >= 6 else 0x60 if level >= 1 else 0
                now = {2: lv, 3: per & 255, 4: per >> 8}
            else:
                d = (
                    inst.duty[k % len(inst.duty) if inst.duty_loop else min(k, len(inst.duty) - 1)]
                    if duty is None
                    else duty
                )
                now = {1: {12: 0, 25: 0x40, 50: 0x80, 75: 0xC0}[d], 3: per & 255, 4: per >> 8}
            if prev is None:
                full = {**now, 4: now[4] | 0x80}
                if wavey:
                    full[0] = 0x80
                    full[1] = 0
                else:
                    full[2] = env_byte(start, pace)
                    if self.c == 0:
                        full[0] = 0
                self.put(f0, full)
            else:
                ch = {r: v for r, v in now.items() if v != prev[r]}
                if ch:
                    self.put(f0 + k, ch)
            prev = now
        if release and gate < frames or release == "end":
            f = f0 + int(gate)
            if inst.tail and frames - gate >= 3 and not wavey:
                self.put(f, {2: env_byte(inst.tail, -2), 4: prev[4] | 0x80})
            else:
                self.off(f)

    def off(self, f):
        self.put(f, {2: 0} if self.c == 2 else {2: 0x08, 4: 0x80})

    def hit(self, f0, frames, inst, vol):
        a, b, n = inst.noise
        start, pace = inst.env
        prev = None
        last = min(frames, inst.len or 10**6)
        for k in range(min(frames, n + 1)):
            v = NOISE[max(0, min(15, round(a + (b - a) * min(1, k / max(1, n)))))] | (8 if inst.metal else 0)
            if prev is None:
                self.put(f0, {1: 0, 2: env_byte(start if vol is None else vol, pace), 3: v, 4: 0x80})
            elif v != prev:
                self.put(f0 + k, {3: v})
            prev = v
        if inst.len and last < frames:
            self.off(f0 + last)


def song_tracks(book, song):
    """Per channel: the writes of the whole song, and the frame of every bar."""
    grid = song.bar_frames()
    bar = grid[-1]
    at = 0
    bars = []
    loop_bar = 0
    tracks = {}

    def frame(step):
        b = int(step // song.bar)
        r = step - b * song.bar
        i = int(r)
        return b * bar + round(grid[i] + (grid[i + 1] - grid[i]) * (r - i))

    timeline = {p: [] for p in PARTS}
    for i, name in enumerate(song.order):
        sec = song.sections[name]
        steps = book.length(song, sec)
        if at + int(steps // song.bar) * bar > 64800:
            raise SongError(f"{song.name} is over 64800 frames")
        if i == song.loop:
            loop_bar = len(bars)
        for part in sec["parts"]:
            for n in book.line(song, sec, part, steps)[0]:
                a = at + frame(n.at)
                b = at + frame(min(n.at + n.len, steps))
                timeline[part].append((a, b - a, n, n.pitch + (0 if n.drum else sec["up"]), i))
        for b in range(int(steps // song.bar)):
            bars.append(at + b * bar)
        at += int(steps // song.bar) * bar
    loop_at = bars[loop_bar]
    for part, items in timeline.items():
        if not items:
            continue
        tr = Track(PARTS[part])
        items.sort(key=lambda x: x[0])
        prev = None
        looped = False
        for j, (a, n, note, pitch, _) in enumerate(items):
            if a >= loop_at and not looped:
                tr.wave = None
                looped = True
            nxt = items[j + 1][0] if j + 1 < len(items) else at
            n = min(n, nxt - a) if j + 1 < len(items) else n
            if n <= 0:
                continue
            if note.drum:
                tr.hit(a, nxt - a, note.inst, note.vol)
                prev = None
                continue
            if (note.inst.kind == "wave") != (part == "w"):
                raise SongError(f"{song.name}: {part} cannot play a {note.inst.kind} instrument")
            glide = prev[1] if note.glide and prev and prev[0] == a else None
            tr.note(
                a,
                n,
                note.inst,
                pitch,
                note.vol,
                (note.inst.vib and (note.inst.vib[0] * 1.6, note.inst.vib[1], 6) or (30, 11, 6))
                if note.vib
                else None,
                glide,
                note.chord,
                release="end" if a + n < nxt or (j + 1 == len(items)) else True,
                short=note.short,
            )
            prev = (a + n, pitch)
        tracks[part] = tr
    return tracks, bars + [at], loop_bar
