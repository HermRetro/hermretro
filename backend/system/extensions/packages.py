"""Deterministic local packages. Contents are bounded, named blobs, never extracted archives."""

from __future__ import annotations

import base64
from dataclasses import dataclass
import hashlib
import json
from pathlib import Path
import re

from .. import engine_api as api, safe_io
from . import manifests

MAX_BYTES = 32 << 20
MAX_INDEX = 8 << 20
MAX_PAYLOAD = 20 << 20
ENTRY = {"engine": "worker.mjs", "player": "player.mjs"}


def _object(pairs):
    obj = dict(pairs)
    if len(obj) != len(pairs):
        raise ValueError("Duplicate JSON field")
    return obj


def parse(raw: bytes) -> dict:
    try:
        value = json.loads(raw.decode("utf-8"), object_pairs_hook=_object)
    except RecursionError as e:
        raise ValueError("Excessive nesting in package") from e
    if not isinstance(value, dict):
        raise ValueError("Expected a JSON object")
    return value


def _inventory(kind, inventory):
    if kind not in ENTRY or not isinstance(inventory, dict) or ENTRY[kind] not in inventory or len(inventory) > 512:
        raise ValueError("Missing entry point or invalid inventory")
    if kind == "player" and set(inventory) - {"player.mjs", "player.wasm"}:
        raise ValueError("Player packages accept player.mjs and optional player.wasm")
    names = {name.lower() for name in inventory}
    if len(names) != len(inventory):
        raise ValueError("Conflicting file names")
    for name, sha in inventory.items():
        parts = name.split("/")
        if len(name) > 180 or len(parts) > 8 or not all(re.fullmatch(r"[a-zA-Z0-9][a-zA-Z0-9_.-]*", p) for p in parts):
            raise ValueError("Invalid package file name")
        if parts[0].lower() in {"start-mcp.mjs", "contract.json"} or any(
            "/".join(parts[:i]).lower() in names for i in range(1, len(parts))
        ):
            raise ValueError("Reserved or conflicting package file name")
        if not isinstance(sha, str) or not re.fullmatch(r"[a-f0-9]{64}", sha):
            raise ValueError("Invalid file digest")


@dataclass(frozen=True)
class Component:
    metadata: dict
    release: api.Manifest | manifests.Player

    @classmethod
    def read(cls, metadata: dict):
        manifests.fields(metadata, "kind", "manifest", "files")
        kind = manifests.label(metadata["kind"])
        _inventory(kind, metadata["files"])
        parser = manifests.engine if kind == "engine" else manifests.player
        return cls(metadata, parser(metadata["manifest"], manifests.digest(metadata)))

    @property
    def key(self):
        spec = self.metadata["manifest"]
        return self.metadata["kind"], spec["id"], spec["version"]

    @property
    def sha(self):
        return manifests.digest(self.metadata)


@dataclass(frozen=True)
class Package:
    components: tuple[Component, ...]
    blobs: dict[str, bytes]

    def external_players(self) -> set[str]:
        """Only dependencies that have to come from the destination studio."""
        included = {item.sha for item in self.components}
        return {
            target.player.sha256
            for item in self.components
            if isinstance(item.release, api.Manifest)
            for target in item.release.targets
            if target.player and target.player.sha256 not in included
        }

    def encode(self) -> bytes:
        document = {
            "format": 1,
            "components": [item.metadata for item in self.components],
            "blobs": {key: base64.b64encode(data).decode("ascii") for key, data in self.blobs.items()},
        }
        return json.dumps(document, sort_keys=True, separators=(",", ":")).encode()

    @classmethod
    def decode(cls, raw: bytes):
        if len(raw) > MAX_BYTES:
            raise ValueError("Package too large")
        doc = parse(raw)
        manifests.fields(doc, "format", "components", "blobs")
        items = doc["components"]
        if (
            type(doc["format"]) is not int
            or doc["format"] != 1
            or not isinstance(items, list)
            or not 1 <= len(items) <= 2
        ):
            raise ValueError("Invalid package format")
        components = tuple(Component.read(m) for m in items)
        if len({item.key[0] for item in components}) != len(items):
            raise ValueError("Duplicate component")
        expected = {sha for item in components for sha in item.metadata["files"].values()}
        if not isinstance(doc["blobs"], dict) or set(doc["blobs"]) != expected:
            raise ValueError("Package inventory mismatch")
        blobs = {}
        for sha, encoded in doc["blobs"].items():
            if not isinstance(encoded, str):
                raise ValueError("Invalid package bytes")
            data = base64.b64decode(encoded, validate=True)
            if hashlib.sha256(data).hexdigest() != sha:
                raise ValueError("Package content changed")
            blobs[sha] = data
        if sum(len(blobs[h]) for c in components for h in c.metadata["files"].values()) > MAX_PAYLOAD:
            raise ValueError("Package exceeds the runtime size limit")
        return cls(components, blobs)


def from_folder(root: Path) -> Package:
    """Package only the declared component folders. Resolve a bundled player before hashing its engine."""
    components, blobs = [], {}
    player = None
    remaining = MAX_PAYLOAD
    for kind in ("player", "engine"):
        source = root / f"{kind}.json"
        if not source.exists():
            continue
        raw, info = safe_io.read_nofollow(source, max_bytes=128 << 10)
        if info.st_nlink != 1:
            raise ValueError("Linked component manifest")
        spec = parse(raw)
        folder = root / kind
        if folder.is_symlink() or not folder.is_dir():
            raise ValueError(f"Missing {kind} folder")
        files = {}
        for path in sorted(folder.rglob("*")):
            if path.is_symlink():
                raise ValueError("Linked package file")
            if path.is_dir():
                continue
            data, info = safe_io.read_nofollow(path, max_bytes=remaining)
            if info.st_nlink != 1:
                raise ValueError("Linked package file")
            remaining -= len(data)
            sha = hashlib.sha256(data).hexdigest()
            files[path.relative_to(folder).as_posix()] = sha
            blobs[sha] = data
        if kind == "engine" and player and isinstance(spec.get("targets"), list):
            for t in spec["targets"]:
                if isinstance(t, dict) and t.get("player") == "bundled":
                    t["player"] = player.identity.pin()
        item = Component.read({"kind": kind, "manifest": spec, "files": files})
        if kind == "player":
            player = item.release
        components.append(item)
    return Package.decode(Package(tuple(components), blobs).encode())
