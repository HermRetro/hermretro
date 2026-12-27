"""Read sound effect sweeps, segments and variations."""

import re

from .instruments import PARTS, WAVES, SongError, note_number


def effect(effects, text):
    head, body = [x.strip() for x in text.split("=", 1)]
    f = head.split()
    name = f[0]
    parts = [x for x in f[1:] if x in PARTS]
    ranks = [x[1:] for x in f[1:] if x.startswith("!")]
    if len(parts) > 1 or len(ranks) > 1 or len(f) != 1 + len(parts) + len(ranks):
        raise SongError("Use sfx NAME [p1|p2|n|w] [!priority] = PATTERN")
    chan = parts[0] if parts else None
    if name in effects or not re.fullmatch(r"[a-zA-Z_]\w{0,47}", name, re.ASCII):
        raise SongError("Choose a distinct C name for each effect")
    rank = int(ranks[0]) if ranks else 1
    first = body.split()[0]
    if first in effects and first != name:
        base_channel, segs, base_rank = effects[first]
        chan = chan or base_channel
        rank = rank if ranks else base_rank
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
        if not all(-128 <= segment[key] <= 256 for key in ("a", "b")):
            raise SongError("Effect pitch outside the supported octave range")
        if segment["n"] < 1 or segment["duty"] not in (12, 25, 50, 75):
            raise SongError("Use a positive duration and duty 12, 25, 50 or 75")
        if not 0 <= segment["env"][0] <= 15 or abs(segment["env"][1]) > 7:
            raise SongError("Use volume 0–15 and envelope speed 0–7")
        if segment.get("vib") and not segment["vib"][1]:
            raise SongError("Vibrato needs a positive period")
        if not segment.get("rest") and not segment["noise"] and chan == "n":
            raise SongError("The noise channel takes a number instead of a note")
    effects[name] = (chan, segs, rank)


def render(chan, segs):
    from .encoding import tokens
    from .instruments import Instrument
    from .streams import Track

    tr = Track(PARTS[chan])
    f = 0
    for s in segs:
        inst = Instrument("")
        inst.env = s["env"]
        inst.duty = [s["duty"]]
        inst.wave = s["wave"]
        inst.metal = s.get("metal")
        if s.get("rest"):
            tr.off(f)
            f += s["n"]
            continue
        if s["noise"]:
            if chan != "n":
                raise SongError("numbers are noise and play on n")
            inst.noise = (round(s["a"]), round(s["b"]), s["n"])
            tr.hit(f, s["n"], inst, None)
        else:
            tr.note(
                f,
                s["n"],
                inst,
                s["a"],
                None,
                vib=s["vib"],
                seq=lambda k, s=s: s["a"] + (s["b"] - s["a"]) * k / max(1, s["n"] - 1),
                release=False,
            )
        f += s["n"]
    tr.off(f)
    return tokens(tr.w, 0, f + 1), f
