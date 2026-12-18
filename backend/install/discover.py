"""Discover supplies data only. A listing identifies a repository by number across renames.
Neither a caller nor the catalogue supplies a download URL or a local destination.
"""

from __future__ import annotations

import base64
import hashlib
import http.client
import json
import re
import struct
from time import monotonic
import urllib.error
import urllib.request
from contextlib import contextmanager
from contextvars import ContextVar
from pathlib import Path

from ..game import PNG_MAGIC, cartridge, game_card, layout
from . import install_git
from .install_source import DISCOVER_ID, Source, SourceError

__all__ = ["lookup", "valid_license", "MAX_LICENSE"]

MAX_LICENSE = 65536

ORIGIN = "https://discover.hermretro.com"
MAX_CATALOGUE = 8 * 1024 * 1024
SHA256 = re.compile("[0-9a-f]{64}")
GENRES = ("Action", "Adventure", "Arcade", "Platformer", "Puzzle", "Racing", "RPG", "Sports", "Strategy", "Other")
FIELDS = {
    "id",
    "repository",
    "commit",
    "version",
    "title",
    "description",
    "genre",
    "rom",
    "cover",
    "screenshots",
    "changelog",
}


# Jobs and update workers inherit the admitting RPC's context. A direct call has no opt-in.
_install_access = ContextVar("discover_install_access", default=False)


@contextmanager
def install_access(enabled: bool):
    token = _install_access.set(enabled)
    try:
        yield
    finally:
        _install_access.reset(token)


def enabled() -> bool:
    return _install_access.get()


def follows(source) -> bool:
    if isinstance(source, Source):
        return source.discover_id is not None
    if isinstance(source, dict):
        return any(
            isinstance(source.get(key), str) and source[key].startswith("discover:") for key in ("url", "canonical")
        )
    return False


def require_enabled() -> None:
    if not enabled():
        raise SourceError("FLAG_OFF", "Discover is not turned on.")


def _read(path: str, limit: int, deadline: float | None = None, *, verify_notice=False) -> bytes:
    opener = urllib.request.build_opener(install_git._NoRedirects)
    request = urllib.request.Request(ORIGIN + path, headers={"User-Agent": "HermRetro", "Cache-Control": "no-cache"})
    try:
        timeout = 20 if deadline is None else min(20, deadline - monotonic())
        if timeout <= 0:
            raise TimeoutError()
        with opener.open(request, timeout=timeout) as response:
            checksum = response.headers.get("X-License-SHA256") if verify_notice else None
            data = bytearray()
            while len(data) <= limit:
                if deadline is not None and monotonic() >= deadline:
                    raise TimeoutError()
                chunk = response.read1(min(65536, limit + 1 - len(data)))
                if not chunk:
                    break
                data.extend(chunk)
    except urllib.error.HTTPError as error:
        error.close()
        raise SourceError(
            "DISCOVER_UNAVAILABLE", "Discover could not load this item. Refresh and try again."
        ) from error
    except (OSError, ValueError, http.client.HTTPException) as error:
        raise SourceError("DISCOVER_UNAVAILABLE", "Could not reach Discover. Try again.") from error
    if len(data) > limit:
        raise SourceError("TOO_BIG", "This Discover download is too large.")
    if verify_notice and checksum != hashlib.sha256(data).hexdigest():
        raise SourceError("HASH_MISMATCH", "Discover could not verify the complete LICENSE.")
    return bytes(data)


def _asset(value, paths) -> bool:
    return (
        isinstance(value, dict)
        and value.keys() == {"sha256", "path"}
        and value["path"] in paths
        and isinstance(value["sha256"], str)
        and SHA256.fullmatch(value["sha256"]) is not None
    )


def _valid(entry) -> bool:
    if not isinstance(entry, dict) or entry.keys() != FIELDS:
        return False
    for key in FIELDS - {"rom", "cover", "screenshots"}:
        value = entry[key]
        if not isinstance(value, str) or (key != "changelog" and not value.strip()):
            return False
        if re.search(r"[\x00-\x08\x0b\x0c\x0e-\x1f\ud800-\udfff]", value):
            return False
    shots = entry["screenshots"]
    return bool(
        DISCOVER_ID.fullmatch(entry["id"])
        and re.fullmatch(r"[a-zA-Z0-9-]{1,39}/[a-zA-Z0-9_.-]{1,100}", entry["repository"])
        and install_git.is_commit(entry["commit"])
        and layout.VERSION_PATTERN.fullmatch(entry["version"])
        and entry["version"].isascii()
        and len(entry["title"]) <= 64
        and len(entry["description"]) <= 500
        and len(entry["changelog"]) <= 1000
        and entry["genre"] in GENRES
        and _asset(entry["rom"], layout.GAME_ROMS)
        and _asset(entry["cover"], (game_card.COVER_FILE,))
        and isinstance(shots, list)
        and 1 <= len(shots) <= 3
        and all(_asset(shot, (f"discover/{i:02}.png",)) for i, shot in enumerate(shots, 1))
    )


def catalogue() -> list[dict]:
    return _catalogue()["games"]


def browse(since: str | None) -> dict:
    require_enabled()
    if since is not None and (not isinstance(since, str) or not SHA256.fullmatch(since)):
        raise SourceError("BAD_PARAMS", "Invalid Discover revision.")
    return {"ok": True, **_catalogue(since)}


