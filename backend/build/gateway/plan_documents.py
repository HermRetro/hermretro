"""Persist the living design alongside the game. Older chats keep their approved brief."""

from __future__ import annotations

from pathlib import Path

from ...game import game_card
from ...hermes import host
from .. import plan_interview, plan_topics
from ...system.safe_io import atomic_write_bytes, read_nofollow

_FILE = Path("docs", "game", "GAME-BRIEF.md")
_OURS = "<!-- Kept by HermRetro during the reviews -->"


def _bullets(title, lines):
    return ["", f"## {title}", "", *(f"- {line}" for line in lines)] if lines else []


def _labels(plan, row):
    positions = {}
    for label in row.get("labels", []):
        text = plan["cards"]["brief"]["title"] if label["text"] == "@name" else label["text"]
        description = f"“{text}” centered {label['x']},{label['y']} {label['size']}px {label['color']}"
        frames = positions.setdefault(description, [])
        if "frame" in label:
            frames.append(str(label["frame"] + 1))
    parts = [label + (" frames " + ",".join(frames) if frames else "") for label, frames in positions.items()]
    return " + " + ", ".join(parts) if parts else ""


def _decisions(plan, by):
    return [
        (f"{row['subject']} · " if row.get("subject") else "")
        + row["topic"]
        + (" " if row["kind"] == "question" else ", ")
        + row["value"]
        + (" — " + row["effect"] if row.get("effect") else "")
        + (" (" + row["asset"] + ")" if row.get("asset") else "")
        + (" — " + row["layout"] if row.get("layout") else "")
        + (
            " (" + row["layoutFile"] + ")"
            if row.get("layoutFile") and row.get("layoutFile") != row.get("layout")
            else ""
        )
        + _labels(plan, row)
        + (" (" + row["tuned"] + ")" if row.get("tuned") else "")
        for row in plan["decisions"]
        if row["by"] == by and row["kind"] != "brief"
    ]


def _design(plan):
    return "\n".join(
        [
            "# " + (plan_interview.title(plan) or "Game design"),
            _OURS,
            *_bullets("Ask me", plan_topics.pending(plan)),
            *_bullets("Delegated", plan.get("delegatedTopics")),
            *_bullets("Player choices", _decisions(plan, "user")),
            *_bullets("Development", _decisions(plan, "agent")),
            "",
        ]
    )


def _brief(plan):
    brief = plan["cards"]["brief"]
    return "\n".join(
        [
            f"# {brief['title']}",
            _OURS,
            "",
            brief["summary"],
            *_bullets("Ask before deciding", plan.get("openTopics")),
            *_bullets("Delegated", plan.get("delegatedTopics")),
            *_bullets("Play", brief["plays"]),
            *_bullets("Controls", [f"{row['button']}: {row['action']}" for row in brief["controls"]]),
            *_bullets("Details", [f"{row['name']}: {row['text']}" for row in brief["details"]]),
            *_bullets("Design", [f"{row['section']}: {row['text']}" for row in plan["sheet"]]),
            *_bullets("Approved", _decisions(plan, "user")),
            *_bullets("Decided by HermRetro", _decisions(plan, "agent")),
            "",
        ]
    )


def _writable(root, path):
    if path.parent.resolve() != root.resolve() / _FILE.parent:
        return False
    return not path.exists() or _OURS.encode() in read_nofollow(path, max_bytes=1 << 20)[0]


def apply_identity(bound, plan):
    """Mirror a committed Desktop pick on the game card without a second agent turn."""
    if not plan.get("live") or not bound.get("projectRoot") or bound.get("stages", {}).get("review") != plan["review"]:
        return
    row = plan["decisions"][-1]
    if row["by"] != "user":
        return
    subject = row.get("subject")
    fields = {"title": row["value"]} if subject == "name" else {}
    cover = row.get("asset") if subject == "cover" else None
    if not fields and not cover:
        return
    try:
        result = game_card.update(
            Path(bound["projectRoot"]),
            fields,
            cover_source=cover,
            build_sha=(bound.get("lastBuild") or {}).get("sha256"),
        )
        if not result["ok"]:
            host.logger.warning("Guided %s saved in the design only: %s", subject, result["problems"])
    except (OSError, ValueError):
        host.logger.warning("Could not apply Guided %s to the game card", subject, exc_info=True)


def write(root, plan):
    if not root or not plan["guided"] or not (plan.get("live") or "brief" in plan["approved"]):
        return
    path = Path(root) / _FILE
    if plan.get("live"):
        path = path.with_name("GAME-DESIGN.md")
    try:
        if _writable(Path(root), path):
            atomic_write_bytes(path, (_design(plan) if plan.get("live") else _brief(plan)).encode())
    except (OSError, KeyError, TypeError, IndexError):
        host.logger.warning("Could not save the game design", exc_info=True)
