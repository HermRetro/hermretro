"""The game library: its registry, the shelf and the Build binding. The Games page, the game tools, game workers and
Delete are its Hermes side, gateway/."""

from . import bindings
from .bindings import BindingError
from .bindings import kind_of as started_kind
from .games import Registry, reset_places
from .observe import SELECTORS
from .shelf import public_session
from .store import RegistryError

__all__ = [
    "BindingError",
    "Registry",
    "RegistryError",
    "SELECTORS",
    "bindings",
    "public_session",
    "reset_places",
    "started_kind",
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