def _catalogue(since: str | None = None) -> dict:
    path = "/catalogue.json?offset=0" + ("&since=" + since if since else "")
    deadline = monotonic() + 90
    result = _page(path, since, deadline)
    # Legacy Workers ignore offset and return the entire list. Never combine revisions
    # or treat a truncated response as a set of delistings during an update scan.
    if "total" not in result:
        return result
    games = result["games"]
    total = result.pop("total")
    revision = result.get("revision")
    if revision and type(total) is int and len(games) <= total <= 20000:
        while len(games) < total:
            if len(games) % 2000 or not games:
                break
            page = _page(f"/catalogue.json?offset={len(games)}&revision={revision}", deadline=deadline)
            if page.get("revision") != revision or page.get("total") != total or not page["games"]:
                break
            games.extend(page["games"])
        if len(games) == total and len({g["id"] for g in games}) == total:
            return result
    raise SourceError("DISCOVER_INVALID", "Incomplete Discover catalogue.")


def _page(path: str, since: str | None = None, deadline: float | None = None) -> dict:
    try:
        data = json.loads(_read(path, MAX_CATALOGUE, deadline))
    except (ValueError, RecursionError):
        data = None
    if isinstance(data, dict) and type(data.get("format")) is int and data["format"] == 1:
        revision = data.get("revision")
        if revision is not None and (not isinstance(revision, str) or not SHA256.fullmatch(revision)):
            raise SourceError("DISCOVER_INVALID", "Invalid Discover revision.")
        if "unchanged" in data:
            if (
                since
                and revision == since
                and data["unchanged"] is True
                and "games" not in data
                and "total" not in data
            ):
                return {"unchanged": True, "revision": revision}
            raise SourceError("DISCOVER_INVALID", "Invalid Discover refresh.")
        games = data.get("games")
        if isinstance(games, list) and all(map(_valid, games)) and len({g["id"] for g in games}) == len(games):
            result = {"games": games, "revision": revision} if revision else {"games": games}
            if "total" in data:
                result["total"] = data["total"]
            return result
    raise SourceError("DISCOVER_INVALID", "Discover returned an invalid catalogue.")


def lookup(identifier: str) -> dict | None:
    if not isinstance(identifier, str) or not DISCOVER_ID.fullmatch(identifier):
        raise SourceError("BAD_PARAMS", "Choose a Discover game.")
    page = _page("/catalogue.json?game=" + identifier)
    if "total" in page:
        raise SourceError("DISCOVER_INVALID", "Unexpected Discover page.")
    return next((game for game in page["games"] if game["id"] == identifier), None)


def current(identifier: str) -> dict:
    require_enabled()
    entry = lookup(identifier)
    if entry:
        return entry
    raise SourceError("NOT_LISTED", "This game is no longer on Discover.")


def _download(identifier: str, digest: str, limit: int) -> bytes:
    require_enabled()
    if not (
        isinstance(identifier, str)
        and DISCOVER_ID.fullmatch(identifier)
        and isinstance(digest, str)
        and SHA256.fullmatch(digest)
    ):
        raise SourceError("BAD_PARAMS", "Choose a Discover file.")
    data = _read(f"/assets/{identifier}/{digest}", limit)
    if hashlib.sha256(data).hexdigest() != digest:
        raise SourceError("HASH_MISMATCH", "The download does not match its Discover listing.")
    return data


def image(identifier: str, digest: str) -> dict:
    # The asset endpoint serves only files on the current listing. Never proxy a ROM to the page.
    data = _download(identifier, digest, game_card.MAX_COVER_BYTES)
    header = PNG_MAGIC + struct.pack(">I4sII", 13, b"IHDR", game_card.COVER_WIDTH, game_card.COVER_HEIGHT)
    if not data.startswith(header):
        raise SourceError("BAD_IMAGE", "Discover returned an invalid image.")
    return {"ok": True, "base64": base64.b64encode(data).decode("ascii")}


def card(entry: dict) -> dict:
    return {
        "id": hashlib.sha256(("discover:" + entry["id"]).encode()).hexdigest()[:32],
        "title": entry["title"],
        "gameVersion": entry["version"],
        "author": entry["repository"].split("/")[0],
        "description": entry["description"],
        "genres": [entry["genre"]],
        "rom": entry["rom"]["path"],
        "romSha256": entry["rom"]["sha256"],
        "romAvailable": True,
        "sourceAvailable": False,
        "discoverRepository": entry["repository"],
        "cover": game_card.COVER_FILE,
        "coverSha256": entry["cover"]["sha256"],
    }


def valid_license(data: bytes) -> bool:
    try:
        return len(data) <= MAX_LICENSE and b"\0" not in data and bool(data.decode("utf-8-sig").strip())
    except UnicodeDecodeError:
        return False


def download(entry: dict, folder: Path) -> dict:
    game = card(entry)
    rom = _download(entry["id"], game["romSha256"], cartridge.MAX_ROM_BYTES)
    cover = _download(entry["id"], game["coverSha256"], game_card.MAX_COVER_BYTES)
    notice = _read(f"/licenses/{entry['id']}/{entry['commit']}", MAX_LICENSE, verify_notice=True)
    if not valid_license(notice):
        raise SourceError("DISCOVER_INVALID", "Discover returned an invalid LICENSE.")
    (folder / "build").mkdir(parents=True)
    (folder / "LICENSE").write_bytes(notice)
    (folder / game["rom"]).write_bytes(rom)
    (folder / game_card.COVER_FILE).write_bytes(cover)
    (folder / game_card.CARD_FILE).write_text(game_card.card_text(game), encoding="utf-8")
    return game


def same_release(record: dict, version: str | None, seen: dict) -> bool:
    """An edit to the listing alone must not replace a ROM or consume the rollback slot."""
    return bool(
        seen.get("romSha256")
        and seen.get("version") == version
        and seen["romSha256"] == (record.get("rom") or {}).get("sha256")
    )


def source(identifier: str) -> Source:
    return Source("discover:" + identifier, "approved")
