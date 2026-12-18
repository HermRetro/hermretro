"""The notes are the squash-merged pull request titles (`type(scope): what it does`, .github/release.yml): `feat`
lines are new, `fix` lines fixed, and the rest (chores, docs, the development tools) are left out."""

from __future__ import annotations

import json
import re
import threading
import time
import urllib.request

from ..system import paths

REPOSITORY = "https://api.github.com/repos/HermRetro/hermretro"
PAGE_SIZE = 100
MAX_PAGES = 5
CACHE_SECONDS = 600  # GitHub answers 60 unsigned requests an hour; every open page asks every 30 minutes
FETCH_TIMEOUT = 5.0

# `* feat(build): what it does by @someone in https://github.com/.../pull/123`
_NOTE = re.compile(r"^\s*[*-]\s+(feat|fix)(?:\(([^)]*)\))?!?:\s*(.+?)(?:\s+by\s+@\S+\s+in\s+\S+)?\s*$")
_KINDS = {"feat": "new", "fix": "fixed"}
_HIDDEN_SCOPES = {"dev", "ci", "test", "tests", "docs", "release"}
_STABLE = re.compile(r"^v?(\d+)\.(\d+)\.(\d+)$")

_lock = threading.Lock()
_cache: dict = {}


def notes(body: str | None) -> list[dict]:
    found = []
    for line in (body or "").splitlines():
        match = _NOTE.match(line)
        if not match or (match.group(2) or "").strip().lower() in _HIDDEN_SCOPES:
            continue
        text = match.group(3).strip()
        found.append({"kind": _KINDS[match.group(1)], "text": text[:1].upper() + text[1:]})
    return found


def parse(rows: list) -> list[dict]:
    out = []
    for row in rows if isinstance(rows, list) else ():
        if not isinstance(row, dict) or row.get("draft") or row.get("prerelease"):
            continue
        tag = str(row.get("tag_name") or "")
        if not _STABLE.match(tag):
            continue
        out.append(
            {
                "version": tag.removeprefix("v"),
                "date": row.get("published_at"),
                "url": row.get("html_url"),
                "notes": notes(row.get("body")),
            }
        )
    return sorted(
        out, key=lambda release: tuple(int(n) for n in _STABLE.match(release["version"]).groups()), reverse=True
    )


def _pages(kind, opener, now):
    cached = _cache.get(kind)
    if cached and now() - cached[0] < CACHE_SECONDS:
        return cached[1]
    rows = []
    for page in range(1, MAX_PAGES + 1):
        request = urllib.request.Request(
            f"{REPOSITORY}/{kind}?per_page={PAGE_SIZE}&page={page}",
            headers={"Accept": "application/vnd.github+json", "User-Agent": f"hermretro/{paths.PLUGIN_VERSION}"},
        )
        with opener(request, timeout=FETCH_TIMEOUT) as response:
            batch = json.loads(response.read().decode("utf-8"))
        if not isinstance(batch, list):
            raise ValueError("Unexpected release metadata")
        rows.extend(batch)
        if len(batch) < PAGE_SIZE:
            break
    _cache[kind] = (now(), rows)
    return rows


def latest(opener=urllib.request.urlopen, now=time.monotonic, *, include_tags=False) -> dict:
    """Tags identify commits. GitHub release target_commitish may just name a branch."""
    with _lock:
        try:
            published = parse(_pages("releases", opener, now))
            if include_tags:
                commits = {tag["name"]: tag["commit"]["sha"] for tag in _pages("tags", opener, now)}
                for release in published:
                    release["sha"] = commits.get("v" + release["version"])
            return {"ok": True, "releases": published}
        except Exception as error:
            return {"ok": False, "error": f"{type(error).__name__}: {error}"}


def forget() -> None:
    """Drop the kept answers (tests)."""
    with _lock:
        _cache.clear()
