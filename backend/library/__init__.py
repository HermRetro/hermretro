"""The game library: its registry, the shelf and the Build binding. The Games page, the game tools, game workers and
Delete are its Hermes side, gateway/."""

from . import bindings, project_scripts, workspace
from .access import Access, resolve as engine_access
from .access import compatible as compatible_engine
from .bindings import BindingError
from .components.catalog import ART_FILES as COMPONENT_ART_FILES
from .components.discovery import brief_hint, opening_hint
from .components.recipes import mechanic_hint
from .file_guard import patch_context, project_patch
from .games import Registry, reset_places
from .shelf import public_session
from .source_files import read as read_source, remove as remove_source, write as write_source

__all__ = [
    "Access",
    "BindingError",
    "COMPONENT_ART_FILES",
    "Registry",
    "bindings",
    "brief_hint",
    "mechanic_hint",
    "opening_hint",
    "patch_context",
    "project_patch",
    "project_scripts",
    "workspace",
    "engine_access",
    "compatible_engine",
    "public_session",
    "read_source",
    "remove_source",
    "reset_places",
    "write_source",
]

# What the library tells other features (backend/system/events.py); payloads are keyword arguments.
EVENTS = {
    "library.build_reported": (
        "chromatic_build_report accepted a build card; game=<library id, str; None without a project>, "
        "assets=[the absolute image paths it shows, list of str]"
    ),
    "library.game_moved": (
        "An installed game's edited copy became a game of its own in a new folder (an update's or a go back's "
        "keep_both): its "
        "library entry moved; old=<the library id it had, str>, new=<its library id now, str>, old_root=<the folder it was "
        "in, str>, new_root=<its folder now, str>, identity=<the game id it had before it became a game of its own, str "
        "or None>, on_undo=<register an undo callback for a completed transfer>"
    ),
    "library.game_deleted": (
        "Delete removed a game, or a downloaded game's source (its folder or project is in the system trash); "
        "id=<its library id, str>, root=<its folder, str>, part=<\"everything\" or \"source\", str>"
    ),
}
