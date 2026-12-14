"""Publishing a game: to GitHub or to a folder. Its Hermes side is gateway/."""

from . import publish_github

__all__ = ["publish_github"]

EVENTS: dict[str, str] = {}
