"""Track the user's outstanding decisions independently of the agent's build order."""

from ..game import project
from . import plan_choices


def required(plan: dict | None) -> set[str]:
    """Independent decisions, in whatever order the game needs. Delegation is reversible."""
    if not plan or plan.get("finish") or not plan.get("guided"):
        return set()
    need = set(plan.get("required", []))
    if "level" in plan.get("delegated", ()):
        need.discard("playtest")
    return need


def delivery_refusal(plan):
    need = required(plan)
    if "direction" in need:
        extra = " Present unfinished first to combine it with the playtest." if "playtest" in need else ""
        return "Offer one major creative choice about play or design with chromatic_plan_ask." + extra
    if "playtest" in need:
        return (
            "Offer a playtest first. Present the tested build with unfinished, then use "
            "chromatic_plan_review stage level and wait for the user."
        )
    return None


def sample_time(bound):
    presented = bound.get("presented") or {}
    unfinished = presented.get("unfinished")
    if not presented.get("preview") or not isinstance(unfinished, dict) or not unfinished.get("request"):
        return None
    # A build made after the offer is a different sample. Ask to present it first.
    latest = max(project.timestamp((bound.get(key) or {}).get("t")) for key in ("lastBuild", "lastWebExport"))
    when = project.timestamp(presented.get("t"))
    return when if when >= latest and not unfinished.get("notCurrent") else None


def settle(plan, bound):
    """Only a Desktop answer or approval can satisfy a requirement."""
    done = set()
    plan["editing"] = False
    if plan["questions"]:
        # A user who chose the direction up front owes no second round after the brief.
        done.add("direction")
        if plan["sample"] and sample_time(bound) == plan["sample"]:
            done.add("playtest")
    else:
        if plan["shown"] == "level":
            done.add("playtest")
        if plan_choices.alternatives(plan["shown"], plan["offer"]):
            done.add("direction")
    plan["required"] = [key for key in plan["required"] if key not in done]
