"""Lower validated tracker data to an independent switchable bank per song."""

from pathlib import Path

from ...compiler.emit import array, function, module
from ..instruments import SongError


def instruments(track, tables):
    """Retain slot numbers, but only emit automation tables reachable from a played note."""
    used = set()
    for lane, column in enumerate(track.orders):
        for key in set(column):
            data = track.patterns[key]
            for i in range(0, len(data), 3):
                if data[i] != 90:
                    used.add(((0, 0, 1, 2)[lane], data[i + 1] >> 4))
    groups = []
    for kind, group in enumerate(track.voices):
        noise = kind == 2
        c_type = "hr_noise_t" if noise else "hr_tone_t"
        lines = [f"static const {c_type} v{kind}[15] = {{"]
        for slot, voice in enumerate(group, 1):
            pointer = "0"
            if voice.table and (kind, slot) in used:
                pointer = tables.setdefault(voice.table, f"t{len(tables)}")
            values = [*voice.registers, pointer, voice.mask]
            if noise:
                values.extend((0, 0))
            lines.append("    {" + ", ".join(map(str, values)) + "},")
        if not group:
            lines.append("    {0},")
        lines.append("};")
        groups.append("\n".join(lines))
    return groups


def pack(symbol, track):
    blocks, tables, columns = {}, {}, []
    for lane, column in enumerate(track.orders):
        pointers = [blocks.setdefault(track.patterns[k], f"p{len(blocks)}") for k in column]
        columns.append(f"static const uint8_t *const o{lane}[] = {{" + ", ".join(pointers) + "};")
    groups = instruments(track, tables)
    # Descriptor, order size byte, four pointer columns and three 15-slot banks of six bytes.
    count = len(track.orders[0])
    size = 21 + 1 + 8 * count + 3 * 15 * 6 + len(track.waves) + sum(map(len, blocks)) + sum(map(len, tables))
    if size > 16384:
        raise SongError(f"Track needs {size} bytes in one 16384-byte ROM bank. Reuse patterns or split the track.")
    src = [
        "#pragma bank 255",
        '#include "game_tracker_data.h"',
        f"BANKREF({symbol})",
        f"static const uint8_t length = {count * 2};",
        *(array(key, data, private=True) for data, key in blocks.items()),
        *(array(key, data, private=True) for data, key in tables.items()),
        *columns,
        *groups,
        array("waves", track.waves, private=True),
        f"const hr_track_t {symbol} = {{",
        f"    {track.tempo}, &length, {{o0, o1, o2, o3}},",
        "    v0, v1, v2, hr_cues, waves",
        "};",
    ]
    return "\n".join(src) + "\n", size


def emit(out, plan, tracks, routines):
    out.files["game_tracker_data.h"] = Path(__file__).with_name("format.h").read_text()
    code = ['#include "game_runtime.h"', '#include "game_tracker_data.h"']
    entries = []
    report = {}
    out.header += f"#define HR_TRACKER {len(tracks)}\n"
    for index, (name, (kind, track)) in enumerate(tracks.items(), 1):
        symbol = f"hr_track_{index}"
        data, size = pack(symbol, track)
        out.files[f"game_track_{index}.c"] = data
        out.header += f"#define TRACK_{name} {index}\n"
        code.extend((f"BANKREF_EXTERN({symbol})", f"extern const hr_track_t {symbol};"))
        entries.append(f"    {{BANK({symbol}), &{symbol}}},")
        report["song_" + name] = dict(
            id=index,
            source=kind,
            orders=len(track.orders[0]),
            channels=["p1", "p2", "w", "n"],
            bytes=size,
            ticks=track.tempo,
        )
        plan.charge("audio", "rom", size + 3)
    code.append("typedef struct { uint8_t bank; const hr_track_t *song; } hr_track_ref_t;")
    code.append("static const hr_track_ref_t playlist[] = {")
    code.extend(entries)
    code.append("};")
    code.append(Path(__file__).with_name("player.c").read_text())
    out.files["game_tracker.c"] = "\n".join(code)
    # Driver data and fixed ROM, including the routine vector. Game actions are banked.
    plan.charge("audio", "wram", 100 + 4)
    plan.charge("audio", "rom", 1947 + 32)
    if routines:
        out.header += "#define HR_ROUTINES 1\n"
        plan.charge("audio", "wram", 22)
        out.files["game_routines.c"] = module(function("hr_signal", "\n".join(routines)))
    return report
