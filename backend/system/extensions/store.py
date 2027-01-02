"""A workspace owns one atomic release index. Every payload read is checked against its inventory."""

from __future__ import annotations

from dataclasses import dataclass
from functools import lru_cache
import hashlib
import json
from pathlib import Path

from .. import engine_api as api, locks, paths, safe_io
from .manifests import Player
from .packages import Component, MAX_INDEX, MAX_PAYLOAD, Package, parse


@dataclass(frozen=True)
class Installed:
    engines: api.Registry
    players: dict[api.PlayerPin, Player]
    components: dict[str, Component]

    def player(self, pin: api.PlayerPin) -> Player:
        if pin not in self.players:
            raise ValueError(f"Install player {pin.id} {pin.version} with the required digest")
        return self.players[pin]


# The installed studio trusts only component inventories reviewed with this plugin.
# A development checkout can exercise new SDK packages before a catalog submission.
REVIEWED_COMPONENTS: frozenset[str] = frozenset()


def development() -> bool:
    root = paths.PLUGIN_ROOT
    if root.parent.name == "plugins" or (root / ".hermes-catalog.json").exists():
        return False
    if (root / ".git").exists():
        return True
    try:
        return paths.development_selection() is not None
    except (OSError, ValueError, KeyError, TypeError):
        return False


def _require_review(components):
    if not development() and any(item.sha not in REVIEWED_COMPONENTS for item in components):
        raise ValueError("This package requires a HermRetro development checkout.")


def _registry(base: api.Registry, items: list[Component]) -> Installed:
    engines = list(base.releases.values())
    players = {}
    if len({c.key for c in items}) != len(items):
        raise ValueError("Duplicate extension release")
    for item in items:
        release = item.release
        if isinstance(release, Player):
            players[release.identity] = release
        else:
            engines.append(release)
    index = Installed(api.Registry(*engines), players, {item.sha: item for item in items})
    for release in engines:
        for target in release.targets:
            if target.player and not index.player(target.player).accepts(target):
                raise ValueError("Player does not support the requested output format")
    return index


def _home():
    return paths.hermretro_home() / "extensions"


def _read(path: Path, base: api.Registry, *, visible_only=False) -> Installed:
    raw, _ = safe_io.read_nofollow(path, max_bytes=MAX_INDEX)
    doc = parse(raw)
    rows = doc.get("components")
    if doc.get("version") != 1 or not isinstance(rows, list):
        raise ValueError("Invalid extension registry")
    items = []
    for row in rows:
        if not isinstance(row, dict):
            raise ValueError("Invalid extension receipt")
        component = Component.read(row.get("metadata"))
        if row.get("sha256") != component.sha:
            raise ValueError("Extension receipt changed")
        items.append(component)
    if visible_only and not development():
        items = [item for item in items if item.sha in REVIEWED_COMPONENTS]
    return _registry(base, items)


@lru_cache(maxsize=8)
def _snapshot(path, base, stamp):
    return _read(path, base, visible_only=True)


def installed() -> Installed:
    path = _home() / "registry.json"
    try:
        st = path.lstat()
        return _snapshot(
            path,
            api.CATALOG,
            (development(), REVIEWED_COMPONENTS, st.st_dev, st.st_ino, st.st_size, st.st_mtime_ns, st.st_ctime_ns),
        )
    except (OSError, ValueError):
        # A missing or unreadable local index must not disable the built-in profiles.
        return Installed(api.CATALOG, {}, {})


def _merge(existing: Installed, package: Package) -> Installed:
    by_key = {c.key: c for c in existing.components.values()}
    for item in package.components:
        previous = by_key.pop(item.key, None)
        if previous and previous.sha != item.sha:
            raise ValueError("This version is immutable. Increase the version before installing changed files.")
    # First matching release is the default for new games. Older pins still resolve exactly.
    index = _registry(api.CATALOG, [*package.components, *by_key.values()])
    for sha in package.external_players():
        # A receipt alone is insufficient if an earlier installation was damaged.
        _read_files(index.components[sha])
    return index


