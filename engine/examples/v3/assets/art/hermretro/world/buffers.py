"""Pack temporary arrays for mutually exclusive rooms into one verified WRAM allocation."""

from ..compiler.contract import LIMITS, TYPES, WIDTH, ident, number
from ..compiler.emit import module


class RoomBuffers:
    def __init__(self):
        self.owners = {}
        self.rooms = {}

    def add(self, room, name, count, kind):
        symbol = "BUF_" + ident(name)
        if symbol in self.owners:
            raise ValueError(
                f"{room}: {symbol} already belongs to {self.owners[symbol]}. Choose another name."
            )
        if not isinstance(kind, str) or kind not in TYPES:
            raise ValueError(f"{room}: choose a buffer type from {list(TYPES)}")
        number(count, 1, LIMITS["wram"] // WIDTH[kind], f"{room}.{name} count")
        self.owners[symbol] = room
        self.rooms.setdefault(room, {})[symbol] = (kind, count)
        return symbol

    def compile(self, out, plan, costs):
        if not self.rooms:
            return
        layout = ["typedef union {"]
        aliases = []
        peak = 0
        for room, fields in self.rooms.items():
            size = sum(WIDTH[kind] * count for kind, count in fields.values())
            costs[room]["bufferBytes"] = size
            peak = max(peak, size)
            layout.append("    struct {")
            for symbol, (kind, count) in fields.items():
                layout.append(f"        {TYPES[kind]} field_{symbol}[{count}];")
                aliases.append(f"#define {symbol} (hr_room_buffers.room_{room}.field_{symbol})")
            layout.append(f"    }} room_{room};")
        plan.charge("room buffers", "wram", peak)
        layout += ["} hr_room_buffers_t;", "extern hr_room_buffers_t hr_room_buffers;"]
        out.public("game_buffers.h", "\n".join(layout + aliases))
        out.files["game_buffers.c"] = module(
            f"typedef char hr_buffer_size[sizeof(hr_room_buffers_t) == {peak} ? 1 : -1];\n"
            "hr_room_buffers_t hr_room_buffers;"
        )
        # Leave hooks can read the old storage. Even a same-room restart or save
        # restore enters afresh. Rewind stays in the room and restores the bytes.
        clear = "memset(&hr_room_buffers, 0, sizeof(hr_room_buffers));\n"
        out.before["enter"] = clear + out.before.get("enter", "")
        out.remember(peak, "hr_room_buffers")
