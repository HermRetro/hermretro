"""Track the user's outstanding decisions independently of the agent's build order."""

from ..game import project
from . import plan_activity, plan_choices, plan_live, plan_topics
from .plan_fields import StageError


_AUTHORING = (
    "asset_import",
    "asset_update",
    "asset_delete",
    "sprite_edit",
    "graphics_grid",
    "graphics_reduce",
    "graphics_to_c",
    "palette_create",
    "palette_update",
    "palette_assign",
    "palette_paint",
    "music_compose",
    "scene_create",
    "scene_update",
    "scene_delete",
    "scene_apply",
    "actor_create",
    "actor_update",
    "actor_delete",
    "trigger_create",
    "trigger_update",
    "trigger_delete",
    "tilemap_atlas_create",
    "tilemap_create",
    "tilemap_edit",
    "tilemap_compile",
    "script_edit",
    "script_transition",
    "dialogue_update",
    "variable_set",
    "variable_delete",
    "settings_update",
    "project_resource",
    "engine_field_update",
    "collision_edit",
    "game_info",
    "component_add",
    "component_remove",
    "component_save",
)
SOURCES = ("write_file", "patch", "chromatic_project_script")


def waits_for(stages):
    """Map controlled tools to the reviews they require in the current session."""
    return {
        "chromatic_project_create": ("brief",),
        "chromatic_project_create_blank": ("brief",),
        **{f"chromatic_{name}": () for name in _AUTHORING},
        **dict.fromkeys((*SOURCES, "terminal", "chromatic_rom_build"), ()),
        "chromatic_build_report": stages,
        "chromatic_present_game": tuple(stage for stage in stages if stage != "level"),
    }


def required(plan: dict | None) -> set[str]:
    """Independent decisions, in whatever order the game needs. Delegation is reversible."""
    if not plan or plan.get("finish") or not plan.get("guided"):
        return set()
    need = set(plan.get("required", []))
    if plan_topics.pending(plan):
        need.add("topics")
    if "level" in plan.get("delegated", ()):
        need.discard("playtest")
    return need


def delivery_refusal(plan):
    need = required(plan)
    if plan and plan.get("live"):
        if plan.get("previewDue"):
            return plan_live.PLAY_NOW
        if ready := plan_activity.opportunity(plan):
            return f"Use chromatic_plan_ask for the {ready} alternatives before delivery."
        if "topics" in need:
            return "Ask one at a time with chromatic_plan_ask. Still open: " + ", ".join(plan_topics.pending(plan))
        if "direction" in need:
            return "Offer one major choice via chromatic_plan_ask using real game alternatives." + (
                " Present unfinished first to include play." if "playtest" in need else ""
            )
    if "topics" in need:
        names = ", ".join(plan_topics.pending(plan))
        extra = " Present unfinished to include the playtest." if "playtest" in need else ""
        return (
            f"Use chromatic_plan_ask for 1–3 related topics at a time. Set topics in question order from {names}."
            + extra
        )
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


def settle(plan, bound, *, delegate=False):
    """Only a Desktop answer or approval can satisfy a requirement."""
    done = set()
    if plan.get("live"):
        if plan["sample"] and sample_time(bound) != plan["sample"]:
            raise StageError("STALE", "That playtest changed. Request current examples.")
        if plan_live.live_decision(plan):
            done.add("direction")
        if plan["sample"]:
            plan["reviewedSample"] = plan["sample"]
            plan.pop("previewDue", None)
    plan["editing"] = False
    plan_topics.settle(plan, delegate=delegate)
    if plan["questions"]:
        # Only sessions saved before topic selection had a single direction requirement.
        if not plan.get("live"):
            done.add("direction")
        if plan["sample"] and sample_time(bound) == plan["sample"]:
            done.add("playtest")
    else:
        if plan["shown"] == "level":
            done.add("playtest")
        if not plan.get("live") and plan_choices.alternatives(plan["shown"], plan["offer"]):
            done.add("direction")
    plan["required"] = [key for key in plan["required"] if key not in done]
