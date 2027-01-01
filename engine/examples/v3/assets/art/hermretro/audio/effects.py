"""Read sound effect sweeps, segments and variations."""

import re

from .instruments import PARTS, WAVES, SongError, note_number

EFFECT = "Use sfx NAME [p1|p2|n|w] [!priority] = PATTERN"
STEP = "Use PITCH[>PITCH] FRAMES [v12-3] [d25] [~50/6] for each effect step"


def _duty(word):
    if word not in ("d12", "d25", "d50", "d75"):
        raise SongError(f"Unknown duty '{word}'. Use d12, d25, d50 or d75.")
    return int(word[1:])


def _checked(segments):
    if sum(step["n"] for step in segments) > 3600:
        raise SongError("Effects last up to 3600 frames")
    for step in segments:
        if not all(-128 <= step[key] <= 256 for key in ("a", "b")):
            raise SongError("Effect pitch outside the supported octave range")
    return segments


def vary(base, words):
    segments = [dict(step) for step in base]
    for word in words:
        if word.startswith("d"):
            duty = _duty(word)
            for step in segments:
                step["duty"] = duty
        elif re.fullmatch(r"v[+-]?\d{1,3}", word):
            change = int(word[1:])
            for step in segments:
                start, pace = step["env"]
                step["env"] = (max(0, min(15, start + change)), pace)
        elif re.fullmatch(r"[+*-](?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?", word):
            if word.startswith("*"):
                factor = float(word[1:])
                if not 0 < factor <= 3600:
                    raise SongError("Use a positive length multiplier for at most 3600 frames")
                for step in segments:
                    step["n"] = max(1, round(step["n"] * factor))
            else:
                offset = float(word)
                for step in segments:
                    step["a"] += offset
                    step["b"] += offset
        else:
            raise SongError(f"'{word}': vary pitch with +2 or -3, length with *0.8, volume with v-2 or duty with d12")
    return _checked(segments)


def _pitch(word):
    start, sweep, end = word.partition(">")
    if not start or (sweep and not end):
        raise SongError(STEP)
    if start == ".":
        if sweep:
            raise SongError("Use a pitch at both ends of a sweep, or . FRAMES to rest")
        return dict(noise=False, a=0.0, b=0.0, rest=True)
    if start[0].isdigit():
        metal = start.endswith("m") or end.endswith("m")
        try:
            a = float(start.removesuffix("m"))
            b = float((end or start).removesuffix("m"))
        except ValueError:
            raise SongError("Use numbers for noise, as in 12>3 8") from None
        return dict(noise=True, a=a, b=b, metal=metal)
    return dict(noise=False, a=float(note_number(start)), b=float(note_number(end or start)))


def _steps(body):
    duty, env, wave = 50, (12, 0), "square"
    for segment in body.split(","):
        words = segment.split()
        if len(words) < 2:
            raise SongError(STEP)
        if not re.fullmatch(r"\d{1,4}", words[1]) or int(words[1]) < 1:
            raise SongError("Use a positive duration in whole frames after each pitch, up to 3600")
        step = _pitch(words[0])
        vibrato = None
        for word in words[2:]:
            if word in WAVES:
                wave = word
            elif word.startswith("v"):
                match = re.fullmatch(r"v(\d{1,2})(?:([-+])(\d))?", word)
                if not match or int(match[1]) > 15 or int(match[3] or 0) > 7:
                    raise SongError(f"'{word}': use volume 0–15 and envelope speed 0–7, as in v12-3")
                env = (int(match[1]), int(match[3] or 0) * (1 if match[2] == "+" else -1))
            elif word.startswith("d"):
                duty = _duty(word)
            elif word.startswith("~"):
                match = re.fullmatch(r"~([+-]?\d{1,4})(?:/(\d{1,4}))?", word)
                if not match or not int(match[2] or 6):
                    raise SongError(f"'{word}': vibrato needs cents and a positive period, as in ~50/6")
                vibrato = (int(match[1]), int(match[2] or 6), 0)
            else:
                raise SongError(f"'{word}': {STEP}")
        yield dict(step, n=int(words[1]), ch=None, vib=vibrato, duty=duty, env=env, wave=wave)


def effect(effects, text):
    head, _, body = text.partition("=")
    fields, words = head.split(), body.split()
    if not fields or not words:
        raise SongError(EFFECT)
    name = fields[0]
    parts = [x for x in fields[1:] if x in PARTS]
    ranks = [x[1:] for x in fields[1:] if x.startswith("!")]
    if len(parts) > 1 or len(ranks) > 1 or len(fields) != 1 + len(parts) + len(ranks):
        raise SongError(EFFECT)
    if name in effects or not re.fullmatch(r"[a-zA-Z_]\w{0,47}", name, re.ASCII):
        raise SongError("Choose a distinct C name for each effect")
    if ranks and (not re.fullmatch(r"\d{1,3}", ranks[0]) or int(ranks[0]) > 255):
        raise SongError("Use an effect priority from !0 to !255")
    if words[0] in effects:
        channel, base, rank = effects[words[0]]
        segments = vary(base, words[1:])
    else:
        segments = _checked(list(_steps(body)))
        channel = "n" if segments[0]["noise"] else "p2"
        rank = 1
    if parts:
        channel = parts[0]
    if ranks:
        rank = int(ranks[0])
    for step in segments:
        if not step.get("rest") and not step["noise"] and channel == "n":
            raise SongError("The noise channel takes a number instead of a note")
    effects[name] = (channel, segments, rank)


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
