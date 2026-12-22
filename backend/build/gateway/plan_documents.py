"""Keep the approved Guided brief and choices with the game. The agent writes no planning documents."""

from __future__ import annotations

from pathlib import Path

from ...hermes import host
from .. import plan_stages
from ...system.safe_io import atomic_write_bytes, read_nofollow

_FILE = Path("docs", "game", "GAME-BRIEF.md")
_OURS = "<!-- Kept by HermRetro during the reviews -->"


def _bullets(title, lines):
    return ["", f"## {title}", "", *(f"- {line}" for line in lines)] if lines else []


def _sounds(plan, card):
    for kind, cues in card.get("sounds", {}).items():
        kept = plan["audio"].get(kind)
        if kept in ("off", "auto"):
            yield f"{kind} {'off' if kept == 'off' else 'decided by HermRetro'}"
        elif kept is not None:
            yield from (cues[index]["name"] for index in (kept if isinstance(kept, list) else [kept]))


def _choice(plan, stage):
    card = plan["cards"].get(stage, {})
    pick = plan["picked"].get(stage)
    picks = pick if isinstance(pick, dict) else {"options": pick}
    chosen = [card[key][index]["name"] for key, index in picks.items() if index is not None]
    chosen += [f"{row['name']} {row['value']}" for row in card.get("tuning", [])]
    if stage == plan_stages.sound_stage(plan):
        chosen += _sounds(plan, card)
    return ", ".join([stage, *chosen])


def _brief(plan):
    brief = plan["cards"]["brief"]
    return "\n".join(
        [
            f"# {brief['title']}",
            _OURS,
            "",
            brief["summary"],
            *_bullets("Play", brief["plays"]),
            *_bullets("Controls", [f"{row['button']}: {row['action']}" for row in brief["controls"]]),
            *_bullets("Details", [f"{row['name']}: {row['text']}" for row in brief["details"]]),
            *_bullets("Design", [f"{row['section']}: {row['text']}" for row in plan["sheet"]]),
            *_bullets("Approved", [_choice(plan, stage) for stage in plan["approved"]]),
            *_bullets("Decided by HermRetro", plan["delegated"]),
            "",
        ]
    )


def _writable(root, path):
    if path.parent.resolve() != root.resolve() / _FILE.parent:
        return False
    return not path.exists() or _OURS.encode() in read_nofollow(path, max_bytes=1 << 20)[0]


def write(root, plan):
    if not root or not plan["guided"] or "brief" not in plan["approved"]:
        return
    path = Path(root) / _FILE
    try:
        if _writable(Path(root), path):
            atomic_write_bytes(path, _brief(plan).encode())
    except (OSError, KeyError, TypeError, IndexError):
        host.logger.warning("Could not save the approved brief", exc_info=True)
