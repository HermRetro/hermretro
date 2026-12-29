"""Conveniences over the same public plugins an author can replace."""

from ..compiler.contract import ident, number
from ..timeline.controls import code
from . import interactions
from .handling import switch
from .movement import MOVEMENT


class Gameplay:
    def prefab(self, name, **options):
        return self.actors.prefab(name, **options)

    def spawn(self, actor, **values):
        return self.actors.spawn(actor, **values)

    def wave(self, name, actor, *, every=60, live=1, count=0, when="1", **placement):
        return self.actors.waves.add(name, actor, every, live, count, when, placement)

    def actor(self, name, **options):
        return self.spawn(self.prefab(name, **options))

    def playback(self, name, *, clip=None, frame=None, speed=None, loop=None, room=None):
        """C action for one named placement. Zero speed pauses. Seeking never fires a frame event."""
        ref = self.actor_ref(name, room=room)
        return self.actors.playback.action(name, ref, clip, frame, speed, loop)

    def resize(self, name, width, height, *, offset=(0, 0), room=None, clear=True):
        """Change a body relative to its initial shape, preserving its visual origin. Returns a C success expression."""
        number(width, 1, 128, "collision width")
        number(height, 1, 128, "collision height")
        if type(clear) is not bool:
            raise ValueError("Choose clear=True to check walls before resizing")
        if not isinstance(offset, (list, tuple)) or len(offset) != 2:
            raise ValueError("Use an (x,y) pixel offset for the body")
        dx, dy = [number(n, -255, 255, "body offset") for n in offset]
        ref = self.actor_ref(name, room=room)
        self.actors.resize = True
        return f"hr_resize_actor(&{ref},{dx},{dy},{width},{height},{int(clear)})"

    def actor_ref(self, name, *, room=None):
        """C expression for the unique placement in this room. Use only while the room owns the slot."""
        label = ident(getattr(name, "name", name))
        place = None if room is None else ident(getattr(room, "name", room))
        self.use("actors")
        refs = self.actors.references
        slot = refs.setdefault((label, place), f"HR_SLOT_{len(refs)}")
        return f"actors[{slot}]"

    def player(self, name="player", *, controller="topdown", **options):
        tuning = {key: options.pop(key) for key in list(options) if key in MOVEMENT and key != "speed"}
        return self.actor(name, controller=controller, **options).movement(**tuning)

    def pointer(self, name="player", *, confirm="a", cancel="b", cycle="select", on_cancel="", hover=None, **options):
        """Create a cursor player. The upper left pixel selects the highest priority hotspot."""
        self.hotspots.bind(confirm, cancel, cycle, on_cancel)
        if "sprite" not in options:
            self.sprite("hrPointer", "3....... 33...... 323..... 3223.... 32223... 333333.. 3..3.... ...33...")
            options["sprite"] = "hrPointer"
            if hover is None:
                self.sprite("hrPointerHot", "2....... 22...... 232..... 2332.... 23332... 222222.. 2..2.... ...22...")
                hover = "hrPointerHot"
        options.setdefault("restart", False)
        player = self.player(name, controller="pointer", **options)
        if hover:
            player.pose(hover, when="pointer_focus")
        return player

    def hotspot(
        self, name, action, *, at=None, size=None, actor=None, room=None, priority=0, when="1", enter="", leave=""
    ):
        return self.hotspots.add(name, action, at, size, actor, room, priority, when, enter, leave)

    def shooter(
        self,
        name="player",
        *,
        direction="right",
        scroll=1,
        every=1,
        movement="free",
        walls="stop",
        wall_group=0,
        follow_arrival=False,
        damage=1,
        aim="forward",
        fire=True,
        **options,
    ):
        """Scroll through an existing room. Set fire=False to supply a custom weapon."""
        self.use(
            "shooter",
            direction=direction,
            scroll=scroll,
            every=every,
            movement=movement,
            walls=walls,
            wall_group=wall_group,
            follow_arrival=follow_arrival,
            damage=damage,
            aim=aim,
        )
        options.setdefault("health", 3)
        options.setdefault("speed", 2)
        player = self.player(name, controller="shooter", **options)
        if fire is not False:
            if not (fire is True or isinstance(fire, dict)):
                raise ValueError("Use fire=True, False or a mapping of projectile options")
            shot = dict(speed=8, cooldown=8, repeat=True)
            if fire is not True:
                shot.update(fire)
            player.attack("shot", **shot)
        return player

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

    def npc(
        self,
        name,
        text,
        *,
        speaker="",
        choices=None,
        schedule=None,
        reactions=None,
        button="a",
        reach=0,
        facing=False,
        priority=0,
        consume=None,
        when=None,
        **options,
    ):
        talk = self.dialogue(name, text, speaker=speaker, choices=choices)
        for i, (condition, line) in enumerate(reversed(list((reactions or {}).items()))):
            reply = self.dialogue(f"{name}_alt{i}", line, speaker=speaker)
            talk = f"if ({condition}) {{ {reply}; }} else {{ {talk}; }}"
        interactions.register(
            self.actors,
            name,
            talk + ";",
            button=button,
            reach=reach,
            facing=facing,
            priority=priority,
            consume=consume,
            edge="enter" if button is None else "stay",
            when=when,
        )
        actor = self.actor(name, role="npc", **options)
        if schedule:
            self.town.schedule(name, schedule)
        return actor

    def zone(self, name, enter="", *, at, size=(8, 8), leave="", room=None, button=None, camera=False):
        """First overlapping rectangle wins. A button repeats entry while inside."""
        return self.zones.add(name, enter, leave, at, size, room, button, camera)

    def trigger(
        self,
        name,
        action,
        *,
        once=False,
        button=None,
        reach=0,
        facing=False,
        priority=0,
        consume=None,
        edge="stay",
        when=None,
        **options,
    ):
        switch(once, f"{name} once")
        action = code(action, name) + ("; hr_take(other);" if once else ";")
        interactions.register(
            self.actors,
            name,
            action,
            button=button,
            reach=reach,
            facing=facing,
            priority=priority,
            consume=consume,
            edge=edge,
            when=when,
        )
        return self.actor(name, role="trigger", persistent=once, **options)

    def door(
        self,
        name,
        *,
        to=None,
        requires=None,
        when=None,
        destination=(-1, -1),
        push=False,
        pop_all=False,
        open_sprite=None,
        block=False,
        **options,
    ):
        if requires is None:
            requires = {}
        if not isinstance(requires, dict):
            raise ValueError(f"Door {name} requires a mapping of fields to minimum values")
        conditions = [f"{ident(k)} >= {number(v, 0, 32767, k)}" for k, v in requires.items()]
        if when is not None:
            if not isinstance(when, str) or not when.strip():
                raise ValueError(f"Door {name} needs a C condition for when")
            conditions.append(f"({when})")
        x, y = destination
        number(x, -1, 32767, "destination x")
        number(y, -1, 32767, "destination y")
        if pop_all and to != "return":
            raise ValueError(f"Door {name} needs to='return' for pop_all")
        if to is None:
            action = "won = 1;"
        elif to == "return":
            action = "hr_pop_all();" if pop_all else "hr_pop();"
        else:
            action = f"{'hr_push' if push else 'hr_go'}(ROOM_{ident(to)}, {x}, {y});"
        if (block or open_sprite is not None) and not conditions:
            raise ValueError(f"Door {name} needs requires or when to distinguish open from locked")
        door = self.actor(name, role="door", **options)
        if conditions:
            ready = " && ".join(conditions)
            if open_sprite is not None:
                door.pose(open_sprite, when=ready)
            denial = "refused = 1;"
            if block:
                self.actors.blocking_doors = True
                denial += " hr_stop_at_door(other);"
            action = f"if ({ready}) {{ {action} }} else {{ {denial} }}"
        self.actors.on_contact[name] = action
        self.actors.doors.append((name, to, destination, requires))
        return door

    def checkpoint(self, name, **options):
        return self.actor(name, role="checkpoint", **options)

    def platform(self, name, *, vertical=False, **options):
        return self.actor(name, role="platform", behavior="vertical" if vertical else "patrol", **options)

    def pool(self, extra):
        self.actors.extra = number(extra, 1, 64, "extra actor slots")
        return self
