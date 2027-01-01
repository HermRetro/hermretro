"""Synthetic tracker files for parser checks and cartridge timing probes."""

from struct import pack


def uge(version=6, *, tempo=4, effect=6, param=0x71, note=90, automation=False, count=2, repeated=False):
    data = bytearray(pack("<I768x", version))
    for i in range(15 if version < 3 else 45):
        kind = i // 15 if version >= 3 else i % 3
        data.extend(pack("<I256xIBBIBIIIBII", kind, 0, 0, 8, 0, 0, 0, 0, 0, 2, 1, 0))
        if version >= 6:
            data.extend(pack("<IB", 0, int(automation)))
            data.extend(pack("<I4xIIB", 90, 0, 0, 0) * 64)
        else:
            data.extend(bytes(18 if version >= 4 else 12))
    data.extend(bytes((33 if version < 3 else 32) * 16))
    data.extend(pack("<I", tempo))
    if version >= 6:
        data.extend(pack("<BI", 0, 0))
    data.extend(pack("<I", count))
    for pattern in range(count):
        if version >= 5:
            data.extend(pack("<I", 0 if repeated else pattern))
        for i in range(64):
            # One optional isolated test pulse. All other rows are timing events or rests.
            test = pattern == 0 and i == 0
            data.extend(pack("<ii", note if test else 90, int(test and note != 90)))
            if version >= 6:
                data.extend(bytes(4))
            data.extend(pack("<iB", effect if not pattern else 0, param if not pattern else 0))
    for i in range(4):
        data.extend(pack("<III", 2, int(i != 0), 0))
    return bytes(data) + bytes(16 * 4)


def protracker():
    """An isolated pulse, speed controls, a delayed effect and a backwards loop."""
    data = bytearray(1084 + 1024)
    data[950] = 2
    data[1080:1084] = b"M.K."

    def set_cell(row, lane, op, value, period=0, instrument=0):
        at = 1084 + row * 16 + lane * 4
        data[at : at + 4] = bytes(
            ((instrument & 240) | (period >> 8), period & 255, (instrument & 15) << 4 | op, value)
        )

    set_cell(0, 0, 12, 48, 428, 1)
    set_cell(0, 1, 15, 5)
    set_cell(1, 0, 1, 3)
    set_cell(1, 1, 15, 150)
    set_cell(2, 0, 2, 7)
    set_cell(3, 0, 12, 0)
    set_cell(4, 1, 14, 0xD1)
    set_cell(4, 3, 14, 0xC2)
    set_cell(5, 2, 8, 0)
    set_cell(8, 0, 11, 0)
    return bytes(data)


if __name__ == "__main__":
    import sys

    sys.stdout.buffer.write(protracker() if sys.argv[1:] == ["mod"] else uge(note=24, automation=True))
