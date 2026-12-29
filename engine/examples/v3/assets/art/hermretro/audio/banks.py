"""Emit bank-local streams, fixed metadata and per-sound costs."""

from ..compiler.contract import ident, number
from ..compiler.emit import array
from . import effects, samples
from .encoding import Output, tokens
from .instruments import PARTS, SongError
from .streams import song_tracks


def markers(song):
    """Use the score's timing grid, including swing and partial beats."""
    grid = song.bar_frames()
    beat = 0
    times = []
    while beat * song.per_beat < song.bar:
        at = beat * song.per_beat
        i = int(at)
        offset = round(grid[i] + (at - i) * (grid[i + 1] - grid[i]))
        if offset >= grid[-1] or (times and offset <= times[-1]):
            raise SongError(f"{song.name}: lower tempo or swing to separate beats at display frame precision")
        times.append(offset)
        beat += 1
    number(len(times), 1, 255, "beats per bar")
    number(grid[-1], 1, 64800, "frames per bar")
    return times


class Banks:
    def __init__(self, out):
        self.out = out
        self.channels = set()
        self.index = ['#include "game_runtime.h"\n']
        self.report = {}
        self.names = set()
        self.fixed = 0

    def write(self, kind, name, stream, parts, frames, *, rank=0, tempo=None, loop=None, sample=False):
        key = kind + "_" + ident(name)
        if key.casefold() in self.names:
            raise SongError(f"Use a distinct sound name for {key} on case-insensitive file systems")
        self.names.add(key.casefold())
        label = "hr_" + key + "_data"
        file = f"music_{key}.c"
        self.out.files[file] = (
            f"#pragma bank 255\n#include <gb/gb.h>\nBANKREF({label})\n"
            f"void {label}(void) NAKED {{\n__asm\n{stream.text()}\n__endasm;\n}}\n"
        )
        self.index.append(f"BANKREF_EXTERN({label})\n")
        entries = []
        for part in parts:
            self.channels.add(part)
            address = f"hr_{key}_{part}"
            self.index.append(f"extern const uint8_t {address}[];\n")
            entries.append(f"{{{PARTS[part]}, BANK({label}), {address}}}")
        tag = number(len(self.report) + 1, 1, 255, "sounds")
        self.fixed += 5 + 4 * len(entries)
        self.index.append(
            f"const sound_t {key} = {{{len(entries)}, {rank}, {tag}, {tempo or 'NULL'}, {{"
            + ", ".join(entries)
            + "}};\n"
        )
        self.out.header += f"\nextern const sound_t {key};\n#define {kind.upper()}_{name} {tag}\n"
        self.report[key] = dict(
            id=tag,
            channels=list(parts),
            frames=frames,
            bytes=stream.size,
            priority=rank,
            loop=loop,
            sample=sample,
        )

    def song(self, book, song):
        name = ident(song.name)
        if not song.order or song.loop >= len(song.order):
            raise SongError(f"{name}: supply play: or once: with a nonempty section order and loop")
        times = markers(song)
        tracks, bars, loop = song_tracks(book, song)
        if not tracks:
            raise SongError(f"{name} has no notes or hits")
        output = Output(f"_hr_song_{name}")
        for part, track in tracks.items():
            blocks = [tokens(track.w, a, b) for a, b in zip(bars, bars[1:], strict=False)]
            output.stream(f"_hr_song_{name}_{part}", blocks, None if song.once else loop)
        self.index.append(array("hr_marks_" + name, times, "uint16_t", private=True))
        self.index.append(
            f"static const hr_tempo_t hr_tempo_{name} = {{{bars[-1]}, {bars[loop]}, {bars[1]}, "
            f"{loop}, {len(times)}, {int(song.once)}, hr_marks_{name}}};\n"
        )
        self.fixed += 12 + 2 * len(times)
        self.write(
            "song",
            name,
            output,
            tracks,
            bars[-1],
            tempo="&hr_tempo_" + name,
            loop=None if song.once else bars[loop],
        )

    def effect(self, name, chan, data, rank, *, sample=False):
        block, frames = samples.encode(data) if sample else effects.render(chan, data)
        output = Output(f"_hr_sfx_{name}")
        output.stream(f"_hr_sfx_{name}_{chan}", [block])
        self.write("sfx", name, output, [chan], frames, rank=rank, sample=sample)

    def group(self, name, group):
        output = Output(f"_hr_sfx_{name}")
        for part, block in group.parts.items():
            output.stream(f"_hr_sfx_{name}_{part}", [block])
        self.write("sfx", name, output, group.parts, group.frames, rank=group.rank)
        self.report["sfx_" + name]["source"] = group.origin

    def finish(self, book, clips, groups, plan):
        for song in book.songs.values():
            self.song(book, song)
        for name, (chan, segs, rank) in book.fx.items():
            self.effect(name, chan, segs, rank)
        for name, (data, rank) in clips.items():
            if name in book.fx:
                raise SongError(f"Choose different names for effect and sample {name}")
            self.effect(name, "w", data, rank, sample=True)
        for name, group in groups.items():
            if name in book.fx or name in clips:
                raise SongError(f"Choose a distinct name for effect {name}")
            self.group(name, group)
        if self.fixed > 8192:
            raise SongError("Audio index over 8 KiB in bank 0. Reduce tracks, beat markers or effects.")
        plan.charge("audio", "rom", self.fixed + sum(info["bytes"] for info in self.report.values()))
        plan.charge("audio", "audio_channels", len(self.channels))
        self.out.files["music_index.c"] = "".join(self.index)
        return self.report
