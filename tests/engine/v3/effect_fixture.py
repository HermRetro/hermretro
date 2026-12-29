"""Small synthetic sound files shared by the loader and project tests."""


def vgm(payload):
    data = bytearray(0x100)
    data[:4] = b"Vgm "
    data.extend(payload)
    for offset, value in {
        4: len(data) - 4,
        8: 0x161,
        0x34: 0xCC,
        0x80: 4194304,
    }.items():
        data[offset : offset + 4] = value.to_bytes(4, "little")
    return bytes(data)


def hammer():
    data = bytearray(0x8000)
    data[9:18] = b"FX HAMMER"
    data[0x33B] = 0xFF
    data[0x3F00:0x3F10] = bytes([2, 0x20, 0xA2, 0x80, 0x58, 8, 0xA1, 0x36, 3, 2, 0, 0, 0x58, 0x88, 0x81, 0x34])
    return data


TRIGGER = bytes([0xB3, 0x11, 0xF1, 0xB3, 0x12, 0x35, 0xB3, 0x13, 0x80])
