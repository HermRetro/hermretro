"""One set of milestone and activity definitions for Desktop and the developer benchmark."""

from __future__ import annotations

import math
import re
from collections import Counter, defaultdict
from dataclasses import dataclass, field

from .observations import digest
from .edit_budget import EditBudget

AREAS = ("artwork", "implementation", "testing", "building", "other")
KEY = re.compile("[0-9a-f]{24}")


def number(value):
    return type(value) in (int, float) and 0 <= value <= 1e12 and math.isfinite(value)


def key(value):
    return value if isinstance(value, str) and KEY.fullmatch(value) else None


@dataclass
class Progress:
    first: dict = field(default_factory=lambda: dict(build=None, playable=None, review=None))
    rom: str | None = None
    recording: str | None = None
    running: str | None = None
    fixing: set = field(default_factory=set)
    since: float = 0
    recovery: float = 0
    failures: int = 0

    def milestone(self, name, at):
        if self.first[name] is None:
            self.first[name] = at

    def outcome(self, stage, passed, at):
        # Union of failure-to-success windows. An unfinished correction stays open.
        if not passed:
            self.failures += 1
            if not self.fixing:
                self.since = at
            self.fixing.add(stage)
        elif stage in self.fixing:
            self.fixing.remove(stage)
            if not self.fixing:
                self.recovery += max(0, at - self.since)

    def record(self, facts, at):
        if "build" in facts:
            self.rom = None
            if facts["build"] == "built":
                self.rom = digest(facts.get("rom"))
                self.milestone("build", at)
                if self.rom and self.rom == digest(facts.get("mechanic")):
                    self.first.setdefault("mechanic", at)
                self.outcome("build", True, at)
            elif facts["build"] == "failed":
                self.outcome("build", False, at)
        if "run" in facts:
            self.recording = key(facts.get("recording"))
            self.running = digest(facts["run"])
            if self.rom and self.rom == self.running == digest(facts.get("mechanic")):
                self.first.setdefault("mechanic", at)
        if self.rom and self.rom == digest(facts.get("checked")) and facts.get("check") in ("passed", "failed"):
            passed = facts["check"] == "passed"
            self.outcome("test", passed, at)
            if passed:
                self.milestone("playable", at)
        if facts.get("miss") is True:
            self.outcome("test", False, at)
        elif self.rom and self.running == self.rom and self.recording and self.recording == key(facts.get("asserted")):
            self.outcome("test", True, at)
            self.milestone("playable", at)
        if facts.get("presented") is True:
            self.milestone("review", at)


def summarize(events, started, *, partial=False):
    """Return counts and durations only. Never expose fingerprints or call IDs to exports."""
    progress = Progress()
    edits = EditBudget()
    seconds = Counter()
    elapsed = Counter()
    calls = Counter()
    responses = defaultdict(list)
    generated = Counter()
    largest = Counter()
    covered = 0
    seen = {"read": set(), "operation": set()}
    repeats = Counter()
    components = {name: set() for name in ("discovered", "installed", "modified", "removed")}
    installed = set()
    measured = 0
    for event in events:
        facts = event.get("facts")
        tool = event.get("tool")
        if not isinstance(facts, dict) or facts.get("area") not in AREAS or not isinstance(tool, str):
            partial = True
            continue
        measured += 1
        partial |= facts.get("partial") is True
        at = event.get("at")
        if number(at) and number(started) and at >= started:
            progress.record(facts, round(at - started, 3))
        else:
            partial = True
        group = facts["area"]
        calls[group] += 1
        size = facts.get("argumentTokens")
        if type(size) is int and number(size):
            covered += 1
            edits.record(facts, size, progress.first["build"] is None)
            generated[group] += size
            largest[group] = max(largest[group], size)
        if number(event.get("seconds")):
            seconds[group] += event["seconds"]
            elapsed[group] += 1
        tokens = facts.get("tokens")
        if type(tokens) is int and number(tokens):
            responses[tool].append(tokens)
        else:
            partial = True
            responses[tool].append(None)
        for field_name, known in seen.items():
            if identity := key(facts.get(field_name)):
                repeats[field_name] += identity in known
                known.add(identity)
        for action, known in components.items():
            values = facts.get(action)
            if isinstance(values, list):
                names = {name for name in values if key(name)}
                known.update(names)
                if action == "installed":
                    installed.update(names)
                if action == "removed":
                    installed.difference_update(names)
        writes = facts.get("writes")
        if isinstance(writes, list):
            components["modified"].update(w for w in writes if key(w) and w in installed)
    if not measured:
        return None
    return {
        "partial": partial,
        "first": progress.first,
        "failures": progress.failures,
        "recovery_seconds": round(progress.recovery, 3),
        "unresolved": bool(progress.fixing),
        "tool_seconds": {area: round(seconds[area], 3) if calls[area] == elapsed[area] else None for area in AREAS},
        "repeated_reads": repeats["read"],
        "repeated_operations": repeats["operation"],
        "components": {k: len(v) for k, v in components.items()},
        "response_tokens": dict(responses),
        **edits.summary(),
        **(
            {
                "argument_tokens": {
                    "by_area": dict(generated),
                    "largest_by_area": dict(largest),
                    "covered": covered,
                    "events": len(events),
                }
            }
            if covered
            else {}
        ),
    }
