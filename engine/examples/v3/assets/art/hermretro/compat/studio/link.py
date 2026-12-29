"""Lower GB Studio link roles and contiguous variable packets."""

from ...compiler.contract import number
from .values import literal

COMMANDS = {"EVENT_LINK_HOST", "EVENT_LINK_JOIN", "EVENT_LINK_CLOSE", "EVENT_LINK_TRANSFER"}


class Packets:
    def __init__(self, variables):
        self.variables = variables
        self.game = variables.game
        self.pending = []

    def action(self, site, command, args):
        cable = self.game.link
        roles = {"EVENT_LINK_HOST": cable.host, "EVENT_LINK_JOIN": cable.join, "EVENT_LINK_CLOSE": cable.close}
        if command in roles:
            return [("do", roles[command]())]
        count = number(literal(args.get("size", 1)), 1, 16, "link variables")
        source, target = (self.variables.field(args.get(k), site) for k in ("sendVariable", "receiveVariable"))
        if count == 1:
            action = cable.transfer(source, target)
        else:
            action = f"GS_PACKET_{len(self.pending)}()"
            self.pending.append((site.path, action, source, target, count))
        ready = ("until", "cable_state!=CABLE_BUSY")
        return [ready, ("do", action), ready]

    def finish(self):
        if not self.pending:
            return
        # The compiler assigns adjacent addresses to referenced numeric
        # globals in ID order. Unused IDs do not leave holes in RAM.
        catalog = self.variables.catalog
        ids = (uid for uid in catalog.by_type["variable"] if uid.isascii() and uid.isdecimal() and len(uid) <= 3)
        ordered = [self.variables.refs[key] for key in sorted(ids, key=int)]
        active = [name for name in ordered if name in self.variables.referenced]
        for path, action, source, target, count in self.pending:
            try:
                send = packet(active, source, count)
                receive = packet(active, target, count)
                self.game.headers.append(f"#define {action} {self.game.link.transfer(send, receive)}")
            except ValueError as exc:
                catalog.diag.block(path, exc)


def packet(active, start, count):
    if start not in active:
        raise ValueError("Use a numeric global ID to start a multi-variable link packet")
    index = active.index(start)
    result = active[index : index + count]
    if len(result) != count:
        raise ValueError(f"Packet at {start} needs {count} referenced globals. Use every field in the project.")
    return result
