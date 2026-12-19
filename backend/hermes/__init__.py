"""The Hermes layer. Importing it hands Hermes's own answer for the Hermes home to backend.system, before anything
reads a location.

Features may import ``api``, ``declare``, ``finite_chat``, ``host``, ``playtesting``, ``results``, ``tool_args`` and ``workflow``.
"""

from ..system import hermes_home as _hermes_home
from . import api as _api

_hermes_home.provide(_api.default_hermes_root)

__all__ = ["api", "declare", "finite_chat", "host", "playtesting", "results", "tool_args", "workflow"]
