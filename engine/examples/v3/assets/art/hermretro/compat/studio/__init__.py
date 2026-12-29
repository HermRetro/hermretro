"""Opt-in, data-only migration of distributed GB Studio 4.x resources."""

from copy import deepcopy

from ...game import Game
from .catalog import Catalog, Diagnostics, string
from .extensions import Extensions
from .files import read_project
from .maps import image
from .repairs import Repairs
from .scenes import Scenes
from .values import Variables

RESOURCES = {"scene": "room", "actor": "actor", "trigger": "zone", "variable": "field", "font": "font"}


def resource_key(game, kind, name):
    if kind == "trigger" and name in game.hotspots.items:
        return "hotspot:" + name
    return f"{RESOURCES[kind]}:{name}"


def cartridge(catalog, requested):
    mode = catalog.options.get("colorMode", "mono")
    if mode not in ("mono", "mixed", "color"):
        raise ValueError(f"Unsupported project color mode {mode!r}")
    targets = {"mono": ("compatible", "dmg"), "mixed": ("compatible",), "color": ("gbc",)}[mode]
    choice = targets[0] if requested is None else requested
    if choice not in targets:
        raise ValueError(f"Use target {' or '.join(targets)} for a {mode} project")
    if mode == "mono" and choice == "compatible":
        catalog.diag.note("Monochrome source uses a dual-mode cartridge. Pass target='dmg' for single-speed mono.")
    return choice


class StudioProject:
    """Preflight one source snapshot. A blocked project cannot replace a working game."""

    def __init__(self, source, *, target=None, overrides=None, extensions=None, repairs=(), ports=None):
        self._catalog = None
        self._game = None
        self._diag = Diagnostics()
        self._extensions = Extensions()
        self._budget = None
        try:
            catalog = Catalog(*read_project(source), self._diag)
            self._catalog = catalog
            self._extensions.configure(catalog, extensions, ports)
            catalog.repairs = Repairs(repairs, self._diag)
            catalog.apply(deepcopy(overrides))
            catalog.revision.normalize(catalog)
            catalog.select_start()
            target = cartridge(catalog, target)
            sheets = catalog.by_type["sprite"].values()
            size = catalog.options.get("spriteMode", "8x16")
            height = 16 if sheets and all((sheet.get("spriteMode") or size) == "8x16" for sheet in sheets) else 8
            game = Game(catalog.title, target=target, sprite_height=height)
            if catalog.options.get("sgbEnabled"):
                if game.target != "gbc":
                    game.sgb.detect()
                    frame = catalog.files.get("assets/sgb/border.png")
                    if frame is not None:
                        game.sgb.border(image(catalog, "sgb", "border", source=frame))
                else:
                    self._diag.note("SGB functions are inactive on color-only cartridges.")
            variables = Variables(catalog, game)
            self._diag.note("V3 uses its own physics, interaction distances, camera, frame timing and scene cuts.")
            self._diag.note("Editor metadata and unused resources stay in the source project.")
            Scenes(catalog, game, variables, self._extensions).convert()
            self._extensions.finish()
            variables.finish()
            if not self._diag.blockers:
                game.studio_ids = {
                    resource_key(game, kind, name): f"{kind}:{uid}"
                    for (kind, uid), name in catalog.names.items()
                    if kind in RESOURCES
                }
                info = game.inspect()
                self._budget = info["profile"]["estimates"]
                self._game = game
        except (OSError, ValueError) as exc:
            self._diag.block("project", exc)
        finally:
            if self._catalog:
                self._catalog.pictures.clear()
                self._catalog.files.clear()

    @staticmethod
    def support(command):
        """Look up a translator and a play check without opening a project."""
        from .support import support

        return support(command)

    def report(self, *, limit=None):
        """Pass limit=3 for a short report grouped by reason and first location."""
        if limit is not None:
            summary = self._diag.summary(limit)
            return dict(
                ready=self._game is not None,
                target=self._game.target if self._game else None,
                suggestions=self._diag.suggestions(limit),
                repairs=deepcopy(self._diag.repairs),
                budget=deepcopy(self._budget),
                **self._extensions.summary(limit),
                **summary,
            )
        c = self._catalog
        return deepcopy(
            dict(
                ready=self._game is not None,
                target=self._game.target if self._game else None,
                version=c.version if c else None,
                start=c.options.get("startSceneId") if c else None,
                counts=dict(c.counts) if c else {},
                commands=dict(self._diag.commands),
                extensions=self._extensions.paths,
                **self._extensions.summary(),
                unsupported=self._diag.blockers,
                changes=self._diag.changes,
                repairs=self._diag.repairs,
                suggestions=self._diag.suggestions(),
                budget=self._budget,
            )
        )

    def events(self, command, *, source=None, **where):
        """Find source event IDs and paths by command, owner and exact argument values."""
        from .source_events import find

        if self._catalog is None:
            raise ValueError("Read the project report before looking up events")
        return find(self._catalog, command, source, where)

    def name(self, kind, identifier):
        """Look up the stable V3 symbol for a source resource ID."""
        if self._catalog is None:
            raise ValueError("Read the project report before looking up names")
        if string(kind, "resource type") not in RESOURCES:
            raise ValueError("Look up a scene, actor, trigger, font or variable. Use ids() for source assets.")
        return self._catalog.name(kind, identifier)

    def ids(self, kind):
        """Return source IDs and display names for overrides."""
        if self._catalog is None:
            raise ValueError("Read the project report before looking up IDs")
        entries = self._catalog.by_type.get(string(kind, "resource type"), {})
        return {uid: row.get("name", "") for uid, row in entries.items()}

    def game(self):
        """Return an independently editable V3 game after all checks pass."""
        if self._game is None:
            first = self._diag.blockers[0]
            raise ValueError(
                f"GB Studio import blocked at {first['at']}: {first['reason']}. See report()['unsupported']."
            )
        return deepcopy(self._game)
