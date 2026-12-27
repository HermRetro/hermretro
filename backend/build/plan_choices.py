"""Durable decisions. Only Desktop answers and approvals can create user decisions."""

from __future__ import annotations

from .plan_fields import StageError, pick_index, text

PICKED = ("style", "title", "cover", "compare")
_REUSABLE = ("proposal", "compare", "level", "levels", "sound")
_HISTORY = 24


def _save(plan, kind, topic, value, *, by="user", **extra):
    records = plan["decisions"]
    record = {"kind": kind, "topic": topic, "value": value, "by": by}
    old = next((r for r in records if r["kind"] == kind and r["topic"].casefold() == topic.casefold()), None)
    if old:
        if any(old[k] != record[k] for k in ("value", "by")):
            plan["history"] = [*plan["history"], {k: old[k] for k in record}][-_HISTORY:]
        records.remove(old)
    records.append({**record, **extra})


def answers(plan, values):
    questions, choices = plan["questions"], plan["choices"]
    if not isinstance(values, list) or len(values) != len(questions):
        raise StageError("INVALID", "Answer each question once.")
    for i, (question, value) in enumerate(zip(questions, values, strict=True)):
        options = choices[i] if i < len(choices) else []
        if value is None:
            answer = "Decide for me"
        elif isinstance(value, str):
            answer = text(value, 600)
            if not answer:
                raise StageError("INVALID", "Give a short answer or choose Decide for me.")
        else:
            answer = options[pick_index(options, value)]["name"]
        _save(plan, "question", question, answer, by="agent" if value is None else "user", options=options)


def _audio(card, selections):
    result = {}
    for kind, options in card.get("sounds", {}).items():
        choice = selections.get(kind, list(range(len(options))))
        if any("notes" in option for option in options):
            result[kind] = "off" if choice == "off" else pick_index(options, choice)
        elif isinstance(choice, list):
            if not choice or len(choice) > len(options):
                raise StageError("NO_PICK", "Keep sounds or select silence.")
            kept = sorted({pick_index(options, i) for i in choice})
            if len(kept) != len(choice):
                raise StageError("INVALID", "Choose each sound once.")
            result[kind] = kept
        else:
            result[kind] = choice if choice in ("off", "auto") else pick_index(options, choice)
    return result


def _sounds(plan, card):
    for kind, cues in card.get("sounds", {}).items():
        kept = plan["audio"].get(kind)
        if kept in ("off", "auto"):
            yield kind, kept
        elif kept is not None:
            indices = kept if isinstance(kept, list) else [kept]
            selected = [cues[i] for i in indices if type(i) is int and 0 <= i < len(cues)]
            yield (
                kind,
                ", ".join(" · ".join(str(cue[k]) for k in ("name", "scene", "notes") if cue.get(k)) for cue in selected)
                or "off",
            )


def _selection(options, index):
    option = options[index]
    return f"{option['name']} (option {index + 1})"


def _record(plan, stage, card, *, delegate=False):
    topic = card.get("topic") if stage in _REUSABLE else None
    if not topic:
        topic = card.get("name") or stage
    if delegate:
        _save(plan, stage, topic, "Decide for me", by="agent")
        return
    pick = plan["picked"].get(stage)
    if stage in PICKED and type(pick) is int:
        value = _selection(card["options"], pick)
    elif stage == "presentation" and isinstance(pick, dict):
        # Title and cover can change independently on the next edit.
        for key in ("title", "cover"):
            _save(plan, key, key, _selection(card[key], pick[key]), card={"options": card[key]})
        return
    elif stage == "level":
        value = ", ".join(f"{row['name']} {row['value']}" for row in card.get("tuning", []))
    elif stage == "levels":
        value = ", ".join(option["name"] for option in card.get("options", []))
    else:
        value = card.get("summary")
    if stage != "sound":
        # Only small text and visual options can be replayed without a new build.
        extra = {"card": card} if stage in ("proposal", "compare", "levels") else {}
        _save(plan, stage, topic, value or "Approved", **extra)
    for kind, names in _sounds(plan, card):
        if names == "auto":
            _save(plan, "sound", kind, "choose and implement for the user", by="agent")
        else:
            _save(plan, "sound", kind, names)


def migrate(plan):
    """Give older games the same summary without replaying or modifying their approvals."""
    for stage in plan["approved"]:
        card = plan["cards"].get(stage)
        if not isinstance(card, dict) or (stage == "levels" and not card.get("options")):
            continue
        try:
            _record(plan, stage, card)
        except (KeyError, IndexError, TypeError):
            continue


def accept(plan, stage, card, pick, audio, delegate):
    if delegate:
        if not plan["guided"] or stage == "brief":
            raise StageError("INVALID", "The brief requires approval.")
        _record(plan, stage, card, delegate=True)
        return
    if stage in PICKED:
        plan["picked"][stage] = pick_index(card["options"], pick)
        if stage in ("title", "cover"):
            plan["picked"].get("presentation", {}).pop(stage, None)
    if stage == "presentation":
        indices = pick if isinstance(pick, dict) else {}
        plan["picked"][stage] = {k: pick_index(card[k], indices.get(k)) for k in ("title", "cover")}
        for key in ("title", "cover"):
            plan["picked"].pop(key, None)
            plan["cards"].pop(key, None)
    if plan["guided"] and card.get("sounds"):
        plan["audio"].update(_audio(card, audio if isinstance(audio, dict) else {}))
    plan["cards"][stage] = card
    if stage not in plan["approved"]:
        plan["approved"].append(stage)
    if plan["guided"]:
        _record(plan, stage, card)


def changes(plan, rows):
    for row in rows:
        _save(plan, "note", row["section"], row["text"], by="agent")
