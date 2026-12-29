"""Compile the variable lists for length-prefixed GB Studio exchanges."""

from ..compiler.contract import ident, number


def fields(value):
    if isinstance(value, str):
        value = (value,)
    if not isinstance(value, (list, tuple)):
        raise ValueError("Use a field or a list of fields for each side of an exchange")
    number(len(value), 1, 16, "packet fields")
    return tuple(ident(name) for name in value)


class Cable:
    def __init__(self, game):
        self.game = game
        self.packets = {}

    def host(self):
        self.game.use("cable")
        return "hr_cable_open(CABLE_HOST)"

    def join(self):
        self.game.use("cable")
        return "hr_cable_open(CABLE_JOIN)"

    def close(self):
        self.game.use("cable")
        return "hr_cable_open(CABLE_OFF)"

    def transfer(self, send, receive):
        """Exchange 1–16 signed game fields. Check cable_state before using the result."""
        src, dst = fields(send), fields(receive)
        if len(src) != len(dst) or len(set(dst)) != len(dst):
            raise ValueError("Use equal packet sizes and distinct destination fields")
        index = self.packets.setdefault((src, dst), len(self.packets))
        number(index, 0, 254, "packet index")
        self.game.use("cable")
        return f"hr_cable_begin({index})"

    def compile(self, out, plan):
        if "cable" not in plan.packages:
            return
        width = max([len(src) for src, _ in self.packets] or [1])
        plan.charge("cable", "wram", width * 4)
        load, reply, commit = [], [], []
        for (src, dst), index in self.packets.items():
            for name in src + dst:
                if name not in self.game.fields:
                    raise ValueError(f"Missing cable field {name}. Declare it with g.state first.")
            stores = [f"outbox[{i}]={name};" for i, name in enumerate(src)]
            writes = [f"{name}=inbox[{i}];" for i, name in enumerate(dst)]
            # A Studio host sees received words before assembling its reply.
            # Resolve overlapping fields without exposing half a transaction.
            echoes = [f"outbox[{i}]=inbox[{dst.index(name)}];" for i, name in enumerate(src) if name in dst]
            load.append(f"case {index}: {' '.join(stores)} return {len(src) * 2};")
            if echoes:
                reply.append(f"case {index}: {' '.join(echoes)} break;")
            commit.append(f"case {index}: {' '.join(writes)} break;")
        out.files["game_cable.h"] = f"""
#include "game_fields.h"
static int16_t outbox[{width}];
static volatile int16_t inbox[{width}];

static uint8_t load_packet(uint8_t id) {{
    switch (id) {{
        {chr(10).join(load)}
        default: return 0;
    }}
}}

static void prepare_reply(uint8_t id) {{
    switch (id) {{
        {chr(10).join(reply)}
        default: break;
    }}
}}

static void deliver(uint8_t id) {{
    switch (id) {{
        {chr(10).join(commit)}
        default: break;
    }}
}}
"""
