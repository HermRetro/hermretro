"""Conversation identity is independent of the engine, review progress and project files."""

from __future__ import annotations

from . import plan_stages

__all__ = ["BUILD", "GUIDED", "UNATTENDED", "INVALID", "recorded", "selected"]

BUILD = "build_it"
GUIDED = "guided"
UNATTENDED = "unattended"  # Only the run store may grant this.
INVALID = "The saved conversation mode or review state is inconsistent. Stop authoring and restore the conversation."


def selected(plan: bool) -> str:
    return GUIDED if plan else BUILD


def recorded(bound: dict, profile: str | None) -> str | None:
    """Accept old bindings, but never reinterpret damaged Guided state as a direct build."""
    session = bound.get("session")
    flags = [bound[k] for k in ("initialPlan", "plan") if k in bound]
    if isinstance(session, dict) and "plan" in session:
        flags.append(session["plan"])
    legacy = selected(flags[0]) if flags else (GUIDED if "stages" in bound else BUILD)
    mode = bound.get("mode", legacy)
    if mode not in (BUILD, GUIDED) or any(type(v) is not bool or selected(v) != mode for v in flags):
        return None
    if mode == BUILD:
        return None if "stages" in bound else BUILD
    stages = plan_stages.own(bound, profile)
    if not stages or (stages["closed"] and plan_stages.open_stage(stages)):
        return None
    return GUIDED
