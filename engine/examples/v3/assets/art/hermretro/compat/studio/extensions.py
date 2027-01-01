"""Bind project commands to reviewed V3 actions without reading or running extension code."""

from collections import defaultdict
from pathlib import PurePosixPath

from .catalog import string
from .values import literal

EVENT_FILES = {".js", ".ts", ".mjs", ".cjs"}
EXECUTABLES = EVENT_FILES | {".c", ".h", ".s", ".asm", ".cpp", ".wasm"}


def bindings(mapping):
    if mapping is None:
        return {}
    if not isinstance(mapping, dict):
        raise ValueError("Map GB Studio commands to (plugin:event, parameters)")
    for cmd, entry in mapping.items():
        string(cmd, "event command")
        if not isinstance(entry, (tuple, list)) or len(entry) != 2 or not isinstance(entry[1], dict):
            raise ValueError(f"{cmd}: expected (plugin:event, parameters)")
        event, params = entry
        if ":" not in string(event, "plugin event"):
            raise ValueError(f"{cmd}: name a V3 plugin:event")
        for key, value in params.items():
            string(key, "plugin argument")
            string(value, "source argument")
    return mapping


class Extensions:
    """Executable plugins require a named replacement and a call in the converted game."""

    def __init__(self):
        self.paths = []
        self.native = defaultdict(list)
        self.commands = {}
        self.owners = {}
        self.unmapped = defaultdict(set)
        self.used = set()

    def scan(self, files):
        roots = set()
        for name in sorted(files):
            if not name.startswith("plugins/"):
                continue
            path = PurePosixPath(name)
            suffix = path.suffix.lower()
            if suffix not in EXECUTABLES:
                continue
            self.paths.append(name)
            folder, sep, _ = name.removeprefix("plugins/").partition("/events/")
            if sep and folder and suffix in EVENT_FILES:
                roots.add(folder)
            else:
                # Keep scoped packages separate even if they share a publisher.
                parent = path.parent.relative_to("plugins").as_posix()
                self.native[parent.partition("/engine/")[0].removesuffix("/engine")].append(name)
        return roots

    def configure(self, catalog, extensions, ports):
        self.catalog = catalog
        roots = self.scan(catalog.files)
        if self.paths:
            catalog.diag.note("Imported extension code never runs. Referenced plugin events require V3 bindings.")
        self.commands.update(bindings(extensions))
        if ports is None:
            ports = {}
        if not isinstance(ports, dict):
            raise ValueError("Map executable plugin folders to their replacement commands in ports")
        for folder, mapping in ports.items():
            string(folder, "plugin folder")
            if folder not in self.native or folder not in roots:
                raise ValueError(f"Expected a plugin with native code and event definitions under plugins/{folder}")
            if not mapping:
                raise ValueError(f"Bind at least one command for plugins/{folder}")
            for command, pair in bindings(mapping).items():
                if command in self.commands:
                    raise ValueError(f"Bind {command} once across extensions and ports")
                self.commands[command] = pair
                self.owners[command] = folder
        for folder, paths in self.native.items():
            if folder not in ports:
                catalog.diag.block(
                    paths[0],
                    f"Port native engine or executable extensions in plugins/{folder} ({len(paths)} files) with ports",
                )

    def finish(self):
        for command, folder in self.owners.items():
            if command not in self.used:
                self.catalog.diag.block(
                    f"plugins/{folder}", f"No active custom event used the replacement for {command}"
                )
            else:
                self.catalog.diag.note(
                    f"Replaced {command} in plugins/{folder} with {self.commands[command][0]}. Verify the port in play."
                )

    def summary(self, limit=None):
        if not self.native and not self.unmapped:
            return {}
        return dict(
            plugins=dict(
                native={folder: len(self.native[folder]) for folder in list(self.native)[:limit]},
                unmapped={
                    key: sorted(self.unmapped[key])[: 8 if limit else None] for key in list(self.unmapped)[:limit]
                },
                bound={key: self.commands[key][0] for key in sorted(self.used)[:limit]},
            )
        )

    def lower(self, game, variables, site, cmd, args):
        fields = {key for key in args if not string(key, "event argument").startswith("__")}
        if cmd not in self.commands:
            self.unmapped[cmd].update(fields)
            raise ValueError(f"Unmapped command {cmd}. Port it or bind a V3 plugin event.")
        event, params = self.commands[cmd]
        if cmd in self.owners:
            missing = fields - {source.split(":", 1)[-1] for source in params.values()}
            if missing:
                raise ValueError(f"{cmd}: bind all source arguments, including {sorted(missing)}")
        values = {}
        for key, source in params.items():
            kind, separator, prop = source.partition(":")
            if not separator:
                kind, prop = "number", source
            if prop not in args:
                raise ValueError(f"{cmd}: missing source argument {prop!r} for {event}.{key}")
            raw = args[prop]
            if kind == "field":
                values[key] = variables.field(raw, site)
            elif kind == "number":
                values[key] = literal(raw)
            elif kind == "bool":
                if type(raw) is not bool:
                    raise ValueError(f"{cmd}: expected true or false for {prop}")
                values[key] = raw
            elif kind == "actor":
                values[key] = site.actor(raw).name
            elif kind == "scene":
                values[key] = self.catalog.name(kind, raw)
            else:
                raise ValueError(f"Unsupported binding {kind!r}")
        action = game.call(event, **values)
        self.used.add(cmd)
        return [("do", action)]
