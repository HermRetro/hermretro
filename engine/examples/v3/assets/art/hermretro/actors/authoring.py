"""Conveniences over the same public plugins an author can replace."""

from ..compiler.contract import ident, number


class Gameplay:
    def prefab(self, name, **options):
        return self.actors.prefab(name, **options)

    def spawn(self, actor, **values):
        return self.actors.spawn(actor, **values)

    def actor(self, name, **options):
        return self.spawn(self.prefab(name, **options))

    def player(self, name="player", *, controller="topdown", **options):
        tuning = {
            key: options.pop(key)
            for key in list(options)
            if key
            in (
                "jump_height",
                "jump_distance",
                "time_to_apex",
                "acceleration_frames",
                "jump_buffer",
                "coyote_frames",
                "terminal",
                "gravity",
                "friction",
                "grid",
                "auto_retry",
                "restart",
                "reverse",
            )
        }
        return self.actor(name, controller=controller, **options).movement(**tuning)

    def enemy(self, name, *, behavior="patrol", **options):
        enemy = self.actor(name, role="enemy", behavior=behavior, **options)
        if behavior == "turret":
            enemy.attack("shot")
        return enemy

    def boss(self, name, *, health=12, **options):
        return self.enemy(name, behavior="boss", health=health, **options)

    def crate(self, name="crate", **options):
        return self.actor(name, role="crate", **options)

    def pickup(self, name, *, field=None, amount=1, effect="", **options):
        field = ident(field or name)
        if field not in self.fields:
            self.state(**{field: 0})
        number(amount, -32768, 32767, "pickup value")
        if effect == "inventory":
            if field not in self.inventory.items:
                self.inventory.add(field)
            effect = ""
        self.actors.pickups[name] = (field, amount, effect)
        return self.actor(name, role="pickup", **options)

    def npc(self, name, text, *, speaker="", choices=None, schedule=None, reactions=None, **options):
        talk = self.dialogue(name, text, speaker=speaker, choices=choices)
        for i, (when, line) in enumerate(reversed(list((reactions or {}).items()))):
            reply = self.dialogue(f"{name}_alt{i}", line, speaker=speaker)
            talk = f"if ({when}) {{ {reply}; }} else {{ {talk}; }}"
        self.actors.on_contact[name] = f"if (pressed & J_A) {{ {talk}; }}"
        actor = self.actor(name, role="npc", **options)
        if schedule:
            self.town.schedule(name, schedule)
        return actor

    def trigger(self, name, action, *, once=False, button=None, **options):
        when = "1" if not button else f"pressed & J_{ident(button).upper()}"
        self.actors.on_contact[name] = f"if ({when}) {{ {action}; {'hr_take(other);' if once else ''} }}"
        return self.actor(name, role="trigger", persistent=once, **options)

    def door(self, name, *, to=None, requires=None, destination=(-1, -1), push=False, **options):
        requires = requires or {}
        conditions = [f"{ident(k)} >= {number(v, 0, 32767, k)}" for k, v in requires.items()]
        x, y = destination
        number(x, -1, 32767, "destination x")
        number(y, -1, 32767, "destination y")
        if to is None:
            action = "won = 1;"
        elif to == "return":
            action = "hr_pop();"
        else:
            action = f"{'hr_push' if push else 'hr_go'}(ROOM_{ident(to)}, {x}, {y});"
        self.actors.on_contact[name] = (
            f"if ({' && '.join(conditions) or '1'}) {{ {action} }} else refused = 1;"
        )
        self.actors.doors.append((name, to, destination, requires))
        return self.actor(name, role="door", **options)

    def checkpoint(self, name, **options):
        return self.actor(name, role="checkpoint", **options)

    def platform(self, name, *, vertical=False, **options):
        return self.actor(name, role="platform", behavior="vertical" if vertical else "patrol", **options)

    def pool(self, extra):
        self.actors.extra = number(extra, 1, 64, "extra actor slots")
        return self
