"""Resolve referenced tracker data and bind the four room-local music handlers."""

from pathlib import PurePosixPath

from ...compiler.contract import number
from .catalog import symbol
from .values import literal

COMMANDS = {"EVENT_MUSIC_PLAY", "EVENT_MUSIC_STOP", "EVENT_MUTE_CHANNEL", "EVENT_SET_MUSIC_ROUTINE"}


class Music:
    def __init__(self, catalog, game):
        self.catalog = catalog
        self.game = game
        self.audio = game.audio
        self.attached = {}

    def action(self, site, command, args, branch):
        if command == "EVENT_MUSIC_PLAY":
            play = self.track(args.get("musicId"))
            return [("do", "music_layers(15)"), ("do", play)]
        if command == "EVENT_MUSIC_STOP":
            return [("do", self.audio.halt())]
        if command == "EVENT_MUTE_CHANNEL":
            channels = args.get("channels", [])
            if not isinstance(channels, list):
                raise ValueError("Choose a list of active music channels 0–3")
            parts = [("p1", "p2", "w", "n")[number(c, 0, 3, "music channel")] for c in channels]
            return [("do", self.audio.intensity(*parts))]
        slot = number(literal(args.get("routine", 0)), 0, 3, "music routine")
        return self.bind(site, slot, branch("true"))

    def track(self, uid):
        name = self.catalog.name("music", uid)
        if name in self.audio.modules:
            return self.audio.play(name)
        path = self.catalog.paths["music", uid].removesuffix(".gbsres")
        data = self.catalog.files.get(path)
        kind = PurePosixPath(path).suffix.lower().lstrip(".")
        if kind not in ("uge", "mod") or not data:
            raise ValueError(f"Provide a UGE or four-channel MOD file beside {path}.gbsres")
        settings = self.catalog.get("music", uid).get("settings", {})
        if not isinstance(settings, dict) or type(settings.get("disableSpeedConversion", False)) is not bool:
            raise ValueError(f"Invalid tracker settings for {path}")
        action = self.audio.tracker(
            name, data, kind=kind, speed_conversion=not settings.get("disableSpeedConversion", False)
        )
        for warning in self.audio.modules[name][1].warnings:
            self.catalog.diag.note(f"{path}: {warning}")
        return action

    def bind(self, site, slot, steps):
        field = f"gs_cue{slot}"
        if slot not in self.attached:
            self.game.state(**{field: 0})
            self.game.native(f"{field}=0;", phase="enter")
            self.attached[slot] = []
        room = self.catalog.name("scene", site.scene)
        name = symbol("routine", site.path, "cue")
        launch = self.game.task(name, *(steps or [("wait", 1)]), room=room, start=False)
        bindings = self.attached[slot]
        index = len(bindings) + 1
        bindings.append(f"if ({field}=={index}) {launch};")
        return [("write", f"{field}={index}")]

    def finish(self):
        if self.attached and not self.audio.modules:
            self.catalog.diag.note("No music is played in this project. Music routines stay idle.")
            return
        for slot, branches in self.attached.items():
            # The driver exposes 16 vectors. Studio indexes four with the low two bits.
            self.audio.routines.append(f"if ((song_routine & 3)=={slot}) {{ {' '.join(branches)} }}")
