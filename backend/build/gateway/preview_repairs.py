"""Collect candidate errors and let the same chat replace just the bad examples."""

from __future__ import annotations

import json
import re
import secrets
import threading
import time
from collections import OrderedDict
from contextlib import contextmanager
from dataclasses import dataclass

from ..plan_fields import StageError

_DRAFTS = OrderedDict()
_LOCK = threading.Lock()
_TTL = 15 * 60

FIELD = {
    "type": "array",
    "minItems": 2,
    "maxItems": 13,
    "items": {"type": "string", "maxLength": 4100},
    "description": "Only after a preview error. Send alone.",
}


@dataclass(frozen=True)
class _Draft:
    token: str
    expires: float
    revision: tuple
    raw: str


class Problems:
    """Report each independent failure once, with every affected question.option."""

    def __init__(self):
        self.errors = {}

    @contextmanager
    def at(self, question, option=0):
        try:
            yield
        except StageError as error:
            if error.code != "INVALID":
                raise
            self.errors.setdefault(str(error), []).append(f"{question}.{option}")

    def check(self):
        if self.errors:
            raise InvalidPreviews(self.errors)


def _identity(registry, bound):
    session = bound.get("session") or bound
    return registry.path, session.get("profile"), session["storedId"], session.get("createdAt")


def _revision(bound):
    build = bound.get("lastBuild") or {}
    return (
        bound["stages"].get("review", 0),
        bound.get("projectRoot"),
        bound.get("kind"),
        bound.get("engine"),
        build.get("sha256"),
        build.get("sources"),
    )


class InvalidPreviews(StageError):
    next_step = None

    def __init__(self, errors):
        self.first = next(iter(errors.values()))[0]
        super().__init__("INVALID", " ".join(f"{','.join(places)}: {msg}" for msg, places in errors.items()))

    def remember(self, registry, bound, args):
        raw = json.dumps(args, ensure_ascii=False, separators=(",", ":"))
        if len(raw) > 65536:
            return
        key = _identity(registry, bound)
        token = secrets.token_hex(6)
        with _LOCK:
            now = time.monotonic()
            while _DRAFTS and next(iter(_DRAFTS.values())).expires <= now:
                _DRAFTS.popitem(last=False)
            _DRAFTS[key] = _Draft(token, now + _TTL, _revision(bound), raw)
            _DRAFTS.move_to_end(key)
            while len(_DRAFTS) > 32:
                _DRAFTS.popitem(last=False)
        self.next_step = (
            'chromatic_plan_ask {"repair":["' + token + '","' + self.first + '=replacement"]}. '
            "One entry per fix. question.option from 1, candidate only (.0 for base), or question.option:old=new for a unique fragment."
        )


def _patched(original, fragment, new):
    if not fragment:
        return new
    if original.count(fragment) != 1:
        raise ValueError
    return original.replace(fragment, new, 1)


def _replace(args, patches):
    seen = set()
    for patch in patches:
        target, sep, value = patch.partition("=")
        place, _, fragment = target.partition(":")
        if not sep or place in seen or not re.fullmatch(r"[1-3]\.[0-3]", place):
            raise ValueError
        seen.add(place)
        row, column = int(place[0]) - 1, int(place[2])
        group = args["choices"][row]
        if not column:
            if args.get("bases") is None:
                args["bases"] = [""] * len(args["choices"])
            bases = args["bases"]
            bases[row] = _patched(bases[row], fragment, value)
        else:
            item = group[column - 1]
            if isinstance(item, str):
                name, note, *old = item.split("|", 2)
                group[column - 1] = "|".join([name, note, _patched(old[0] if old else "", fragment, value)])
            else:
                item["example"] = _patched(item.get("example", ""), fragment, value)


def restore(registry, find, args):
    edits = args["repair"]
    if (
        len(args) != 1
        or not isinstance(edits, list)
        or not 2 <= len(edits) <= 13
        or not all(isinstance(s, str) and len(s) <= 4100 for s in edits)
    ):
        raise StageError("INVALID", "Send only repair with the draft ID and question.option=replacement entries.")
    bound = find(registry.load())
    key = _identity(registry, bound) if bound else None
    with _LOCK:
        draft = _DRAFTS.get(key)
    if not draft or draft.token != edits[0] or time.monotonic() >= draft.expires or draft.revision != _revision(bound):
        raise StageError("STALE", "Preview draft expired or changed. Send the current questions in full.")
    restored = json.loads(draft.raw)
    try:
        _replace(restored, edits[1:])
    except (ValueError, IndexError) as error:
        raise StageError(
            "INVALID", "Use each question.option once from 1 (.0 for a base). Match fragments exactly once."
        ) from error

    def same_decision(data):
        current = find(data)
        with _LOCK:
            if _DRAFTS.get(key) is not draft or time.monotonic() >= draft.expires:
                raise StageError("STALE", "The preview draft expired or was replaced.")
        if not current or _identity(registry, current) != key or _revision(current) != draft.revision:
            raise StageError("STALE", "The decision changed while repairing previews.")
        return current

    return restored, same_decision
