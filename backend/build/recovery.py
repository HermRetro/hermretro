"""Offer a single targeted replay only after an author reviews a changed requirement."""

from __future__ import annotations

from pathlib import Path

from . import plan_checks, playtest

REVIEW = 'Compare the changed check with its recording and expectation. If both still fit, call chromatic_playtest with recheck. Otherwise record and bind again.'


def _version(plan, key, binding):
    return f"{playtest.definition(plan, key)}-{playtest.revision(binding)}"


def options(root: Path, ids=None, *, limit=1):
    plan = plan_checks.read_plan(root)
    if not plan:
        return None
    state = playtest.read(root)
    stale = playtest.coverage(plan, state)["stale"]
    if ids is not None:
        stale = [check for check in stale if check in ids]
    if not stale:
        return None
    proposals = []
    for identifier in stale[:limit]:
        key = plan_checks.check_key(identifier)
        binding = state["bindings"][key]
        proposals.append(
            {
                "requirement": plan.definitions[key][:300],
                "recording": binding.get("recording"),
                "branchId": binding.get("branchId"),
                "expect": binding.get("expect"),
                "at": binding.get("toActionIndex"),
                "recheck": {"action": "recheck", "check": identifier, "reviewed": _version(plan, key, binding)},
            }
        )
    return {"stale": stale, "options": proposals, "nextStep": REVIEW}


def rebind(root, engine, check, reviewed):
    """Keep the old criteria and replay extent. Normal binding checks still apply."""
    plan = plan_checks.read_plan(root)
    key = plan_checks.check_key(check) if isinstance(check, str) else ""
    old = playtest.read(root)["bindings"].get(key)
    if (
        not plan
        or key not in plan.definitions
        or not old
        or old.get("check") == playtest.definition(plan, key)
        or reviewed != _version(plan, key, old)
    ):
        return "Check or binding changed. Review chromatic_playtest action status first."
    if not all(k in old for k in ("recording", "branchId", "toActionIndex", "expect", "sessionId", "romSha256")):
        return "Incomplete binding. Record and bind this check again."
    item = {"check": check, **{k: old[k] for k in ("branchId", "toActionIndex", "expect")}}
    _, problems = playtest.bind_many(
        root,
        engine,
        old["recording"],
        [item],
        replacing=old,
        definition_seen=playtest.definition(plan, key),
        compiled_types=engine.compiled_types(root),
    )
    return " ".join(problems)
