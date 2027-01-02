"""Only ordinary game chats and isolated, unattended runs can author projects."""

from __future__ import annotations

__all__ = ["BUILD", "INVALID", "UNATTENDED", "recorded", "retire_reviews"]

BUILD = "build_it"
UNATTENDED = "unattended"  # Only the run store may grant this.
INVALID = "The saved conversation mode is inconsistent. Stop authoring and restore the conversation."


def retire_reviews(data: dict) -> None:
    """Adapt the parsed registry in memory. Only the next normal save writes the archive."""
    for section in ("games", "pending"):
        for record in data.get(section, {}).values():
            if not isinstance(record, dict) or record.get("mode", "guided") != "guided":
                continue
            session = record.get("session")
            stages = record.get("stages")
            if not isinstance(stages, dict) or not isinstance(stages.get("approved"), list):
                continue
            owner = session if isinstance(session, dict) else record
            if stages.get("profile") not in (None, owner.get("profile")) and owner.get("profile") is not None:
                continue
            if any(
                source.get(key, True) is not True
                for source, key in ((record, "plan"), (record, "initialPlan"), (owner, "plan"))
            ):
                continue
            record["archivedReview"] = record.pop("stages")
            # A pre-mode record may only have a kind. Do not invent an engine for it.
            if "mode" in record:
                record["mode"] = BUILD
            if section == "games":
                record["initialPlan"] = False
            if "plan" in record:
                record["plan"] = False
            if isinstance(session, dict):
                session.pop("plan", None)


def recorded(bound: dict, profile: str | None) -> str | None:
    """Malformed records and unattended claims never grant interactive editing."""
    session = bound.get("session")
    if bound.get("mode", BUILD) != BUILD or "stages" in bound:
        return None
    if bound.get("initialPlan", False) is not False or bound.get("plan", False) is not False:
        return None
    if isinstance(session, dict) and session.get("plan", False) is not False:
        return None
    return BUILD
