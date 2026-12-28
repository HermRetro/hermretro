"""Guided instructions and tool descriptions for the current decision. The registered handlers keep reading older calls."""

from copy import deepcopy

from ..build import plan_stages
from ..system import engines


def opening(stages):
    topics = plan_stages.interview_pending(stages)
    if not topics:
        return (
            "Mode: Guided. Keep picks. Ask any remaining major design forks now, else show the brief "
            "via chromatic_plan_review. Reserve only decisions needing the build. Wait."
        )
    return (
        "Mode: Guided. Before the brief use chromatic_plan_ask. Still open: "
        + ", ".join(topics)
        + ". For open ideas aim for 4–6 design choices total including play/look (rules, world, stakes as relevant), "
        "plus name/cover/start. Fewer if specific. Batch up to 3 independent questions. Adapt to picks. "
        "Original examples, no recap. Create no project until they approve the brief. Drawing help: "
        "hermretro:game-planning references/review-tools.md."
    )


def _open_decision(stages):
    """Restore only the live decision. Never copy image paths, sample data or archived choices."""

    def options(group):
        return " / ".join(
            ("* " if o.get("recommended") else "") + o["name"] + (" — " + o["note"] if o.get("note") else "")
            for o in group
        )

    if stages["questions"]:
        choices = stages["choices"]
        return " | ".join(
            q + (" " + options(choices[i]) if i < len(choices) else "") for i, q in enumerate(stages["questions"])
        )
    card = stages["offer"]
    parts = [card.get(k) for k in ("title", "topic", "name", "summary") if isinstance(card.get(k), str)]
    parts.extend(options(card[k]) for k in ("options", "title", "cover") if isinstance(card.get(k), list))
    parts.extend(", ".join(cue["name"] for cue in group) for group in card.get("sounds", {}).values())
    return " | ".join(parts)


def waiting(stages):
    if not stages["guided"]:
        return f"Mode: Guided. Stage: {plan_stages.open_stage(stages)}. End your turn and wait for the user to respond."
    pending = stages["shown"] or "questions"
    details = _open_decision(stages)
    return (
        f"Mode: Guided. Open {pending}. Discuss and recommend if asked. "
        "Leave it open for the user on the Build page. No new card, edits or delivery."
        + (" Pending only " + details[:1200] if details else "")
    )


def _interview(result, fields):
    if "topics" in fields:
        fields["topics"]["description"] = (
            "One per question: play (core experience), look, name, cover, start (incl. direct play) or your own topic."
        )
    fields["choices"]["items"]["minItems"] = 1
    if "description" in result:
        result["description"] = (
            "Send questions, topics and choices (2–3 Name|effect|candidate, best first). Bases: '' for name (omit |candidate), "
            "given → one exact player-specified answer only, lines → game text, ink:rows → RGBs, "
            "colors:123,6ac,ffe → rows (0-f, . clear, / separates). Art for look/cover. "
            "scene:123,6ac,ffe [shared commands] → 160×144. Separate commands with ; and frames with ~. "
            "b x y w h i, l x y X Y i, o x y radius i, t x y size i text (6–36px, ≤8/frame, @name for title), i=color index. "
            "p x y scale rows (or @topic for a prior still). Wait."
        )


def _live(name, result, params, fields):
    if name == "chromatic_plan_ask":
        params.pop("required", None)
        fields.pop("plan", None)
        for key in ("questions", "choices", "topics", "bases", "depends"):
            if key in fields:
                fields[key]["maxItems"] = 1
        if "choices" in fields:
            fields["choices"].update(
                minItems=1,
                items={"type": "array", "minItems": 2, "maxItems": 3, "items": {"type": "string", "maxLength": 4320}},
            )
        if "topics" in fields:
            fields["topics"]["description"] = (
                "Use reserved label or custom topic. Use name, cover (160×144 opaque PNG, 3–32 colors), start for identity."
            )
        if "description" in result:
            result["description"] = (
                "One question now: questions, topics, choices [[Name|effect|candidate,...]], best first. "
                "Omit bases for PNGs or name (Name|effect). "
                "bases:[one]: PNG → RGBs or =, tiles:8 sheet.png → rows, path:map.png → x,y x,y …, strip:frames:fps → PNG, "
                "lines → actual text only. Mechanics need play:start:frames → boot holds (-:30 A:5) or "
                "tune:start:frames src/file.h NAME holds → integer #define."
            )
    elif name == "chromatic_plan_review":
        keep = {"stage", "topic", "levelName", "playtest", "tuning", "music", "effects"}
        params["properties"] = {k: v for k, v in fields.items() if k in keep}
        if "stage" in fields:
            fields["stage"]["enum"] = ["level", "sound"]
        if "description" in result:
            result["description"] = (
                "level: playtest a presented unfinished build. sound: actual ROM cues from boot (-:90 Start:4)."
            )
    return result


def schema(name, advertised, policy):
    active = policy.stages and policy.stages.get("guided")
    if not active and name != "chromatic_plan_review":
        return advertised
    result = deepcopy(advertised)
    params = result.get("parameters", result.get("input_schema", {}))
    fields = params.get("properties", {})
    if active and policy.stages.get("live"):
        return _live(name, result, params, fields)
    if name == "chromatic_plan_ask":
        fields.pop("kind", None)
        if "choices" in fields and "questions" in fields:
            fields.pop("plan", None)
            # Enforce complete questions or a standalone repair in the handler. Keep one stable schema.
            params.pop("required", None)
            fields["questions"]["maxItems"] = 3
            fields["choices"].update(
                minItems=1,
                maxItems=3,
                items={"type": "array", "minItems": 2, "maxItems": 3, "items": {"type": "string", "maxLength": 4320}},
            )
            if "interview" in policy.stages and "brief" not in policy.stages.get("approved", ()):
                _interview(result, fields)
                return result
            fields.pop("depends", None)
            if not policy.stages.get("openTopics"):
                fields.pop("topics", None)
            if "brief" not in policy.stages.get("approved", ()) and "description" in result:
                result["description"] = (
                    "Name|effect|candidate, best first. Share 8×8 drafts. Bases: ink:rows → RGBs, "
                    "colors:123,6ac,ffe → rows (0-f, . clear, / separates), lines → exact game text. Wait."
                )
        return result

    if "brief" not in fields:
        return result
    controls = fields["brief"].get("properties", {}).get("controls")
    if controls is not None and not engines.of(policy.engine).open_design:
        controls["minItems"] = 1
    if active:
        fields.pop("plan", None)
        # Only the brief is legal before approval. All kinds of review stay available after.
        if "brief" not in policy.stages.get("approved", ()) and "stage" in fields:
            fields["stage"]["enum"] = ["brief"]
            params["properties"] = {k: fields[k] for k in ("stage", "brief")}
            params["required"] = ["stage", "brief"]
            brief = fields["brief"]
            if "topics" in brief.get("properties", {}) and "topics" not in brief["required"]:
                brief["required"].append("topics")
            if "description" in result:
                result["description"] = (
                    "Reflect the player’s choices. Topics: only major decisions best made during play or building. "
                    "Use [] if settled. Wait."
                )
    return result
