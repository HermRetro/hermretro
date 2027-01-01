"""Durable decisions. Only Desktop answers and approvals can create user decisions."""

from __future__ import annotations

from .plan_fields import StageError, pick_index, text

PICKED = ("style", "title", "cover", "compare")
_REUSABLE = ("proposal", "compare", "level", "levels", "sound")
_HISTORY = 24


def validate(plan, questions, groups, subjects, *, opening):
    """Validate labels and consequences before preparing any game content."""
    if len(questions) > 3:
        raise StageError("INVALID", "Keep Guided batches to one to three questions.")
    if len(questions) != len(groups):
        raise StageError("INVALID", "Give each question two or three Name|effect|candidate choices.")
    settled = {r["topic"].casefold(): r.get("subject") for r in plan["decisions"] if r["kind"] == "question"}
    for i, (question, group) in enumerate(zip(questions, groups, strict=True)):
        previous = settled.get(question.casefold())
        refreshing = previous and previous == plan.get("refreshSubject") and previous == subjects[i]
        if question.casefold() in settled and not plan["editing"] and not refreshing:
            raise StageError("SETTLED", "This question was already answered. Use its saved answer.")
        naming = (opening or plan.get("live")) and subjects[i] == "name"
        if naming and any(not text(item["name"], 60) for item in group):
            raise StageError("INVALID", "A game name needs 1–60 characters.")
        if opening and len(group) == 1 and group[0].get("given"):
            continue
        if not 2 <= len(group) <= 3:
            raise StageError("INVALID", "Give each question two or three Name|effect|candidate choices.")
        if plan.get("live") and naming and any("example" in item for item in group):
            raise StageError("INVALID", "For name use Name|effect only.")
        if naming and all("example" not in item for item in group):
            for item in group:
                item["wordmark"] = True
        for field in ("name", "note"):
            values = {item.get(field, "").casefold() for item in group}
            if "" in values or len(values) != len(group):
                raise StageError(
                    "INVALID", "Give each choice a distinct name and short example of how it plays or looks."
                )
        if any(item["name"].casefold() == item["note"].casefold() for item in group):
            raise StageError("INVALID", "Describe the effect instead of repeating the name.")
        if not any(item.get("recommended") for item in group):
            group[0]["recommended"] = True


def alternatives(stage, card):
    """A real comparison also counts as a creative choice. A lone approval doesn't."""
    if stage in PICKED:
        return len(card["options"]) > 1
    if stage == "presentation":
        return any(len(card[key]) > 1 for key in ("title", "cover"))
    return any(len(group) > 1 for group in card.get("sounds", {}).values())


def archive(plan, row):
    previous = {k: row[k] for k in ("kind", "topic", "value", "by")}
    plan["history"] = [*plan["history"], previous][-_HISTORY:]


def _example(row):
    # The selected preview already exists before files are published. Ignore snapshot paths
    # and build revisions, which may change even when the chosen content stays identical.
    for option in row.get("options", ()):
        if option["name"] == row["value"] and option.get("note") == row.get("effect"):
            preview = option.get("preview")
            if not preview:
                return None
            play = preview.get("play", {})
            fields = ("digest", "labels", "geometry", "tiles", "frames", "fps")
            return tuple(preview.get(k) for k in fields), play.get("file"), play.get("settings")
    return None


def changed(old, new):
    return any(old.get(key) != new.get(key) for key in ("value", "by", "effect")) or _example(old) != _example(new)


def _save(plan, kind, topic, value, *, by="user", **extra):
    records = plan["decisions"]
    record = {"kind": kind, "topic": topic, "value": value, "by": by, **extra}
    subject = extra.get("subject")
    key = "subject" if subject and plan.get("live") else "topic"
    match = (subject if key == "subject" else topic).casefold()
    old = next((r for r in records if r["kind"] == kind and r.get(key, "").casefold() == match), None)
    if old:
        if changed(old, record):
            archive(plan, old)
        records.remove(old)
    records.append(record)


def answers(plan, values):
    questions, choices = plan["questions"], plan["choices"]
    if not isinstance(values, list) or len(values) != len(questions):
        raise StageError("INVALID", "Answer each question once.")
    for i, (question, value) in enumerate(zip(questions, values, strict=True)):
        options = choices[i] if i < len(choices) else []
        subject = plan["subjects"][i] if plan.get("subjects") else ""
        effect = None
        if value is None:
            answer = "Decide for me"
        elif isinstance(value, str):
            answer = text(value, 60 if subject == "name" and ("interview" in plan or plan.get("live")) else 600)
            if not answer:
                raise StageError("INVALID", "Give a short answer or choose Decide for me.")
        else:
            selected = options[pick_index(options, value)]
            answer, effect = selected["name"], selected.get("note")
        _save(
            plan,
            "question",
            question,
            answer,
            by="agent" if value is None else "user",
            options=options,
            effect=effect,
            **({"subject": subject} if subject else {}),
        )
        if plan.get("live") and options and options[0].get("areas"):
            plan["decisions"][-1]["areas"] = options[0]["areas"]
        if plan.get("depends") and plan["depends"][i]:
            plan["decisions"][-1]["depends"] = plan["depends"][i]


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
