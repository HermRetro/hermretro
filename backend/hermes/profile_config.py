"""Local studio YAML. Only authored values participate in ownership checks."""

from __future__ import annotations

import copy
import io
import os
from pathlib import Path

from ..system import locks, safe_io


class ConfigWriterUnavailable(ImportError):
    """No local edit was attempted. Setup can still use the Hermes CLI."""


def local() -> bool:
    return os.environ.get("HERMES_CONFIG_BACKEND", "").strip().lower() in ("", "file")


def _yaml(*, editable=False):
    try:
        from ruamel.yaml import YAML
    except ImportError as error:
        raise ConfigWriterUnavailable("Hermes YAML support is unavailable.") from error
    parser = YAML(typ="rt" if editable else "safe", pure=True)
    parser.version = (1, 1)
    parser.preserve_quotes = True
    return parser


def _contents(path):
    if path.is_symlink():
        raise ValueError("Expected a private studio configuration.")
    try:
        return safe_io.read_nofollow(path, max_bytes=16 * 1024 * 1024)[0]
    except FileNotFoundError:
        return b""


def _load(raw, parser):
    try:
        value = parser.load(raw.decode("utf-8"))
    except Exception:
        raise ValueError("Could not parse the studio configuration.") from None
    if value is None and all(not line.split(b"#", 1)[0].strip() for line in raw.splitlines()):
        return {}
    if not isinstance(value, dict):
        raise TypeError("Expected a studio configuration mapping.")
    return value


def read(home: Path) -> dict:
    raw = _contents(home / "config.yaml")
    return _load(raw, _yaml()) if raw else {}


def assign(document, changes):
    for key, value in changes.items():
        *parts, leaf = key.split(".")
        section = document
        for part in parts:
            if part not in section and value is None:
                break
            child = section.setdefault(part, {})
            if not isinstance(child, dict):
                raise ValueError("Expected a settings section.")
            section = child
        else:
            if value is None:
                section.pop(leaf, None)
            else:
                section[leaf] = value


class _Conflict(Exception):
    pass


def patch(home: Path, changes: dict, expected: dict | None = None) -> bool:
    """Share the POSIX config lock with the CLI and recheck both ownership and file contents."""
    if not local() or os.environ.get("HERMES_IGNORE_USER_CONFIG") == "1":
        raise ConfigWriterUnavailable("Local configuration is disabled.")
    if home.is_symlink():
        raise ValueError("Expected a private studio directory.")
    path = home / "config.yaml"
    parser = _yaml(editable=True)
    with locks.file_lock(home / "config.yaml.lock", create_parent=False, timeout=10):
        original = _contents(path)
        values = _load(original, _yaml())
        if expected is not None and values != expected:
            return False
        document = _load(original, parser)
        assign(document, changes)
        stream = io.StringIO()
        parser.version = None
        parser.dump(document, stream)
        result = stream.getvalue().encode()
        # A comments-only file has no mapping to carry comments through loading.
        if original.strip() and all(not line.split(b"#", 1)[0].strip() for line in original.splitlines()):
            result = original.rstrip() + b"\n" + result
        # An alias into a section we edit must never change a second, unrelated setting.
        for key in changes:
            node = values
            for part in key.split(".")[:-1]:
                node[part] = copy.deepcopy(node.get(part, {}))
                node = node[part]
        assign(values, changes)
        if _load(result, _yaml()) != values:
            raise ValueError("The studio settings could not be preserved.")

        def unchanged():
            if _contents(path) != original:
                raise _Conflict

        try:
            safe_io.atomic_write_bytes(path, result, create_parent=False, mode=0o600, before_replace=unchanged)
        except _Conflict:
            if expected is not None:
                return False
            raise ValueError("The studio settings changed during setup.") from None
    return True
