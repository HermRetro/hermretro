"""Editable pulse, wave and noise instruments, pitch names and score timing."""

import re

FPS = 59.7275
PITCH = {"c": 0, "d": 2, "e": 4, "f": 5, "g": 7, "a": 9, "b": 11}
CHORDS = {
    "": (0, 4, 7),
    "m": (0, 3, 7),
    "7": (0, 4, 7, 10),
    "m7": (0, 3, 7, 10),
    "maj7": (0, 4, 7, 11),
    "sus4": (0, 5, 7),
    "sus2": (0, 2, 7),
    "dim": (0, 3, 6),
    "aug": (0, 4, 8),
    "5": (0, 7, 12),
    "6": (0, 4, 7, 9),
    "m6": (0, 3, 7, 9),
    "add9": (0, 4, 7, 14),
    "madd9": (0, 3, 7, 14),
}
WAVES = {
    "tri": "0123456789abcdeffedcba9876543210",
    "sine": "89bcdeefffeedcb9864321100011234 7".replace(" ", ""),
    "saw": "00112233445566778899aabbccddeeff",
    "square": "ffffffffffffffff0000000000000000",
    "bass": "cefffeca97654434568acdc964200013",
    "organ": "8cfeb8a9cdb74469bca7532468642013",
    "reed": "ffffffff88880000ffff000088880000",
    "bell": "8fc3a6f08d2b7e91b4d850c7196ea35b",
    "vox": "59dfffda741002469bcb964100247ab7",
}
INSTRUMENTS = {
    "lead": "pulse 25 env 12-7 vib 18/11@16 tail 3",
    "soft": "pulse 50 env 8-7 vib 12/13@20 tail 2",
    "pluck": "pulse 25 env 10-2",
    "pizz": "pulse 12 env 9-1",
    "chip": "pulse 12,25,50 env 11-4 vib 16/10@14 tail 2",
    "sweep": "pulse 12*3,25*3,50*3,75*3,50*3,25*3~ env 9-7",
    "brass": "pulse 75,50,25 env 7+1 vib 14/11@18 bend -1/4 tail 3",
    "bell": "pulse 50 env 12-3 arp 12,0",
    "stab": "pulse 25 env 11-1",
    "pad": "pulse 50 env 4+4 vib 10/17@10",
    "bass": "wave bass env 15 gate 88 low e2",
    "sub": "wave tri env 15 gate 92 low e2",
    "growl": "wave saw env 15-4 low e2",
    "flute": "wave sine env 15 vib 22/12@14",
    "organ": "wave organ env 10",
    "keys": "wave bell env 15-3",
    "chimes": "wave bell env 9-4",
}
DRUMS = {
    "k": "7>1/3 env 14-1",
    "s": "9>7/2 env 11-1",
    "h": "15 env 5-1 len 3",
    "o": "14 env 6-2",
    "t": "8>4/5 env 11-1",
    "u": "6>2/6 env 12-1",
    "c": "13>10/20 env 11-4",
    "r": "12m env 7-1 len 3",
    "x": "11 env 4-1 len 4",
    "g": "9 env 4-1 len 5",
}
PARTS = {"p1": 0, "p2": 1, "w": 2, "n": 3}
NOISE = [0x77, 0x75, 0x73, 0x64, 0x62, 0x54, 0x52, 0x44, 0x42, 0x33, 0x32, 0x23, 0x21, 0x12, 0x11, 0x00]


class SongError(ValueError):
    pass


def note_number(text):
    m = re.fullmatch(r"([a-g])([#b]?)(\d)", text.lower())
    if not m:
        raise SongError(f"'{text}' is not a note with its octave, like c5 or f#4")
    return 12 * (int(m[3]) + 1) + PITCH[m[1]] + {"#": 1, "b": -1, "": 0}[m[2]]


