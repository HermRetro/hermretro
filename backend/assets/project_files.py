from __future__ import annotations

from collections.abc import Iterable, Iterator
from pathlib import Path

from .versions import ASSET_SUFFIXES, _same_folder

ASSET_FOLDERS = (("sprites", "sprite"), ("backgrounds", "background"), ("ui", "ui"), ("fonts", "ui"))


def image_cursor(value: object) -> tuple[str, ...] | None:
    if not isinstance(value, str) or "\0" in value:
        return None
    parts = tuple(value.split("/"))
    if len(parts) < 3 or parts[0] != "assets" or parts[1] not in dict(ASSET_FOLDERS):
        return None
    if any(part in {"", ".", ".."} for part in parts) or Path(parts[-1]).suffix.lower() not in ASSET_SUFFIXES:
        return None
    return parts[1:]


def _walk_sorted(base: Path, after: tuple[str, ...]) -> Iterator[Path]:
    """Do not walk links below base."""
    try:
        pending = [iter(sorted(base.iterdir()))]
    except OSError:
        return
    while pending:
        entry = next(pending[-1], None)
        if entry is None:
            pending.pop()
            continue
        if after:
            # Compare the names from the directory walk. Never open a path supplied by a caller.
            parts = entry.relative_to(base).parts
            if parts <= after and parts != after[: len(parts)]:
                continue
            if parts > after:
                after = ()
        if not after:
            yield entry
        if not entry.is_symlink() and entry.is_dir():
            try:
                pending.append(iter(sorted(entry.iterdir())))
            except OSError:
                continue


def project_images(
    root: Path, kinds: Iterable[str] | None = None, *, after: tuple[str, ...] = ()
) -> Iterator[tuple[Path, Path, str]]:
    wanted = None if kinds is None else set(kinds)
    # Images resolve to canonical paths, so the containment check needs the canonical root too: a relative root
    # or one through a link would otherwise reject every image. Traversal keeps the root as given.
    try:
        real_root = root.resolve(strict=True)
    except (OSError, RuntimeError):
        return
    for folder, kind in ASSET_FOLDERS:
        if after and folder != after[0]:
            continue
        within = after[1:]
        after = ()
        if wanted is not None and kind not in wanted:
            continue
        base = root / "assets" / folder
        if not base.is_dir():
            continue
        for image in _walk_sorted(base, within):
            if image.suffix.lower() not in ASSET_SUFFIXES or not image.is_file():
                continue
            try:
                real = image.resolve(strict=True)
            except (OSError, RuntimeError):
                continue
            if not real.is_relative_to(real_root) and not any(
                _same_folder(real_root, parent) for parent in real.parents
            ):
                continue
            yield image, real, kind
