"""Installing a game from a link or a file, its updates, going back and Keep both. Its Hermes side is gateway/."""

from . import discover
from . import install_archive
from . import install_build
from . import install_check
from . import install_git
from . import install_github
from . import install_locks
from . import install_previous
from . import install_source
from . import install_stage
from . import install_updates
from .install_locks import SwapError
from .install_recovery import recover

__all__ = [
    "SwapError",
    "discover",
    "install_archive",
    "install_build",
    "install_check",
    "install_git",
    "install_github",
    "install_locks",
    "install_previous",
    "install_source",
    "install_stage",
    "install_updates",
    "recover",
]

EVENTS: dict[str, str] = {}
