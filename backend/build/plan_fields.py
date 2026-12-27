"""Small validated fields shared by Guided tools and Desktop decisions."""

from __future__ import annotations

from ..system.errors import CodedError

BUTTONS = ("D-pad", "Up", "Down", "Left", "Right", "A", "B", "Start", "Select")
WRITERS = ("user", "agent", "open")
TASK_STATES = ("done", "now", "next", "failed", "choose")
TOPIC_LENGTH = 48


class StageError(CodedError):
    pass


def pick_index(options, pick):
    if type(pick) is not int or not 0 <= pick < len(options):
        raise StageError("NO_PICK", "Pick one of the options first.")
    return pick


def text(value, limit: int) -> str | None:
    found = " ".join(value.split()) if isinstance(value, str) else ""
    return found if 0 < len(found) <= limit else None


def strings(value, most: int, limit: int) -> list[str]:
    if not isinstance(value, list) or len(value) > most:
        return []
    return [found for found in (text(item, limit) for item in value) if found]


def rows(value, most: int, fields: dict, what: str) -> list[dict]:
    if not isinstance(value, list) or len(value) > most:
        raise StageError("INVALID", f"{what} is a list of up to {most}.")
    listed = []
    for item in value:
        item = item if isinstance(item, dict) else {}
        row = {}
        for key, rule in fields.items():
            found = text(item.get(key), rule) if isinstance(rule, int) else item.get(key)
            if found is None or (isinstance(rule, tuple) and found not in rule):
                raise StageError("INVALID", f"Each of {what} needs a valid {key}.")
            row[key] = found
        listed.append(row)
    return listed


def sheet_rows(value) -> list[dict] | None:
    if value is None:
        return None
    return rows(value, 30, {"section": 30, "text": 120, "by": WRITERS}, "plan")


def brief_card(value, *, allow_passive=False) -> dict:
    value = value if isinstance(value, dict) else {}
    title, summary = text(value.get("title"), 60), text(value.get("summary"), 600)
    plays = strings(value.get("plays"), 8, 200)
    controls = rows(value.get("controls") or [], 10, {"action": 40, "button": BUTTONS}, "brief.controls")
    passive = allow_passive and value.get("controls") == []
    if not title or not summary or not plays or not (controls or passive):
        raise StageError("INVALID", "brief needs a title, a summary, plays (line by line) and controls.")
    return {
        "title": title,
        "summary": summary,
        "plays": plays,
        "controls": controls,
        "details": rows(value.get("details") or [], 12, {"name": 30, "text": 300}, "brief.details"),
    }
