"""Select a cue only if the active HermRetro Engine game can use it."""

import re

from .topic_cues import ACTIONS, FOCUS, Focus

_FORMS = {
    "gamepad": "controller",
    "joypad": "controller",
    "automatically": "auto",
    "scrolling": "scroll",
    "colour": "color",
    "walking": "walk",
    "sliding": "slide",
    "moving": "move",
    "pressing": "press",
    "typing": "type",
    "larger": "large",
    "bigger": "large",
    "releasing": "release",
    "showing": "show",
    "displaying": "display",
    "changing": "change",
    "firing": "fire",
    "smoothly": "smooth",
    "older": "old",
    "powering": "power",
    "icy": "ice",
    "piercing": "pierce",
    "revealing": "reveal",
    "counting": "count",
    "pressed": "press",
    "erased": "erase",
    "passing": "pass",
    "fighting": "fight",
    "running": "run",
    "shooting": "shoot",
    "defeated": "defeat",
    "darken": "dark",
    "darkness": "dark",
    "brighten": "glow",
    "colouring": "color",
    "foe": "enemy",
    "monster": "enemy",
    "opponent": "enemy",
    "concurrently": "parallel",
    "simultaneously": "parallel",
    "concurrent": "parallel",
    "simultaneous": "parallel",
    "recipe": "craft",
    "rhythm": "beat",
    "soundtrack": "music",
    "tv": "television",
    "muddy": "mud",
    "gauge": "meter",
    "cycling": "cycle",
    "blocked": "block",
    "blocking": "block",
    "recoloring": "recolor",
    "recolour": "recolor",
    "recolouring": "recolor",
    "combining": "combine",
    "crafting": "craft",
    "mixing": "mix",
    "shaking": "shake",
    "tracking": "track",
    "bouncing": "bounce",
    "flashing": "flash",
    "spawning": "spawn",
    "slower": "slow",
    "slowly": "slow",
    "tune": "music",
}


# Short requests often include filler which is meaningful in executable
# examples (e.g. one, two, when). Use these words only as secondary evidence.
_FILLER = (
    "how let me my make add give get put show play set keep build create "
    "one two three first last next every some any another both when while "
    "without after before until then into out so that if this up down "
    "more time screen player"
)
_WEAK = frozenset(_FILLER.split())


def intent(words):
    specific = words - _WEAK
    return specific | {_FORMS.get(word, word) for word in specific}


def positive(query):
    """Do not point at a call the user excluded from a compound request."""
    return re.sub(
        r"\b(?:no|not|without|never|avoid|exclude|remove)\b[^,.;]*?(?=\b(?:and|but|instead)\b|[,.;]|$)", " ", query
    )


def focus(words, guidance, choices=FOCUS):
    """Prefer the most specific supported match, preserving stable order for ties."""
    words = {_FORMS.get(word, word) for word in words}
    # Preserve the literal terms too. A camera shot or arrow key in isolation
    # must never be enough to select the projectile API.
    if words & {"projectile", "arrow", "bullet", "bolt", "missile", "beam", "fireball"}:
        words.add("shot")
    if words & {"prop", "object", "icon", "badge", "actor", "item"}:
        words.add("sprite")
    best, strength = None, 0
    for item in choices:
        for cue in item.cues:
            tokens = cue.split()
            if len(tokens) > strength and words.issuperset(tokens) and item.supported(guidance):
                best, strength = item, len(tokens)
    return best


def action(topic, words, guidance):
    if not words:
        return None
    choices = (item for item in ACTIONS if item.topic == topic)
    if tip := focus(words, guidance, choices):
        return tip
    # A single same-named entry point is unambiguous. Do not advertise
    # generic activation (g.use) or infer APIs missing from an older game.
    method = "g." + topic
    calls = guidance.topic(topic).get("calls", [])
    if len(calls) == 1 and calls[0] == guidance.signatures.get("api:" + method):
        return Focus(topic, method, ())
    return None
