"""Translate package metadata into host-owned contracts. No package can choose a launcher."""

from __future__ import annotations

from dataclasses import dataclass
import hashlib
import json
import re

from .. import engine_api as api


def digest(value: dict) -> str:
    canonical = json.dumps(value, sort_keys=True, separators=(",", ":"), allow_nan=False)
    return hashlib.sha256(canonical.encode()).hexdigest()


def fields(value, *keys: str) -> None:
    if not isinstance(value, dict) or set(value) != set(keys):
        raise ValueError(f"Expected fields: {', '.join(keys)}")


def label(value, limit=80) -> str:
    if not isinstance(value, str) or not value.strip() or not value.isprintable() or len(value) > limit:
        raise ValueError("Invalid or missing text in extension manifest")
    return value


def _identity(spec) -> None:
    if type(spec["api"]) is not int or spec["api"] != api.API:
        raise ValueError("Unsupported extension API")
    identifier = label(spec["id"], 64)
    if not re.fullmatch(r"[a-z][a-z0-9-]*(?:\.[a-z][a-z0-9-]*)+", identifier):
        raise ValueError("Use a namespaced extension ID, for example example.arcade")
    if identifier.startswith(("modretro.", "hermretro.")):
        raise ValueError("Reserved extension ID")
    label(spec["name"])
    label(spec["version"], 96)


def _integer(n, maximum):
    if type(n) is not int or not 1 <= n <= maximum:
        raise ValueError("Invalid player dimensions or frame rate")
    return n


def _format(spec, *, playable=False) -> api.Target:
    names = ("platform", "artifact", "suffix")
    fields(spec, *names, *(("player",) if playable else ()))
    pin = None
    if playable:
        player = spec["player"]
        fields(player, "id", "version", "sha256")
        pin = api.PlayerPin(**{key: label(v, 96) for key, v in player.items()})
    return api.Target(*(label(spec[key]) for key in names), player=pin)


@dataclass(frozen=True)
class Player:
    identity: api.PlayerPin
    name: str
    formats: tuple[api.Target, ...]
    width: int
    height: int
    fps: int
    controls: tuple[tuple[str, tuple[str, ...]], ...] = ()
    audio: bool = False
    save_bytes: int = 0

    def accepts(self, target: api.Target) -> bool:
        return api.Target(target.platform, target.artifact, target.suffix) in self.formats


def _items(values, maximum):
    if not isinstance(values, list) or not 1 <= len(values) <= maximum:
        raise ValueError(f"Expected a list with 1 to {maximum} entries")
    return values


def _controls(value):
    if not isinstance(value, dict) or len(value) > 16:
        raise ValueError("Expected up to sixteen button bindings")
    assigned = set()
    result = []
    for name, aliases in value.items():
        if not isinstance(name, str) or not re.fullmatch(r"[a-z][a-z0-9_]{0,23}", name):
            raise ValueError("Use a short lowercase button name")
        keys = []
        for alias in _items(aliases, 4):
            key = label(alias, 12).lower()
            if key in assigned or not re.fullmatch(r"[a-z0-9]|arrow(up|down|left|right)|enter|space", key):
                raise ValueError("Choose a unique letter, digit, arrow, Enter or Space")
            assigned.add(key)
            keys.append(" " if key == "space" else key)
        result.append((name, tuple(keys)))
    return tuple(result)


def player(spec: dict, sha: str) -> Player:
    if not isinstance(spec, dict):
        raise ValueError("Expected a player manifest")
    options = {"controls", "audio", "saveBytes"}
    fields(
        {k: v for k, v in spec.items() if k not in options},
        "api",
        "id",
        "version",
        "name",
        "formats",
        "width",
        "height",
        "fps",
    )
    _identity(spec)
    if type(spec.get("audio", False)) is not bool:
        raise ValueError("Expected an audio flag")
    formats = tuple(_format(t) for t in _items(spec["formats"], 32))
    if len(set(formats)) != len(formats):
        raise ValueError("Duplicate player format")
    return Player(
        api.PlayerPin(spec["id"], spec["version"], sha),
        spec["name"],
        formats,
        _integer(spec["width"], 1024),
        _integer(spec["height"], 1024),
        _integer(spec["fps"], 120),
        _controls(spec.get("controls", {})),
        spec.get("audio", False),
        _integer(spec["saveBytes"], 65536) if "saveBytes" in spec else 0,
    )


def _operation(spec) -> api.Operation:
    fields(spec, "role", "name", "description", "fields")
    inputs = spec["fields"]
    if not isinstance(inputs, dict) or len(inputs) > 32:
        raise ValueError("Invalid operation fields")
    return api.Operation(
        label(spec["role"]),
        label(spec["name"]),
        label(spec["description"], 384),
        tuple((label(key), label(value)) for key, value in sorted(inputs.items())),
    )


def engine(spec: dict, sha: str) -> api.Manifest:
    fields(spec, "api", "id", "version", "name", "project", "targets", "operations")
    _identity(spec)
    operations = tuple(_operation(op) for op in _items(spec["operations"], 96))
    project = label(spec["project"], 55)
    return api.Manifest(
        id=spec["id"],
        version=spec["version"],
        display_name=spec["name"],
        sdk_worker=True,
        sha256=sha,
        contract=api.contract_digest([op.schema() for op in operations]),
        adapter=api.PORTABLE,
        project=project,
        descriptor=f"{project}.hre.json",
        targets=tuple(_format(t, playable=True) for t in _items(spec["targets"], 32)),
        capabilities=frozenset(op.role for op in operations),
        operations=operations,
    )
