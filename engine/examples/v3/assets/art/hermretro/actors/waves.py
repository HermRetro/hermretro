"""Reserve ordinary actor slots and let a gameplay timer activate each group."""

from ..compiler.contract import ident, number
from .prefabs import Actor


class Waves:
    def __init__(self, actors):
        self.actors = actors
        self.names = []
        self.slots = {}

    def add(self, name, actor, every, live, count, when, placement):
        game = self.actors.game
        if isinstance(actor, str):
            if actor not in self.actors.types:
                raise ValueError(f"Define a prefab named {actor} before scheduling it")
            actor = self.actors.types[actor]
        if (
            not isinstance(actor, Actor)
            or actor.game is not game
            or not isinstance(when, str)
            or not when.strip()
        ):
            raise ValueError("Use a prefab from this game and a nonempty wave condition")
        data = {**actor.values, **placement}
        if data.get("role") == "player" or data.get("controller") or data.get("persistent"):
            raise ValueError("Choose a nonpersistent, nonplayer prefab for a wave")
        number(live, 1, 96, "live wave slots per marker")
        number(count, 0, 32767, "wave count")
        number(every, 1, 32767, "wave interval")
        if count and count < live:
            raise ValueError("Choose no more live slots than the total wave count")
        ident(name)
        index = number(len(self.names) + 1, 1, 32, "waves")
        game.use("waves").state(**{name: 0})
        self.names.append(name)
        for _ in range(live):
            self.slots[len(self.actors.spawns)] = index
            self.actors.spawn(actor, **{**placement, "persistent": False})
        gate = f"!won && !lost && ({when})"
        room = data.get("room")
        if room is not None:
            gate += f" && stage == ROOM_{ident(getattr(room, 'name', room))}"
        elif not isinstance(data.get("at"), str):
            gate += " && stage == 0"
        if count:
            gate += f" && {name} < {count}"
        game.timer(
            "wait_" + name,
            every,
            f"if ({name} < 32767) ++{name}",
            repeat=True,
            ready=f"hr_spawn_wave({index})",
            room=True,
            when=gate,
        )
        return actor

    def compile(self, out, plan, capacity):
        if not self.names:
            raise ValueError("Use g.wave to choose a prefab and its spawn interval")
        plan.charge("waves", "wram", capacity)
        lines = [f"    {name} = 0;" for name in self.names]
        out.files["game_waves.h"] = "static void hr_reset_waves(void) {\n" + "\n".join(lines) + "\n}\n"
        out.header += "\nuint8_t hr_spawn_wave(uint8_t group) BANKED;\n"
