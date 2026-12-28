"""Stable decision keys for live Guided. Custom topics keep their own identity."""

import re

from .plan_fields import StageError

# Only equivalent subjects share an answer. A course layout and a course theme
# both need pictures, but choosing one must never settle the other.
_ALIASES = {
    "name": ("game name", "game title"),
    "start": ("start screen", "title screen", "opening screen", "titlescreen"),
    "cover": ("cover art", "game cover", "box art", "cover artwork"),
    "ending": ("final scene", "story ending", "game ending", "finale"),
    "look": ("art style", "art direction", "visual style"),
    "layout": ("levels", "level layout", "level design"),
    "play": ("gameplay", "how it plays", "core gameplay"),
}
_KEYS = {name: key for key, labels in _ALIASES.items() for name in (key, *labels)}
_ART = frozenset(
    [
        "art",
        "artwork",
        "palette",
        "colors",
        "colours",
        "scenery",
        "layout",
        "levels",
        "level",
        "map",
        "course",
        "track",
        "route",
        "character",
        "cast",
        "sprite",
        "sprites",
        "environment",
        "design",
        "board",
        "world",
    ]
)
_PLAY = frozenset(
    [
        "handling",
        "controls",
        "physics",
        "mechanics",
        "difficulty",
        "speed",
        "movement",
        "driving",
        "tension",
        "timing",
        "pacing",
    ]
)
_WRITING = frozenset(["dialogue", "writing", "wording", "lines", "voice", "script", "text"])
KINDS = ("name", "cover", "start", "visual", "play", "text")


def key(label):
    label = " ".join(label.casefold().split())
    return _KEYS.get(label, label)


def kind(label, requested=None):
    """Explicit media types also work for game-specific and non-English topics."""
    topic = key(label)
    words = set(re.findall("[a-z]+", topic))
    known = None
    if topic in ("name", "cover", "start"):
        known = topic
    elif words & _WRITING:
        known = "text"
    elif topic == "play" or words & _PLAY:
        known = "play"
    elif topic == "look" or words & _ART:
        known = "visual"
    if requested is not None and (
        requested not in KINDS
        or (known and requested != known)
        or (requested in ("name", "cover", "start") and requested != known)
    ):
        raise StageError("INVALID", f"Use {known or 'a supported decision type'} for this topic.")
    return known or requested
