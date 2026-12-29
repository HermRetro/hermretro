"""Single-chip Game Boy effects. Decode bounded data, never executable commands."""

from .instruments import SongError


def _frame(samples):
    # Round absolute sample positions, not individual waits. A VBlank is
    # 70,224 cycles. VGM counts samples at 44,100 Hz even for 50 Hz waits.
    denominator = 70224 * 44100
    return (samples * 4194304 + denominator // 2) // denominator


def _start(data):
    def word(start):
        return int.from_bytes(data[start : start + 4], "little")

    if len(data) < 0x40 or word(8) < 0x161:
        raise SongError("Use VGM 1.61 or newer with a complete Game Boy header")
    offset = 0x34 + word(0x34) if word(0x34) else 0x40
    if not 0x40 <= offset < len(data) or word(4) not in (0, len(data) - 4):
        raise SongError("Invalid VGM data offset or file size")
    if word(0x1C):
        raise SongError("Use a one-shot VGM effect without a loop")
    if offset >= 0x84 and word(0x80) not in (0, 4194304):
        raise SongError("Use one Game Boy chip at 4194304 Hz")
    return offset


class _Registers:
    def __init__(self, frames):
        self.frames = frames
        self.changed = {}
        self.triggers = set()
        self.active = set()
        self.speakers = 255
        self.wave = {}
        self.new_wave = False

    def write(self, address, value):
        if address in (0x14, 0x16):
            if (address == 0x14 and value == 0x77) or (address == 0x16 and value & 0x80):
                return
            raise SongError("A sound effect cannot change master volume or switch off the mixer")
        if address == 0x15:
            self.speakers = value
            return
        if 0x20 <= address <= 0x2F:
            self.wave[address - 0x20] = value
            self.new_wave = True
            return
        channel, reg = divmod(address, 5)
        if channel > 3 or (channel in (1, 3) and not reg):
            raise SongError(f"Unsupported Game Boy register 0x{address + 0xFF10:04x}")
        part = ("p1", "p2", "w", "n")[channel]
        if reg == 4 and value & 128:
            if part in self.triggers:
                raise SongError(f"Multiple triggers on {part} in one display frame")
            self.triggers.add(part)
            self.active.add(part)
        self.changed.setdefault(part, {})[reg] = value

    def flush(self, frame):
        if self.new_wave:
            if len(self.wave) != 16:
                raise SongError("Give all 16 wave RAM bytes before the first wave update")
            wave = bytes(self.wave[i] for i in range(16))
            self.frames.add("w", frame, ("wave", wave.hex()))
            self.new_wave = False
        if "w" in self.triggers and len(self.wave) != 16:
            raise SongError("A wave effect needs a complete wave before its first trigger")
        for part in ("p1", "p2", "w", "n"):
            if part in self.active or part in self.changed:
                self.frames.route(part, frame, self.speakers)
            if part in self.changed:
                self.frames.add(part, frame, self.changed[part])
        self.changed.clear()
        self.triggers.clear()


def read_vgm(data, frames, limit):
    cursor = _start(data)
    samples = frame = 0
    registers = _Registers(frames)

    def read(size):
        nonlocal cursor
        cursor += size
        if cursor > len(data):
            raise SongError("Truncated VGM command")
        return int.from_bytes(data[cursor - size : cursor], "little")

    try:
        while cursor < len(data):
            origin = cursor
            command = read(1)
            if command == 0x66:
                # A final trigger without a wait still gets its first display frame.
                if registers.triggers:
                    registers.flush(frame)
                    frame += 1
                if not registers.active:
                    raise SongError("No Game Boy channel trigger in this effect")
                return frame
            if command == 0xB3:
                registers.write(read(1), read(1))
                continue
            if command == 0x61:
                samples += read(2)
            elif command in (0x62, 0x63):
                samples += 735 if command == 0x62 else 882
            elif 0x70 <= command <= 0x7F:
                samples += command - 0x6F
            else:
                raise SongError(f"Unsupported VGM command 0x{command:02x}")
            end = _frame(samples)
            if end > limit:
                raise SongError(f"Trim the effect to {limit} frames or less")
            if end > frame:
                registers.flush(frame)
                frame = end
    except SongError as error:
        raise SongError(f"VGM byte 0x{origin:x}: {error}") from error
    raise SongError("VGM effect is missing its end command")
