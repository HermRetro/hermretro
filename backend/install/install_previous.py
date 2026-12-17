from __future__ import annotations

from pathlib import Path

from ..game import descriptors, freshness, game_card, layout, play, release
from .install_locks import STATE

__all__ = ["restorable", "shown", "slot_folder", "slot_record"]

PREVIOUS = "previous"


def slot_folder(games: Path, identity: str) -> Path:
    return Path(games) / STATE / PREVIOUS / identity


def slot_record(root: Path, last_build: dict | None) -> dict:
    """What the installed game ``root`` holds of the library, for its ``slot.json`` once it is the previous version:
    ``{identity, canonical, mode, version, commit, lastBuild}`` (``last_build``: its library entry's ``lastBuild``)."""
    record = release.installed(Path(root))
    version = game_card.load(Path(root)).get("gameVersion")
    return {
        "identity": layout.game_identity(Path(root)),
        "canonical": record["source"].get("canonical"),
        "mode": record["mode"],
        "version": version if isinstance(version, str) and layout.VERSION_PATTERN.match(version) else None,
        "commit": record.get("commit"),
        "lastBuild": last_build if isinstance(last_build, dict) else None,
    }


def _unbuilt(root: Path, record: dict | None) -> bool:
    return bool(
        record and record["mode"] == "game+source" and record.get("rom") is None and descriptors.game_project_file(root)
    )


def restorable(root: Path) -> bool:
    return play.verified(root) is not None or _unbuilt(root, release.installed(root))


def previous(root: Path) -> dict | None:
    """The previous version Go back may restore for the installed game ``root``: ``{folder, version, commit,
    lastBuild}``, only for this identity and source with matching modes or a recorded mode change.
    An intentionally unbuilt project is restorable, as is a game with a verified ROM."""
    root = Path(root)
    record, identity = release.installed(root), layout.game_identity(root)
    if record is None or identity is None:
        return None
    folder = slot_folder(root.parent, identity)
    kept, kept_install = layout.state(folder, layout.SLOT_FILE), release.installed(folder)
    playable = play.verified_meta(folder) is not None if kept_install else False
    if (
        kept_install is None
        or kept.get("identity") != identity
        or kept.get("canonical") != record["source"].get("canonical")
        or kept.get("canonical") != kept_install["source"].get("canonical")
        or kept.get("mode") != kept_install["mode"]
        or kept.get("successorMode", kept.get("mode")) != record["mode"]
        or not (playable or _unbuilt(folder, kept_install))
    ):
        return None
    return {
        "folder": str(folder),
        "mode": kept_install["mode"],
        "playable": playable,
        "version": kept.get("version"),
        "commit": kept_install.get("commit"),
        "lastBuild": kept.get("lastBuild"),
        **(
            {"batterySave": kept["batterySave"]}
            if "batterySave" in kept and str(kept.get("canonical")).startswith("discover:")
            else {}
        ),
    }


def shown(root: Path) -> dict | None:
    """The shelf's ``install.previous``: ``{version, commit, mode, playable}`` of the version Go back restores, or None."""
    found = previous(root)
    return {key: found[key] for key in ("version", "commit", "mode", "playable")} if found else None


def restored_build(root: Path, last_build) -> dict | None:
    """The build record a restored version gets back: its slot's ``lastBuild``, only while that build's ROM is the
    restored ROM (``sha256``) and its sources are the restored sources (``sources``, ``freshness.source_digest`` after
    the user's files came back). None otherwise: it then has no build record until it is built again."""
    if not isinstance(last_build, dict):
        return None
    found = play.verified(Path(root))
    if found is None or last_build.get("sha256") != found["sha256"]:
        return None
    return last_build if last_build.get("sources") == freshness.source_digest(Path(root)) else None
