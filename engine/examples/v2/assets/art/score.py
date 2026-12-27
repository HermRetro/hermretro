"""Read a score line by line. Expand bars and patterns into timed notes."""

import re
from instruments import (
    CHORDS,
    DRUMS,
    INSTRUMENTS,
    PARTS,
    WAVES,
    Instrument,
    Note,
    Song,
    SongError,
    chord_of,
    note_number,
)


class Book:
    """One text file: songs, instruments, drums and effects."""

    def __init__(self, text):
        self.inst = {k: Instrument(v) for k, v in INSTRUMENTS.items()}
        self.drum = {k: Instrument(v) for k, v in DRUMS.items()}
        self.songs, self.fx = {}, {}
        self.warn = []
        song = section = None
        for number, raw in enumerate(text.splitlines(), 1):
            line = raw.split(";")[0].strip()
            if not line or line.startswith("//"):
                continue
            try:
                word = line.split()[0]
                if word == "inst":
                    n, v = [x.strip() for x in line[4:].split("=", 1)]
                    first = v.split()[0]
                    self.inst[n] = (
                        Instrument(v.partition(" ")[2], self.inst[first]) if first in self.inst else Instrument(v)
                    )
                elif word == "drum":
                    n, v = [x.strip() for x in line[4:].split("=", 1)]
                    self.drum[n] = Instrument(v)
                elif word == "sfx":
                    self.effect(line[3:])
                elif word == "song":
                    f = line.split()
                    if (
                        not re.fullmatch(r"[a-zA-Z_]\w{0,47}", f[1], re.ASCII)
                        or f[1] in self.songs
                        or f[1] in {"fx", "music_fx"}
                    ):
                        raise SongError("Choose a distinct C name for each song, other than fx or music_fx")
                    song = self.songs[f[1]] = Song(f[1])
                    section = None
                    for k, v in zip(f[2::2], f[3::2], strict=True):
                        if k == "bpm":
                            song.bpm = float(v)
                        elif k == "step":
                            song.per_beat = int(v.partition("/")[2]) / 4
                        elif k in ("bar", "swing"):
                            setattr(song, k, int(v))
                        else:
                            raise SongError(f"'{k}': a song line has bpm, step, bar and swing")
                    if not (
                        10 <= song.bpm <= 360
                        and 1 <= song.bar <= 128
                        and 0 <= song.swing <= 95
                        and 0.25 <= song.per_beat <= 8
                    ):
                        raise SongError("Use bpm 10–360, bar 1–128, swing 0–95 and steps between 1/1 and 1/32")
                elif line.startswith("["):
                    m = re.fullmatch(r"\[(\w+)(?:\s*=\s*(\w+)\s*([+-]\d+)?)?\]", line)
                    if not m:
                        raise SongError("a section is [A], [B = A] or [C = A +2]")
                    section = song.sections[m[1]] = {"chords": [], "parts": {}, "up": 0}
                    if m[2]:
                        o = song.sections[m[2]]
                        section.update(chords=o["chords"], parts=dict(o["parts"]), up=o["up"] + int(m[3] or 0))
                elif word in ("play:", "once:"):
                    song.once = word == "once:"
                    for t in line.split()[1:]:
                        if t == "|":
                            song.loop = len(song.order)
                            continue
                        n, _, k = t.partition("*")
                        if n not in song.sections:
                            raise SongError(f"no section [{n}]")
                        count = int(k or 1)
                        if count < 1 or count + len(song.order) > 512:
                            raise SongError("Use 1–512 sections in play order")
                        song.order += [n] * count
                elif word == "chords":
                    section["chords"] = self.chords(song, line[6:])
                else:
                    m = re.match(r"(p1|p2|w|n)(?:\s+(\w+))?\s*:(.*)", line)
                    if not m:
                        raise SongError(
                            "a line starts with song, inst, drum, sfx, [section], chords, p1, p2, w, n or play:"
                        )
                    if m[2] and m[2] not in self.inst:
                        raise SongError(f"no instrument '{m[2]}': {' '.join(self.inst)}")
                    section["parts"][m[1]] = (m[2], m[3].strip(), number)
            except SongError as e:
                raise SongError(f"line {number}: {e}\n    {line}") from None
            except (KeyError, IndexError, ValueError, TypeError, AttributeError) as e:
                raise SongError(f"line {number} cannot be read ({type(e).__name__}: {e})\n    {line}") from None

    def chords(self, song, text):
        out = []
        for bar in text.replace("|", " ").split():
            names = bar.split(",")
            for c in names:
                out.append((song.bar / len(names), chord_of(c)))
        return out

    # ---- notes
    def line(self, song, sec, part, lens):
        inst_name, text, number = sec["parts"][part]
        self.where = f"line {number} {part}"
        inst = self.inst[inst_name or {"p1": "lead", "p2": "pluck", "w": "bass"}.get(part, "lead")]
        want = lens or 0
        out = []
        try:
            if part == "n":
                out, total = self.drums(song, text)
            elif text.startswith("="):
                return self.pattern(song, sec, inst, text[1:], want)
            elif text.startswith("echo"):
                f = text.split()
                original = f[1] if len(f) > 1 and f[1] in PARTS else "p1"
                if original not in sec["parts"] or sec["parts"][original][1].startswith("echo"):
                    raise SongError("An echo needs a written part in this section")
                src, _ = self.line(song, sec, original, lens)
                nums = [int(x) for x in f[1:] if x.isdigit()] + [3, 5]
                end = want
                for n in src:
                    n = n.copy()
                    n.at += nums[0]
                    n.vol = nums[1] if n.vol is None else max(1, n.vol * nums[1] // 12)
                    n.inst = inst
                    if n.at < end:
                        n.len = min(n.len, end - n.at)
                        out.append(n)
                return out, end
            else:
                out, total = self.melody(song, inst, text)
        except SongError as e:
            raise SongError(f"line {number}, {part}: {e}") from None
        if not 0 < total <= 8192:
            raise SongError(f"line {number}, {part}: use 1 to 8192 steps")
        if want and total < want:  # a shorter line repeats to fill the section
            if want % total:
                raise SongError(f"line {number}, {part}: {total:g} steps do not divide the section's {want:g}")
            one = out
            out = []
            for r in range(int(want // total)):
                for n in one:
                    n = n.copy()
                    n.at += r * total
                    out.append(n)
            total = want
        if want and total > want:
            raise SongError(f"line {number}, {part}: {total:g} steps, the section has {want:g}")
        return out, total

    def melody(self, song, inst, text):
        text = re.sub(r"(\.+|-+)(?=[/@a-gA-G])", r"\1 ", self.expand(text))
        at = 0
        out = []
        octave = None
        bar = 1
        start = 0
        vol = None
        ramp = None
        for t in text.split():
            if t == "|":
                at = self.fit(song, out, start, at, bar)
                bar += int((at - start) // song.bar)
                start = at
                continue
            if t == "%":
                src = [n for n in out if n.at >= at - song.bar]
                for n in src:
                    n = n.copy()
                    n.at += song.bar
                    out.append(n)
                at += song.bar
                continue
            if re.fullmatch(r"-+", t):
                if out:
                    out[-1].len += len(t)
                at += len(t)
                continue
            m = re.fullmatch(r"\.+(?::([\d.]+))?", t)
            if m:
                at += float(m[1]) if m[1] else len(t)
                continue
            if t[0] == "@":
                inst = self.inst[t[1:]] if t[1:] in self.inst else self.bad(t)
                continue
            m = re.fullmatch(r"v(\d+)(?:>(\d+))?", t)
            if m:
                vol = int(m[1]) or None
                ramp = (at, int(m[1]), int(m[2])) if m[2] else None
                continue
            m = re.fullmatch(r"(/?)([a-g])([#b]?)(\d?)(?:\^(\w+))?(?::([\d.]+))?([~!?']*)(-*)", t, re.I)
            if not m:
                raise SongError(f"'{t}' in bar {bar}: a note is c5, f#4:3, e5~, /g5, a4^m7; '.' rests, '-' holds")
            if m[4]:
                octave = int(m[4])
            if octave is None:
                raise SongError(f"the first note needs its octave: {t}4")
            p = note_number(m[2].lower() + m[3] + str(octave))
            n = Note(
                at,
                p,
                inst,
                vol=vol,
                vib="~" in m[7],
                glide=bool(m[1]),
                short="'" in m[7],
                chord=CHORDS[m[5]] if m[5] else None,
            )
            n.len = float(m[6] or 1) + len(m[8])
            base = vol or inst.env[0]
            if "!" in m[7]:
                n.vol = min(15, base + 3)
            if "?" in m[7]:
                n.vol = max(1, base - 4)
            if ramp:
                n.vol = ramp
            out.append(n)
            at += n.len
        at = self.fit(song, out, start, at, bar)
        for n in out:
            if isinstance(n.vol, tuple):
                a, x, y = n.vol
                n.vol = round(x + (y - x) * (n.at - a) / max(1, at - a))
        return out, at

    def fit(self, song, out, start, at, bar):
        """A miscounted bar is mended and told: a short one holds its last note, a long one is cut."""
        n = at - start
        over = n % song.bar
        if not over and n:
            return at
        whole = max(1, round(n / song.bar) or 1) * song.bar
        end = start + whole
        self.warn.append(
            f"{self.where}, bar {bar} has {n:g} steps for {whole}: "
            + ("held its last note" if n < whole else "cut its end")
        )
        for x in [x for x in out if x.at >= end]:
            out.remove(x)
        if out and out[-1].at >= start:
            out[-1].len = end - out[-1].at if n < whole else min(out[-1].len, end - out[-1].at)
        return end

    def bad(self, t):
        raise SongError(f"no instrument '{t[1:]}': {' '.join(self.inst)}")

    @staticmethod
    def expand(text):
        while True:
            m = re.search(r"\(([^()]*)\)\s*[x*](\d+)", text)
            if not m:
                break
            count = int(m[2])
            if count < 1 or len(text) + count * (len(m[1]) + 2) > 65536:
                raise SongError("Repeats must fit 64 KiB per line")
            text = text[: m.start()] + (" " + m[1] + " ") * count + text[m.end() :]
        return re.sub(r"[()]", " ", text.replace("|", " | ")).strip().rstrip("|")

    def drums(self, song, text):
        out = []
        at = 0
        for ch in re.sub(r"\s|\|", "", self.expand(text).replace("|", "")):
            if ch == "." or ch == "-":
                pass
            elif ch.lower() in self.drum or ch in self.drum:
                d = self.drum.get(ch) or self.drum[ch.lower()]
                out.append(
                    Note(
                        at,
                        0,
                        d,
                        vol=min(15, d.env[0] + 3) if ch.isupper() and ch not in self.drum else None,
                        drum=True,
                    )
                )
            else:
                raise SongError(f"no drum '{ch}': {' '.join(self.drum)}")
            at += 1
        for a, b in zip(out, out[1:] + [None], strict=True):
            a.len = (b.at if b else at) - a.at
        return out, at

    def pattern(self, song, sec, inst, text, want):
        """Chord tones by number over the section's chords: 1 3 5 7 8 9 (0 the fifth below, c the whole chord), . rests, - holds."""
        chart = sec["chords"]
        if not chart:
            raise SongError("a '=' pattern needs a chords line above it")
        marks = [ch for ch in self.expand(text) if ch not in " |"]
        low = inst.low if inst.low is not None else 60
        if not marks:
            raise SongError("Supply a nonempty chord pattern")
        total = want or sum(n for n, _ in chart)
        out = []
        spans = []
        pos = 0
        while pos < total:
            for n, c in chart:
                spans.append((pos, pos + n, c))
                pos += n
        for i in range(int(total)):
            ch = marks[i % len(marks)]
            root, tones, bass = next(c for a, b, c in spans if a <= i < b)
            base = low + ((root if ch != "1" or inst.kind != "wave" else bass) - low) % 12
            if ch == ".":
                continue
            if ch == "-":
                if out and out[-1].at + out[-1].len == i:
                    out[-1].len += 1
                continue
            step = {
                "1": 0,
                "2": 14,
                "3": tones[1],
                "4": 5,
                "5": tones[2],
                "6": 9,
                "7": tones[3] if len(tones) > 3 else 12,
                "8": 12,
                "9": tones[1] + 12,
                "0": tones[2] - 12,
                "c": 0,
            }.get(ch)
            if step is None:
                raise SongError(f"'{ch}' in a pattern: use 1-9, 0, c, . and -")
            out.append(Note(i, base + step, inst, chord=tones[:3] if ch == "c" else None))
        return out, total

    def length(self, song, sec):
        """A section is as long as its longest written line, or its chords."""
        n = sum(x for x, _ in sec["chords"])
        for part in sec["parts"]:
            text = sec["parts"][part][1]
            if text[:1] != "=" and not text.startswith("echo") and part != "n":
                n = max(n, self.line(song, sec, part, 0)[1])
        if not sec["parts"]:
            raise SongError(f"{song.name} has an empty section")
        length = n or self.line(song, sec, next(iter(sec["parts"])), 0)[1]
        if not 0 < length <= 8192 or length % song.bar:
            raise SongError(f"{song.name} needs complete bars of {song.bar} steps")
        return length

    # ---- effects
    def effect(self, text):
        head, body = [x.strip() for x in text.split("=", 1)]
        f = head.split()
        name = f[0]
        chan = next((x for x in f[1:] if x in PARTS), None)
        if name in self.fx or not re.fullmatch(r"[a-zA-Z_]\w{0,47}", name, re.ASCII):
            raise SongError("Choose a distinct C name for each effect")
        rank = int(next((x[1:] for x in f if x[0] == "!"), 1))
        first = body.split()[0]
        if first in self.fx and first != name:
            chan, segs, rank = self.fx[first]
            segs = [dict(s) for s in segs]
            for w in body.split()[1:]:
                if w[0] in "+-":
                    for s in segs:
                        s["a"] += float(w)
                        s["b"] += float(w)
                elif w[0] == "*":
                    for s in segs:
                        s["n"] = max(1, round(s["n"] * float(w[1:])))
                elif w[0] == "v":
                    for s in segs:
                        s["env"] = (max(0, min(15, s["env"][0] + int(w[1:]))), s["env"][1])
                elif w[0] == "d":
                    for s in segs:
                        s["duty"] = int(w[1:])
                else:
                    raise SongError(
                        f"'{w}': vary an effect with +2 or -3 (pitch), *0.8 (length), v-2 (volume), d12 (duty)"
                    )
        else:
            segs = []
            duty = 50
            env = (12, 0)
            wave = "square"
            for s in body.split(","):
                w = s.split()
                g = {"ch": None, "vib": None}
                a, _, b = w[0].partition(">")
                metal = a.endswith("m") or b.endswith("m")
                if re.match(r"\d", a):
                    g.update(noise=True, a=float(a.rstrip("m")), b=float((b or a).rstrip("m")), metal=metal)
                elif a == ".":
                    g.update(noise=False, a=0.0, b=0.0, rest=True)
                else:
                    g.update(noise=False, a=float(note_number(a)), b=float(note_number(b or a)))
                g["n"] = int(w[1])
                for x in w[2:]:
                    if x[0] == "v":
                        m = re.fullmatch(r"v(\d+)(?:([-+])(\d))?", x)
                        env = (int(m[1]), int(m[3] or 0) * (1 if m[2] == "+" else -1))
                    elif x[0] == "d":
                        duty = int(x[1:])
                    elif x[0] == "~":
                        c, _, p = x[1:].partition("/")
                        g["vib"] = (int(c), int(p or 6), 0)
                    elif x in WAVES:
                        wave = x
                    else:
                        raise SongError(f"'{x}': an effect step is PITCH[>PITCH] FRAMES [v12-3] [d25] [~50/6]")
                g.update(duty=duty, env=env, wave=wave)
                segs.append(g)
            if not chan:
                chan = "n" if segs[0].get("noise") else "p2"
        if not 0 <= rank <= 255 or sum(s["n"] for s in segs) > 3600:
            raise SongError("Effects have rank 0–255 and up to 3600 frames")
        for segment in segs:
            if segment["n"] < 1 or segment["duty"] not in (12, 25, 50, 75):
                raise SongError("Use a positive duration and duty 12, 25, 50 or 75")
            if not 0 <= segment["env"][0] <= 15 or abs(segment["env"][1]) > 7:
                raise SongError("Use volume 0–15 and envelope speed 0–7")
            if segment.get("vib") and not segment["vib"][1]:
                raise SongError("Vibrato needs a positive period")
            if not segment.get("rest") and not segment["noise"] and chan == "n":
                raise SongError("The noise channel takes a number instead of a note")
        self.fx[name] = (chan, segs, rank)
