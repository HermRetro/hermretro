"""Project notes derived from the last committed first build. The registry remains authoritative."""

from __future__ import annotations

import hashlib
from pathlib import Path

from ..game import game_card, layout, project
from ..system import safe_io
from . import pipeline, plan_checks, plan_stages, playtest, workflow

__all__ = ["sync"]

_MAX_BYTES = 2 * 1024 * 1024


def _header(name: str, body: bytes) -> bytes:
    return f"<!-- hermretro {name} sha256={hashlib.sha256(body).hexdigest()} -->\n".encode()


def _write(path: Path, lines: list[str]) -> None:
    body = ("\n".join(lines) + "\n").encode()
    content = _header(path.name, body) + body
    if len(content) > _MAX_BYTES or path.parent.resolve(strict=True) != path.parent:
        return
    try:
        old, info = safe_io.read_nofollow(path, max_bytes=_MAX_BYTES)
    except FileNotFoundError:
        old = None
    else:
        marker, _, previous = old.partition(b"\n")
        if old == content or marker + b"\n" != _header(path.name, previous):
            return

    def still_owned():
        if path.parent.resolve(strict=True) != path.parent:
            raise OSError("Project documentation moved")
        if old is not None:
            current, now = safe_io.read_nofollow(path, max_bytes=_MAX_BYTES)
            if current != old or (info.st_dev, info.st_ino) != (now.st_dev, now.st_ino):
                raise OSError("Project document changed")

    safe_io.atomic_write_bytes(path, content, replace=old is not None, create_parent=False, before_replace=still_owned)


def _requirements(record):
    return [f"- {key} — {text}" for key, text in workflow.requirements(record).items()]


def _brief(plan):
    brief = plan["brief"]
    lines = [
        f"# {brief['title']}",
        "",
        f"Revision {plan['revision']} · {plan['engine']} · {plan['mode']}",
        "",
        brief["summary"],
        "",
        "## Requirements",
        "",
        *_requirements(plan),
        "",
        "## Controls",
        "",
    ]
    lines.extend(f"- {item['button']} — {item['action']}" for item in brief["controls"])
    if brief.get("details"):
        lines.extend(["", "## Details", ""])
        lines.extend(f"- {item['name']} — {item['text']}" for item in brief["details"])
    if not brief.get("otherLevels", True):
        lines.extend(["", "No additional levels."])
    return lines


def _backlog(plan):
    lines = [f"# Backlog · revision {plan['revision']}", ""]
    for stage in workflow.sequence(plan):
        done = plan["completed"].get(stage)
        summary = (done or {}).get("summary")
        lines.append(f"- [{'x' if done is not None else ' '}] {stage}" + (f" — {summary}" if summary else ""))
    lines.extend(["", "## Requirements", "", *_requirements(plan)])
    return lines


def _decisions(plan):
    lines = ["# Decisions"]
    for record in plan["history"]:
        brief = record["brief"]
        lines.extend(["", f"## Revision {record['revision']} — {brief['title']}", "", brief["summary"], ""])
        lines.extend(_requirements(record))
        choices = record.get("choices")
        if choices is None and record["revision"] == plan["revision"]:
            choices = {stage: option["name"] for stage, option in workflow.details(plan)["choices"].items()}
        if choices:
            lines.append("")
            lines.extend(f"- {stage} — {name}" for stage, name in choices.items())
    return lines


def _results(root, entry, plan):
    lines = [f"# Test results · revision {plan['revision']}", ""]
    path = plan_checks.plan_path(root)
    tests = plan_checks.read_plan(root) if not path.is_symlink() and path.is_file() else None
    if not tests or not tests.checks:
        return [*lines, "No open checks found."]
    last = entry.get("lastBuild")
    rom = pipeline.rom_state(root, last)
    if rom["problem"] or (last or {}).get("t", 0) < plan.get("revisedAt", 0):
        return [*lines, "No current build for this revision.", "", *(f"- {key} — pending" for key in tests.checks)]
    lines.extend([f"ROM SHA-256 `{rom['sha256']}`", ""])
    state = playtest.read(root)
    checks, results = pipeline.assess(tests, state, rom["sha256"], (), since=int(plan.get("revisedAt", 0) * 1000))
    proof = plan.get("proof", {})
    labels = {"notRun": "not run", "verified": "verified by report"}
    # Report evidence can also cover a stale or unbound check. Give it precedence.
    groups = ("unbound", "stale", "notRun", "error", "failed", "sampled", "passed", "verified")
    outcomes = {identifier: group for group in groups for identifier in checks[group]}
    for identifier in tests.checks:
        key = plan_checks.check_key(identifier)
        group = outcomes[identifier]
        label = labels.get(group, group)
        replay = proof.get("replays", {}).get(key)
        result = results.get(key)
        if (
            proof.get("rom") == rom["sha256"]
            and proof.get("sources") == (last or {}).get("sources")
            and proof.get("definitions", {}).get(key) == hashlib.sha256(tests.definitions[key].encode()).hexdigest()
            and replay
            and replay["binding"] == (state["bindings"].get(key) or {}).get("revision")
            and replay["ranAt"] == (result or {}).get("ranAt")
            and replay["result"] == (result or {}).get("result")
        ):
            evidence = proof.get("evidence", {}).get(key)
            if result and group != "verified" and evidence in ("state", "visual"):
                label += f" ({evidence})"
            covered = [name for name in workflow.requirements(plan) if key in proof["coverage"].get(name, ())]
            if covered and group in ("verified", "passed", "sampled"):
                label += " — " + ", ".join(covered)
        lines.append(f"- {identifier} — {label}")
    return lines


def sync(registry, bound) -> None:
    """After releasing the registry lock, serialize writers and read the latest atomic snapshot."""
    if not bound or not bound.get("projectRoot") or "workflow" not in bound:
        return
    try:
        root = Path(bound["projectRoot"])
        record = root / game_card.RECORD_DIR
        if root.resolve(strict=True) != root or record.is_symlink() or (record / game_card.LOCK_FILE).is_symlink():
            return
        with game_card.folder_lock(root):
            entry = registry.entry_for(str(root))
            plan = plan_stages.state(entry)
            if not plan or plan.get("version") != 1 or not plan.get("brief") or plan["closed"]:
                return
            if entry["projectRoot"] != str(root) or project.game_kind(root) != plan["engine"]:
                return
            if entry.get("identity") and layout.game_identity(root) != entry["identity"]:
                return
            folder = root
            for part in ("docs", "game"):
                folder /= part
                folder.mkdir(exist_ok=True)
                if folder.resolve(strict=True) != folder:
                    return
            for name, render in (
                ("GAME-BRIEF.md", _brief),
                ("BACKLOG.md", _backlog),
                ("DECISIONS.md", _decisions),
                ("TEST-RESULTS.md", lambda plan: _results(root, entry, plan)),
            ):
                try:
                    _write(folder / name, render(plan))
                except OSError:
                    continue  # One inaccessible file does not hold up the others.
    except (OSError, ValueError, TypeError, KeyError, IndexError, AttributeError, RuntimeError, OverflowError):
        # A failed refresh must never turn a committed approval into a failed call.
        return
