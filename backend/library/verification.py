"""Last HermRetro Engine check summary for a returning author. Never used to authorize delivery."""

from __future__ import annotations

import hashlib
import re
from pathlib import Path

from ..game import cartridge, freshness, project
from ..system.safe_io import read_nofollow

MAX_CHECKS = 32
DIGEST = re.compile(r"[a-f0-9]{64}")
NAME = re.compile(r"[a-zA-Z][a-zA-Z0-9_-]{0,31}")
SYSTEM = re.compile(r"[a-z][a-z0-9_.]{0,39}")
STATUS = ("passed", "failed", "error", "inconclusive", "untested")


def _valid(pattern, value) -> bool:
    return isinstance(value, str) and bool(pattern.fullmatch(value))


def summary(result: dict, sha: str) -> dict | None:
    status = result.get("verification")
    report = result.get("routeChecks")
    if not isinstance(report, dict) or not _valid(DIGEST, sha) or report.get("romSha256") != sha:
        return None
    if status not in STATUS:
        return None
    rows = report.get("results", [])
    if not isinstance(rows, list) or len(rows) > MAX_CHECKS:
        return None
    record = {"status": status}
    for row in rows:
        if not isinstance(row, dict) or not _valid(NAME, row.get("name")):
            return None
        state = row.get("status")
        if state not in (*STATUS, "played") or (state != "passed" and status == "passed"):
            return None
        record.setdefault(state, []).append(row["name"])
    quick = report.get("quickCheck")
    if isinstance(quick, dict) and quick.get("status") in STATUS:
        record["quickCheck"] = quick["status"]
    if status == "passed" and (
        (not rows and quick is None)
        or (quick is not None and record.get("quickCheck") != "passed")
        or report.get("status") == "error"
    ):
        return None
    if "routesSha256" in report:
        if not _valid(DIGEST, report["routesSha256"]):
            return None
        record["routesSha256"] = report["routesSha256"]
    regression = report.get("regression")
    if isinstance(regression, dict):
        systems = regression.get("systems")
        if (
            isinstance(systems, list)
            and systems
            and len(systems) <= 16
            and all(_valid(SYSTEM, name) for name in systems)
        ):
            record["changedSystems"] = systems
    return record


def _routes(root: Path) -> str | None:
    try:
        data, info = read_nofollow(root / "play-routes.json", max_bytes=32768)
    except FileNotFoundError:
        return None
    if info.st_nlink != 1:
        raise OSError("Linked route file")
    return hashlib.sha256(data).hexdigest()


def current(root: Path, build) -> dict | None:
    """A source edit, different project routes or replaced cartridge retires the summary."""
    if not isinstance(build, dict) or not build.get("ok") or not isinstance(build.get("verification"), dict):
        return None
    record = build["verification"]
    sha = build.get("sha256")
    if not _valid(DIGEST, sha) or not _valid(DIGEST, build.get("sources")):
        return None
    try:
        if record.get("routesSha256") != _routes(root):
            return {"status": "outdated", "changed": "routes"}
        if freshness.c_source_digest(root) != build["sources"]:
            return {"status": "outdated", "changed": "sources"}
        if (root / "build").is_symlink():
            return None
        data, _ = read_nofollow(root / project.canonical_rom(root), max_bytes=cartridge.MAX_ROM_BYTES)
    except OSError:
        return None
    if hashlib.sha256(data).hexdigest() != sha:
        return {"status": "outdated", "changed": "rom"}
    return {"romSha256": sha, **{k: v for k, v in record.items() if k != "routesSha256"}}
