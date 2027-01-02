# Music and effects from notes

GB Studio plays a song from C data in the game's own plugin, with its own music player. Write the notes in this script,
save it as `art/sound.py` and run it with `chromatic_project_script`. It needs `musicDriver` `huge`, the default.
`ENGINE` is the `engine` folder of the game's plugin. A new one needs `engine.json` with `{"version": "4.3.0-e1"}`.

```python
"""Writes this game's songs and effects as C for GB Studio's own music player."""

from pathlib import Path

ENGINE = Path("plugins/mygame/engine")
STEPS = dict(C=0, D=2, E=4, F=5, G=7, A=9, B=11)
DRUMS = dict(K="DN(18,1,0)", S="DN(44,2,0)", H="DN(58,3,0)")
HOLD, CUT = "DN(___,0,0)", "DN(___,0,0xE00)"
header = ["#pragma once", '#include "music_manager.h"']


def save(name, kind, code):
    header.append(f"BANKREF_EXTERN({name})\nextern const {kind};")
    (ENGINE / "src").mkdir(parents=True, exist_ok=True)
    (ENGINE / f"src/{name}.c").write_text(f'#pragma bank 255\n#include "sound.h"\n{code};\n')


def cells(line, instrument):
    out = []
    for token in line.split():
        note, _, steps = token.partition(":")
        pitch = STEPS.get(note[0], 0) + ("#" in note) + 12 * int(note[-1]) - 24 if note[-1].isdigit() else 0
        out.append({"-": HOLD, "x": CUT, **DRUMS}.get(note, f"DN({pitch},{instrument},0)"))
        out += [HOLD] * (int(steps or 1) - 1)
    assert len(out) == 64, f"{len(out)} steps, not 64: {line}"
    return ",".join(out)


def song(name, tempo, *sections):
    data = {}
    orders = [
        ",".join(data.setdefault(cells(line, i), f"p{len(data)}") for line in part)
        for i, part in zip((2, 1, 1, 1), zip(*sections))
    ]
    save(
        name,
        f"hUGESong_t {name}",
        f"""static const hUGEDutyInstr_t duty[] = {{{{8,0x80,0xA4,0,0x80}},{{8,0,0x52,0,0x80}}}};
static const hUGEWaveInstr_t wave[] = {{{{0,0x20,0,0,0x80}}}};
static const hUGENoiseInstr_t noise[] = {{{{0xA1,0,0x80}},{{0x71,0,0x80}},{{0x31,0,0x80}}}};
static const unsigned char waves[] = {{1,35,69,103,137,171,205,239,254,220,186,152,118,84,50,16}}, length = {2 * len(sections)};
"""
        + "".join(f"static const unsigned char {p}[] = {{{c}}};\n" for c, p in data.items())
        + "".join(f"static const unsigned char *const order{i}[] = {{{o}}};\n" for i, o in enumerate(orders))
        + f"BANKREF({name})\nconst hUGESong_t {name} = {{{tempo},&length,order0,order1,order2,order3,duty,wave,noise,0,waves}}",
    )


def wait(ticks):
    return [min(15, ticks - 1 - i) << 4 for i in range(0, ticks, 16)]


def tone(hz, ticks, envelope=0xA2, duty=0x80, sweep=8):
    period = round(2048 - 131072 / hz)
    return [1, 0xF8, sweep, duty, envelope, period & 255, 0x80 | period >> 8, *wait(ticks)]


def noise(pitch, ticks, envelope=0xA2):
    return [1, 0x7B, 0, envelope, pitch, 0x80, *wait(ticks)]


def effect(name, *parts):
    data = ",".join(map(str, [*sum(parts, []), 1, 7]))
    save(name, f"uint8_t {name}[]", f"BANKREF({name})\nconst uint8_t {name}[] = {{{data}}}")


ROLL = "D4:2 A4:2 D5:2 A4:2 F5:2 A4:2 D5:2 A4:2 " * 4
BASS, BEAT = "D4:6 D4:2 A4:6 A4:2 " * 4, "K:4 H:4 S:4 H:4 " * 4
VERSE = (ROLL, "A5:4 D6:4 E6:4 F6:4 E6:8 D6:8 F6:4 E6:4 D6:4 A5:4 D6:12 x:4", BASS, BEAT)
BRIDGE = (ROLL, "A5:16 G5:16 F5:16 E5:16", BASS, "-:64")
song("song_field", 7, VERSE, VERSE, BRIDGE)
effect("fx_jump", tone(330, 26, 0x91, sweep=0x15))
effect("fx_bell", tone(880, 30), tone(1320, 60))
effect("fx_hit", noise(0x54, 20, 0xC2), tone(160, 40, sweep=0x1D))

(ENGINE / "include").mkdir(exist_ok=True)
(ENGINE / "include/sound.h").write_text("\n".join(header) + "\n")
```

- **Songs.** A section is four bars of 16 steps on four channels: a pulse that effects borrow, the lead, the bass and
  the drums. `D5:4` holds a note for four steps, `-` lets the last one ring and `x` cuts it. C4 is middle C and the bass
  sounds an octave below what is written. A step lasts `tempo` 64ths of a second, so 7 is about 137 beats a minute.
  A song starts over after its last section. For a jingle add silent sections and start the next song before they end.
- **Effects.** Ticks are 256ths of a second. The first digit of `envelope` is the volume and the second how slowly it
  fades. `sweep` `0x15` slides up and `0x1D` down. Low `noise` pitches hiss and high ones rumble.
- **From a scene or trigger** use the event `EVENT_GBVM_SCRIPT` with `references: []` and this `script`. The number before
  the priority is the channels the effect uses: 1 for tones, 8 for noise, 9 for both. `VM_MUSIC_STOP` ends a song.

```
.globl ___bank_song_field, _song_field
VM_MUSIC_PLAY ___bank_song_field, _song_field, .MUSIC_LOOP
.globl ___bank_fx_bell, _fx_bell
VM_SFX_PLAY ___bank_fx_bell, _fx_bell, 1, .SFX_PRIORITY_NORMAL
```

- **From the plugin's own C** include `sound.h`, then `music_load(BANK(song_field), &song_field)`, `music_stop()` or
  `music_play_sfx(BANK(fx_bell), fx_bell, MUSIC_CH_1, MUSIC_SFX_PRIORITY_NORMAL)`.
