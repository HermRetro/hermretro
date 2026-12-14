"""Building a game someone else made trusts its source on this computer: GB Studio copies the project's own engine
(``assets/engine/``) and plugins into the build and hands project settings to the compiler's shell, and a game written
in C hands its source to a compiler that is not confined to it. So nothing builds an installed game of either kind
until the user allows it. The user's own edits since do not undo that consent: what they add is theirs.
"""

from __future__ import annotations

import time
from pathlib import Path

from ..catalog import freshness, game_card, layout, project, release

__all__ = ["allow", "allowed", "record_test_build", "review", "test_build"]


@game_card.locked
def allow(root: Path) -> dict:
    record = _source_record(root)
    record["buildConsent"] = {"commit": record.get("commit"), "digest": record.get("sourceDigest"), "at": time.time()}
    layout.write_state(root, layout.INSTALL_FILE if release.installed(root) else layout.IMPORTED_FILE, record)
    return record["buildConsent"]


def allowed(root: Path) -> bool:
    """Whether a game made here, or one installed with its source (or a remix of one, ``imported``) whose consent is
    for the commit installed, may be built. A game installed without its source never is: it has nothing to build."""
    record = release.installed(root) or release.imported(root)
    if record is None:
        return True
    if record["mode"] != "game+source":
        return False
    consent = record.get("buildConsent")
    return (
        isinstance(consent, dict)
        and consent.get("commit") == record.get("commit")
        and consent.get("digest") == record.get("sourceDigest")
        and isinstance(consent.get("commit"), str)
    )


@game_card.locked
def record_test_build(root: Path, sha256: str | None, commit: str) -> dict:
    """Refused when the game is at another commit now. ``matches`` is None when nothing was built."""
    record = _source_record(root)
    if record.get("commit") != commit:
        raise ValueError("The game was updated while it was built.")
    installed_with = (record.get("rom") or {}).get("sha256")
    matches = (sha256 == installed_with) if sha256 and isinstance(installed_with, str) else None
    record["testBuild"] = {"sha256": sha256, "commit": commit, "matches": matches, "t": time.time()}
    layout.write_state(root, layout.INSTALL_FILE if release.installed(root) else layout.IMPORTED_FILE, record)
    return record["testBuild"]


def test_build(root: Path) -> dict | None:
    record = release.installed(root) or release.imported(root)
    built = (record or {}).get("testBuild")
    return built if isinstance(built, dict) and built.get("commit") == record.get("commit") else None


def _source_record(root: Path) -> dict:
    record = release.installed(root) or release.imported(root)
    if record is None or record["mode"] != "game+source":
        raise ValueError("Only a game installed with its source is built here this way.")
    return record


def review(root: Path) -> dict:
    record = _source_record(root)
    digest = freshness.source_digest(root)
    identity = layout.game_identity(root)
    if not digest or not identity:
        raise ValueError("Cannot verify the project files for this build.")
    source = record["source"]
    card = game_card.load(root)
    return {
        "title": card.get("title") or project.project_title(root),
        "identity": identity,
        "commit": record["commit"],
        "digest": digest,
        "kind": project.game_kind(root),
        "version": card.get("gameVersion"),
        "origin": source.get("ref") if source.get("url", "").startswith("import:") else source.get("canonical"),
    }