class Instrument:
    """kind, then any of: env START[-PACE|+PACE], vib CENTS/FRAMES@DELAY, arp SEMITONES,.., bend SEMITONES/FRAMES, gate %, tail LEVEL,
    len FRAMES, tune CENTS, low NOTE (where chord patterns start)."""

    def __init__(self, text, base=None):
        self.__dict__.update(
            base.__dict__
            if base
            else dict(
                kind="pulse",
                duty=[50],
                duty_loop=False,
                wave="tri",
                env=(12, 0),
                vib=None,
                arp=None,
                bend=None,
                gate=100,
                tail=0,
                len=0,
                tune=0,
                low=None,
                noise=(8, 8, 1),
                metal=False,
                vol=None,
            )
        )
        w = text.split()
        i = 0
        while i < len(w):
            k = w[i]
            v = w[i + 1] if i + 1 < len(w) else ""
            i += 2
            if k == "pulse":
                self.kind = "pulse"
                self.duty_loop = v.endswith("~")
                self.duty = []
                for d in v.rstrip("~").split(","):
                    d, _, n = d.partition("*")
                    if not 1 <= int(n or 2) <= 256:
                        raise SongError("duty repeats must be 1–256")
                    self.duty += [int(d)] * int(n or 2)
                if set(self.duty) - {12, 25, 50, 75}:
                    raise SongError("duty is 12, 25, 50 or 75")
            elif k == "wave":
                self.kind = "wave"
                self.wave = v
            elif k == "env":
                m = re.fullmatch(r"(\d+)(?:([-+])(\d))?", v)
                if not m or int(m[1]) > 15 or int(m[3] or 0) > 7:
                    raise SongError(f"env {v}: write START-PACE, like 12-3 (0-15, pace 1-7)")
                self.env = (int(m[1]), int(m[3] or 0) * (1 if m[2] == "+" else -1))
            elif k == "vib":
                m = re.fullmatch(r"(\d+)/(\d+)(?:@(\d+))?", v)
                if not m or int(m[2]) == 0:
                    raise SongError(f"vib {v}: write CENTS/FRAMES@DELAY, like 18/11@16")
                self.vib = (int(m[1]), int(m[2]), int(m[3] or 0))
            elif k == "arp":
                self.arp = [int(x) for x in v.split(",")]
            elif k == "bend":
                a, _, b = v.partition("/")
                self.bend = (float(a), int(b or 6))
            elif k == "low":
                self.low = note_number(v)
            elif k in ("gate", "tail", "len", "tune"):
                setattr(self, k, int(v))
            elif re.fullmatch(r"\d+(>\d+(/\d+)?)?m?", k):
                self.kind = "noise"
                self.metal = k.endswith("m")
                a, _, b = k.rstrip("m").partition(">")
                b, _, n = b.partition("/")
                self.noise = (int(a), int(b or a), int(n or 6))
                i -= 1
            else:
                raise SongError(
                    f"'{k}' is no instrument setting: pulse, wave, env, vib, arp, bend, gate, tail, len, tune, low"
                )

        if not 0 <= self.tail <= 15 or not 0 <= self.gate <= 100 or self.len < 0:
            raise SongError("Use tail 0–15, gate 0–100 and nonnegative length")


class Note:
    __slots__ = ("at", "len", "pitch", "inst", "vol", "vib", "glide", "short", "chord", "drum")

    def __init__(self, at, pitch, inst, **k):
        self.at, self.len, self.pitch, self.inst = at, 1, pitch, inst
        self.vol, self.vib, self.glide, self.short, self.chord, self.drum = (
            k.get(x) for x in ("vol", "vib", "glide", "short", "chord", "drum")
        )

    def copy(self):
        n = Note(self.at, self.pitch, self.inst)
        for s in self.__slots__:
            setattr(n, s, getattr(self, s))
        return n


def chord_of(name):
    m = re.fullmatch(r"([A-G])([#b]?)(\w*?)(?:/([A-G][#b]?))?", name)
    if not m or m[3] not in CHORDS:
        raise SongError(f"chord '{name}' is not known; kinds: {' '.join(CHORDS)}")
    root = (PITCH[m[1].lower()] + {"#": 1, "b": -1, "": 0}[m[2]]) % 12
    low = root if not m[4] else (PITCH[m[4][0].lower()] + {"#": 1, "b": -1, "": 0}[m[4][1:]]) % 12
    return root, CHORDS[m[3]], low


class Song:
    def __init__(self, name):
        self.name, self.bpm, self.per_beat, self.bar, self.swing = name, 120, 2, 8, 0
        self.sections, self.order, self.loop, self.once = {}, [], 0, False

    def bar_frames(self):
        step = FPS * 60 / self.bpm / self.per_beat
        at = []
        for i in range(self.bar + 1):
            at.append(
                round((i + (self.swing / 100 if i % 2 else 0)) * step)
                if i < self.bar
                else round(self.bar * step)
            )
        return at
