"""Read the physical mixer output and the callback count after real display frames."""

from pathlib import Path

from pyboy import PyBoy


def field(symbol):
    for line in Path("build/game.gbc.debug/game.sym").read_text().splitlines():
        words = line.split()
        if len(words) == 2 and words[1] == "_" + symbol:
            return int(words[0].split(":")[1], 16)
    raise AssertionError(symbol)


counter = field("signals")
gb = PyBoy("build/game.gbc", window="null", sound_emulated=True)
gb.set_emulation_speed(0)


def count():
    return gb.memory[counter] + gb.memory[counter + 1] * 256


def signal(frames):
    values = []
    for _ in range(frames):
        gb.tick(1, False, True)
        values.append(float(gb.sound.ndarray.std()))
    return max(values)


try:
    signal(180)
    gb.button("a")
    signal(5)
    assert signal(24) > 1
    start = count()
    signal(239)
    assert 63 <= count() - start <= 65, (start, count())
    gb.button("start")
    signal(9)
    frozen = count()
    assert signal(60) == 0 and count() == frozen
    gb.button("select")
    signal(32)
    assert count() > frozen
    gb.button("left")
    signal(8)
    gb.button("a")
    assert signal(30) == 0
    gb.button("b")
    signal(5)
    gb.button("a")
    assert signal(30) > 1
    gb.button("down")
    signal(8)
    last = count()
    assert signal(48) == 0 and count() == last
finally:
    gb.stop(save=False)
