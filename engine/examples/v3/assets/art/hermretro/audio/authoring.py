"""Compose hardware effects and adaptive scores. All game actions run in the ordinary events phase."""

from pathlib import Path

from ..compiler.contract import ident, number
from ..compiler.emit import function, module
from ..world.terrain import mask
from . import tracker
from .banks import Banks
from .imports import layered, read_effect
from .instruments import PARTS, SongError
from .samples import read_samples
from .score import Book


def channels(parts):
    if unknown := set(parts) - PARTS.keys():
        raise SongError(f"Unknown channels {sorted(unknown)}. Choose p1, p2, w or n")
    return sum(1 << PARTS[part] for part in set(parts))


class Audio:
    def __init__(self, game):
        self.game = game
        self.source = []
        self.clips = {}
        self.groups = {}
        self.scoped = set()
        self.reserved = 0
        self.tracks = set()
        self.cues = set()
        self.effects = set()
        self.markers = []
        self.modules = {}
        self.routines = []
        self.regions = set()
        self.warn = []
        self.report = {}
        self.steps = False
        self.trace_conflicts = False

    def score(self, text):
        self.game.use("audio")
        self.source.append(text)
        return self

    def load(self, path):
        return self.score(Path(path).read_text(encoding="utf8"))

    def reserve(self, *parts):
        self.game.use("audio")
        self.reserved |= channels(parts)
        return self

    def effect(self, name, pattern=None, *, channel=None, priority=1, scope="game"):
        self.game.use("audio")
        self.effects.add(ident(name))
        if scope not in ("game", "room"):
            raise SongError("Use scope='room' to stop on exit or 'game' to finish across rooms")
        if scope == "room" and name not in self.scoped:
            self.scoped.add(name)
            self.game.native(f"sfx_stop(&sfx_{name});", phase="leave")
        if isinstance(pattern, dict):
            if channel is not None:
                raise SongError("Use the channel names in the effect mapping only")
            self._group(name, layered(pattern, priority))
        elif pattern is not None:
            if channel is not None:
                channels([channel])
            number(priority, 0, 255, "priority")
            self.score(f"sfx {name} {channel or ''} !{priority} = {pattern}")
        return f"sfx_play(&sfx_{name})"

    def _group(self, name, group):
        if ident(name) in self.groups:
            raise SongError(f"Effect {name} already defined")
        self.groups[name] = group

    def register_effect(self, name, group, *, scope="game"):
        self._group(name, group)
        return self.effect(name, scope=scope)

    def load_effect(self, name, source, *, slot=None, priority=1, scope="game"):
        """Import a Game Boy VGM/VGZ effect or a zero-based FX Hammer slot."""
        return self.register_effect(name, read_effect(source, slot, priority), scope=scope)

    def _target(self, name):
        self.game.use("audio")
        if name is None:
            return "NULL"
        self.effects.add(ident(name))
        return f"&sfx_{name}"

    def stop(self, name=None):
        return f"sfx_stop({self._target(name)})"

    def active(self, name=None):
        return f"sfx_active({self._target(name)})"

    def diagnostics(self):
        """Keep the latest blocked and interrupted effects for ROM checks."""
        self.game.use("audio")
        self.trace_conflicts = True
        return self

    def vary(self, base, name, *, pitch=0, length=1.0, volume=0, priority=None, scope=None):
        """Adjust every authored layer, inheriting priority and room lifetime by default."""
        ident(base)
        ident(name)
        number(pitch, -48, 48, "pitch")
        number(volume, -15, 15, "volume")
        if type(length) not in (int, float) or not 0 < length <= 16:
            raise SongError("Vary duration by a factor between 0 and 16")
        if priority is not None:
            number(priority, 0, 255, "priority")
        if scope is None:
            scope = "room" if base in self.scoped else "game"
        if base in self.clips:
            raise SongError("Vary an authored effect. Samples have no editable steps.")
        changes = f"{pitch:+d} *{length} v{volume:+d}"
        if base in self.groups:
            group = self.groups[base].vary(changes.split(), priority)
            return self.register_effect(name, group, scope=scope)
        rank = "" if priority is None else f"!{priority}"
        self.score(f"sfx {name} {rank} = {base} {changes}")
        return self.effect(name, scope=scope)

    def sample(self, name, source, *, priority=1, scope="game"):
        if ident(name) in self.clips:
            raise SongError(f"Sample {name} already defined")
        self.clips[name] = read_samples(source), number(priority, 0, 255, "priority")
        return self.effect(name, scope=scope)

    def ambience(self, name, *, when="1"):
        self.effect(name)
        self.game.on(when, f"hr_ambient(&sfx_{name})", phase="audio")
        return self

    def footsteps(self, sounds, *, interval=12, when=None):
        """Choose an effect by surface, with an optional 'default' fallback."""
        if not isinstance(sounds, dict) or not sounds or self.steps:
            raise SongError("Supply one nonempty mapping of surface to effect")
        if when is not None and (not isinstance(when, str) or not when.strip()):
            raise SongError("Give footsteps a C condition such as when='held & J_B'")
        self.steps = True
        number(interval, 1, 255, "step interval")
        code = []
        for surface, sound in sounds.items():
            if surface != "default":
                code.append(f"if (floor_type & {mask(surface)}u) {{ {self.effect(sound)}; }} else ")
        code.append(f"{{ {self.effect(sounds['default'])}; }}" if "default" in sounds else "{}")
        self.game.helper(Path(__file__).with_name("footsteps.h").read_text())
        self.game.native("hr_step_wait = 0;", phase="enter")
        active = "hr_walking()" if when is None else when
        moved = "hero.x != hero.old_x || hero.y != hero.old_y" if when is None else "1"
        surface = "uint16_t floor_type = hr_step_surface();" if len(code) > 1 else ""
        self.game.native(
            f"""
        if (!({active})) hr_step_wait = 0;
        else if (hr_step_wait) --hr_step_wait;
        else if ({moved}) {{
            {surface}
            hr_step_wait = {interval - 1};
            {"".join(code)}
        }}
        """,
            phase="events",
        )
        return self

    def tracker(self, name, source, *, speed_conversion=True, kind=None):
        """Register a tracker file and return a restart action. Use play(name) to start it again."""
        self.game.use("audio")
        name = ident(name)
        if name in self.modules:
            raise SongError(f"Duplicate tracker name {name}")
        number(len(self.modules) + 1, 1, 255, "tracker count")
        self.modules[name] = tracker.load(source, kind=kind, convert=speed_conversion)
        return self.play(name)

    def on_routine(self, index, action):
        """On tracker effect 6xy, route y to a game action with x in song_value."""
        self.game.use("audio")
        number(index, 0, 15, "tracker routine")
        self.routines.append(f"if (song_routine == {index}) {{ {action.rstrip().rstrip(';')}; }}")
        return self

    def halt(self):
        self.game.use("audio")
        return "music_stop()"

    def play(self, name, *, sync="now"):
        if sync not in ("now", "beat", "bar"):
            raise SongError("Use sync='now', 'beat' or 'bar'")
        self.game.use("audio")
        if name in self.modules:
            if sync != "now":
                raise SongError("Tracker files use sync='now'. Use an adaptive score for beat or bar transitions.")
            return f"hr_tracker_play(TRACK_{name})"
        self.tracks.add(ident(name))
        return f"hr_theme(&song_{name}, SYNC_{sync.upper()})"

    def region(self, room, name, *, sync="now"):
        room = ident(getattr(room, "name", room))
        self.regions.add(room)
        self.game.on("stage == ROOM_" + room, self.play(name, sync=sync), phase="enter")
        return self

    def cue(self, name):
        self.game.use("audio")
        self.cues.add(ident(name))
        return f"hr_cue(&song_{name})"

    def intensity(self, *parts):
        self.game.use("audio")
        return f"music_layers({channels(parts)})"

    def on_beat(self, action, *, track=None, bar=None, beat=None, every=1, offset=0, when="1"):
        self.game.use("audio")
        number(every, 1, 65535, "every")
        number(offset, 0, every - 1, "offset")
        conditions = []
        if track is not None:
            self.tracks.add(ident(track))
            conditions.append(f"beat_track == SONG_{track}")
        if bar is not None:
            conditions.append(f"music_bar == {number(bar, 0, 65535, 'bar')}")
        if beat is not None:
            conditions.append(f"music_beat == {number(beat, 0, 254, 'beat')}")
        if every > 1:
            conditions.append(f"(beats - 1u) % {every}u == {offset}u")
        conditions.append(f"({when})")
        self.markers.append(f"if ({' && '.join(conditions)}) {{ {action.rstrip().rstrip(';')}; }}")
        return self

    def compile(self, out, plan):
        if "audio" not in plan.packages:
            return
        if self.trace_conflicts:
            plan.charge("audio", "wram", 6)
            out.header += "\n#define HR_SOUND_DIAGNOSTICS 1\n"
        if self.steps:
            if not self.game.actors.player:
                raise SongError("Footsteps need a player")
            plan.charge("audio", "wram", 1)
            out.remember(1, "hr_step_wait")
            out.header += "\nextern uint8_t hr_step_wait;\n"
        if missing := self.regions - {room.name for room in self.game.world.rooms}:
            raise SongError(f"Unknown rooms for audio {sorted(missing)}")
        book = Book("\n".join(self.source))
        if conflict := book.songs.keys() & self.modules.keys():
            raise SongError(f"Choose distinct names for scores and tracker files {sorted(conflict)}")
        if missing := (self.tracks | self.cues) - book.songs.keys():
            raise SongError(f"Define tracks {sorted(missing)} using audio.score or audio.load")
        if self.scoped and not self.game.world.rooms:
            raise SongError("Room-scoped effects need at least one room")
        if missing := self.effects - book.fx.keys() - self.clips.keys() - self.groups.keys():
            raise SongError(f"Define effects {sorted(missing)} using g.sfx")
        for name in self.cues:
            if not book.songs[name].once:
                raise SongError(f"{name}: use once: for a temporary cue")
        out.header += f"\n#define HR_MUSIC_CHANNELS {15 ^ self.reserved}\n"
        if any(group.stereo for group in self.groups.values()):
            out.header += "#define HR_STEREO_FX 1\n"
        if book.songs:
            plan.charge("audio", "wram", 64)
            out.header += "#define HR_SCORE 1\n"
        elif self.markers:
            raise SongError("Beat actions need a score")
        banks = Banks(out)
        if self.modules:
            banks.channels.update(PARTS)
            imported = tracker.emit(out, plan, self.modules, self.routines)
        else:
            imported = {}
            if self.routines:
                raise SongError("Routine actions need a tracker file")
        out.header += "\n" + Path(__file__).with_name("audio.h").read_text()
        if self.cues:
            out.header += "#define HR_CUES 1\nvoid hr_cue(const sound_t *song) NONBANKED;\n"
            plan.charge("audio", "wram", 43)
        if self.markers:
            out.header += "#define HR_BEAT_ACTIONS 1\n"
            out.files["music_actions.c"] = module(function("hr_dispatch", "\n".join(self.markers)))
        self.report = banks.finish(book, self.clips, self.groups, plan)
        self.report.update(imported)
        for name in sorted(self.scoped):
            self.report["sfx_" + name]["scope"] = "room"
        self.warn = book.warn
        for name, (_, track) in self.modules.items():
            self.warn.extend(f"{name}: {note}" for note in track.warnings)
        for key, info in self.report.items():
            if key.startswith("song_") and self.reserved & channels(info["channels"]):
                self.warn.append(f"{key}: reserved channels stay silent during music")
