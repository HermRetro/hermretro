"""Convert score events into frame-timed APU register streams and share repeated bars."""

import math
import re
from instruments import NOISE, PARTS, WAVES, SongError


# ---- frames to register writes
def period(midi, wave):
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


def tokens(writes, f0, f1):
    """The stream's bytes for the frames f0 up to f1; a wave load is ("wave", name)."""
    out = []

    def wait(n):
        while n > 0:
            k = min(n, 128)
            out.append(k - 1)
            n -= k

    fs = sorted(f for f in writes if f0 <= f < f1)
    if not fs or fs[0] > f0:
        wait((fs[0] if fs else f1) - f0)
    for i, f in enumerate(fs):
        gap = (fs[i + 1] if i + 1 < len(fs) else f1) - f
        items = []
        for w in writes[f]:
            if isinstance(w, tuple):
                items.append(w)
            elif items and isinstance(items[-1], dict) and 2 not in w:
                items[-1] = {**items[-1], **w}
            else:
                items.append(dict(w))
        if len([x for x in items if isinstance(x, dict)]) > 1:
            items = [x for x in items if isinstance(x, tuple)] + [items[-1]]
        for j, w in enumerate(items):
            if isinstance(w, tuple):
                out.append(w)
                continue
            g = gap if j == len(items) - 1 and gap <= 3 else 0
            out.append(0x80 | g << 5 | sum(1 << r for r in w))
            out += [w[r] for r in sorted(w)]
        if gap > 3:
            wait(gap)
    return tuple(out)


class Output:
    """Assembles streams, sharing every bar that comes twice."""

    def __init__(self, name):
        self.name, self.chunks, self.waves, self.main, self.size = name, {}, {}, [], 0

    def stream(self, label, bars, loop=None):
        self.main.append((label, bars, loop))

    def text(self):
        count = {}
        for _, bars, _ in self.main:
            for b in bars:
                count[b] = count.get(b, 0) + 1
        ids = {
            b: f"{self.name}_b{i}"
            for i, b in enumerate(b for b, n in count.items() if n > 1 and self.bytes(b) * (n - 1) > 3 * n + 1)
        }
        out = []
        size = 0

        def emit(b):
            nonlocal size
            row = []
            for t in b:
                if isinstance(t, tuple):
                    if row:
                        out.append("    .db " + ",".join(map(str, row)))
                        row = []
                    self.waves.setdefault(t[1], f"{self.name}_w{len(self.waves)}")
                    out.append(f"    .db 0xE0\n    .dw {self.waves[t[1]]}")
                else:
                    row.append(t)
                    if len(row) == 32:
                        out.append("    .db " + ",".join(map(str, row)))
                        row = []
            if row:
                out.append("    .db " + ",".join(map(str, row)))
            size += self.bytes(b)

        for label, bars, loop in self.main:
            out.append(f"{label}::")
            for i, b in enumerate(bars):
                if i == loop:
                    out.append(f"{label}_loop:")
                if b in ids:
                    out.append(f"    .db 0xA0\n    .dw {ids[b]}")
                    size += 3
                else:
                    emit(b)
            if loop is None:
                out.append("    .db 0x80")
                size += 1
            else:
                out.append(f"    .db 0xC0\n    .dw {label}_loop")
                size += 3
        for b, label in ids.items():
            out.append(f"{label}:")
            emit(b)
            out.append("    .db 0x80")
            size += 1
        for w, label in self.waves.items():
            h = WAVES.get(w, w)
            if not re.fullmatch(r"[0-9a-f]{32}", h):
                raise SongError(f"wave '{w}': a name ({' '.join(WAVES)}) or 32 hex digits")
            out.append(f"{label}:\n    .db " + ",".join(f"0x{h[i : i + 2]}" for i in range(0, 32, 2)))
            size += 16
        if size > 16384:
            raise SongError(f"{self.name} takes {size} bytes. Split the score or repeat bars to fit one bank.")
        self.size = size
        return "\n".join(out)

    @staticmethod
    def bytes(b):
        return sum(3 if isinstance(t, tuple) else 1 for t in b)


def song_tracks(book, song):
    """Per channel: the writes of the whole song, and the frame of every bar."""
    grid = song.bar_frames()
    bar = grid[-1]
    at = 0
    bars = []
    loop_bar = 0
    tracks = {}
    notes = {}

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
        notes[part] = items
    return tracks, bars + [at], loop_bar, notes
