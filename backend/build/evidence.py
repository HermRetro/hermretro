"""Match first-build promises to authored outcomes and actual replay checkpoints."""

from __future__ import annotations

import json

from . import plan_checks
from .plan_stages import StageError


def validate(tests, coverage, bindings):
    if tests.duplicates or tests.unreadable:
        keys = sorted(tests.duplicates) + tests.unreadable
        raise StageError("COVERAGE", f"Use unique check IDs in TEST-PLAN.md. Check {', '.join(keys[:5])}.")
    for key in tests.definitions:
        expected = {name for name, checks in coverage.items() if key in checks}
        names, outcome = tests.targets.get(key, ([], ""))
        if key == plan_checks.FINISH_CHECK and not expected and not any(names):
            continue
        if not outcome or not any(names):
            raise StageError("COVERAGE", f"Give {key} a Requirement and an observable Then in the TEST-PLAN.md table.")
        if set(names) != expected or len(set(names)) != len(names):
            raise StageError(
                "COVERAGE", f"Match {key} to its planned requirements ({', '.join(names)}) exactly once each."
            )
        binding = bindings.get(key)
        if binding and binding.get("target") != tests.target_digest(key):
            raise StageError("PLAYTEST_FIRST", f"The planned outcome of {key} changed. Bind and replay it again.")


def shared(coverage, state, results, shown):
    """A second test ID at the same replay endpoint is still the same observation."""

    def observation(key):
        binding = state["bindings"].get(key)
        result = results.get(key, {})
        if not binding or result.get("result") == "error":
            return ("recording", shown.get(key) or state["verified"].get(key, {}).get("evidence") or key)
        return (
            binding["sessionId"],
            binding["branchId"],
            result.get("toActionIndex", binding["toActionIndex"]),
            json.dumps(binding["expect"], sort_keys=True),
        )

    groups = {}
    for name in sorted(coverage, key=lambda name: int(name[1:])):
        observations = frozenset(observation(key) for key in coverage[name])
        groups.setdefault(observations, []).append(name)
    return [names for names in groups.values() if len(names) > 1]


def check_reasons(groups, reasons):
    for group in groups:
        seen = {}
        for name in group:
            if name not in reasons:
                continue
            reason = " ".join(reasons[name].casefold().split())
            if reason in seen:
                raise StageError(
                    "COVERAGE",
                    f"{seen[reason]} and {name} use the same replay and observation. "
                    "Describe what each shows or bind different checkpoints with toActionIndex.",
                )
            seen[reason] = name