def validate(raw: bytes) -> Package:
    package = Package.decode(raw)
    _require_review(package.components)
    _merge(installed(), package)
    return package


def _read_files(item: Component) -> dict[str, bytes]:
    remaining = MAX_PAYLOAD
    files = {}
    for name, expected in item.metadata["files"].items():
        data, info = safe_io.read_nofollow(_home() / "blobs" / expected, max_bytes=remaining)
        if info.st_nlink != 1 or hashlib.sha256(data).hexdigest() != expected:
            raise ValueError("Extension content changed")
        remaining -= len(data)
        files[name] = data
    return files


def payload(sha: str) -> dict[str, bytes]:
    item = installed().components.get(sha)
    if item is None:
        raise ValueError("The requested package is unavailable")
    return _read_files(item)


def dependencies(package: Package) -> list[Package]:
    """Make the same dependency set available to an isolated test workspace."""
    index = installed()
    packages = []
    for sha in sorted(package.external_players()):
        item = index.components.get(sha)
        if not item:
            raise ValueError("The required player is no longer installed.")
        files = _read_files(item)
        blobs = {digest: files[name] for name, digest in item.metadata["files"].items()}
        packages.append(Package((item,), blobs))
    return packages


def _store_blob(path: Path, data: bytes):
    try:
        current, info = safe_io.read_nofollow(path, max_bytes=MAX_PAYLOAD)
        if info.st_nlink == 1 and current == data:
            return
    except (FileNotFoundError, safe_io.FileTooLarge):
        pass
    safe_io.atomic_write_bytes(path, data, mode=0o400)


def install(raw: bytes) -> Package:
    """Only a local, explicit install publishes packages. No project or worker may call this."""
    package = Package.decode(raw)
    _require_review(package.components)
    folder = _home()
    registry = folder / "registry.json"
    with locks.file_lock(folder / "install.lock", dir_mode=0o700):
        try:
            existing = _read(registry, api.CATALOG)
        except FileNotFoundError:
            existing = Installed(api.CATALOG, {}, {})
        merged = _merge(existing, package)
        doc = _encode(merged)
        blobs = folder / "blobs"
        if blobs.is_symlink():
            raise ValueError("Invalid extension storage")
        for sha, data in package.blobs.items():
            _store_blob(blobs / sha, data)
        safe_io.atomic_write_bytes(registry, doc)
    return package


def _encode(index: Installed) -> bytes:
    entries = [{"sha256": c.sha, "metadata": c.metadata} for c in index.components.values()]
    doc = json.dumps({"version": 1, "components": entries}, sort_keys=True, separators=(",", ":")).encode()
    if len(doc) > MAX_INDEX:
        raise ValueError("Extension registry full")
    return doc


def change(sha: str, *, remove: bool, protected: set[str]) -> None:
    """Called under the games lock. Promotion changes the next game's default only."""
    folder = _home()
    registry = folder / "registry.json"
    with locks.file_lock(folder / "install.lock", dir_mode=0o700):
        current = _read(registry, api.CATALOG)
        if not isinstance(sha, str) or sha not in current.components:
            raise ValueError("Refresh the installed releases.")
        item = current.components[sha]
        _require_review([item])
        items = [c for c in current.components.values() if c.sha != sha]
        if remove:
            if sha in protected:
                raise ValueError("This release is in use by a game or conversation.")
        else:
            _read_files(item)
            if isinstance(item.release, api.Manifest):
                for player in {t.player for t in item.release.targets if t.player}:
                    _read_files(current.components[player.sha256])
            items.insert(0, item)
        # Rebuilding also refuses removal of a player referenced by any installed engine.
        updated = _registry(api.CATALOG, items)
        safe_io.atomic_write_bytes(registry, _encode(updated))
        if remove:
            used = {h for c in items for h in c.metadata["files"].values()}
            for digest in set(item.metadata["files"].values()) - used:
                path = folder / "blobs" / digest
                if path.is_file() and not path.is_symlink():
                    path.unlink(missing_ok=True)
