"""Write banked sound data and a fixed-bank index for band.c."""

import re

from instruments import FPS, PARTS, Instrument, SongError
from score import Book
from streams import Output, Track, song_tracks, tokens


def compile_book(text, base):
    book = Book(text)
    data = []
    index = []
    heads = []
    report = []
    for song in book.songs.values():
        if not song.order:
            raise SongError(f"song {song.name} has no play: line")
        if song.loop >= len(song.order):
            raise SongError(f"{song.name} has an empty loop")
        tracks, bars, loop, notes = song_tracks(book, song)
        o = Output(f"_{song.name}")
        parts = []
        if not tracks:
            raise SongError(f"{song.name} has no notes or hits")
        for part, tr in tracks.items():
            label = f"_{song.name}_{part}"
            o.stream(
                label,
                [tokens(tr.w, a, b) for a, b in zip(bars, bars[1:], strict=False)]
                + ([tokens({0: [{2: 0} if part == "w" else {2: 8, 4: 128}]}, 0, 1)] if song.once else []),
                None if song.once else loop,
            )
            parts.append((PARTS[part], f"{song.name}_{part}"))
        t = o.text()
        data.append((song.name, t))
        index.append((f"song_{song.name}", parts, 0))
        heads.append(f"song_{song.name}")
        report.append(
            f"{song.name}: {bars[-1] / FPS:.1f} s, loop from {bars[loop] / FPS:.1f} s, {o.size} bytes"
            if not song.once
            else f"{song.name}: {bars[-1] / FPS:.1f} s once, {o.size} bytes"
        )
    if book.fx:
        o = Output("_fx")
        for name, (chan, segs, rank) in book.fx.items():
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
                        raise SongError(f"sfx {name}: numbers are noise and play on n")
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
            o.stream(f"_{name}_s", [tokens(tr.w, 0, f + 1)])
            index.append((f"sfx_{name}", [(PARTS[chan], f"{name}_s")], rank))
            heads.append(f"sfx_{name}")
        t = o.text()
        data.append((f"{base}_fx", t))
        report.append(f"{len(book.fx)} effects, {o.size} bytes + {len(book.fx) * 6} in bank 0")
    files = {}
    for name, t in data:
        files[f"{base}_{name}.c" if name != f"{base}_fx" else f"{name}.c"] = (
            f"#pragma bank 255\n#include <gb/gb.h>\nBANKREF({name}_data)\nvoid {name}_data(void) NAKED {{\n__asm\n{t}\n__endasm;\n}}\n"
        )
    c = ['#include "band.h"\n'] + [f"BANKREF_EXTERN({n}_data)\n" for n, _ in data]
    owner = {}
    for n, t in data:
        for lab in re.findall(r"^_(\w+)::", t, re.M):
            owner[lab] = n
    for name, parts, rank in index:
        c += [f"extern const uint8_t {l}[];\n" for _, l in parts]
        c.append(
            f"const sound_t {name} = {{{len(parts)}, {rank}, {{"
            + ", ".join(f"{{{ch}, BANK({owner[l]}_data), {l}}}" for ch, l in parts)
            + "}};\n"
        )
    files[f"{base}.c"] = "".join(c)
    if not heads:
        return {}, report, book
    files[f"{base}.h"] = (
        f'#ifndef {base.upper()}_H\n#define {base.upper()}_H\n#include "band.h"\nextern const sound_t {", ".join(heads)};\n#endif\n'
    )
    return files, report, book
