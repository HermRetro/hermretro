"""Compile relative timing windows after actors, tasks and rooms have their final IDs."""

from ..compiler.contract import BUTTONS, number
from .assertions import resolve
from .inputs import frames


def milestones(game, spec, name):
    total = frames(name, spec["inputs"])
    presses = spec["presses"]
    if not isinstance(presses, dict) or set(presses) - BUTTONS:
        raise ValueError(f"{name}: count gameplay presses by button, e.g. presses={{'a': 1}}")
    for button, count in presses.items():
        number(count, 0, total, f"{name} {button} presses")
    if type(spec["screen"]) is not bool:
        raise ValueError(f"{name}: screen must be True or False")
    if len(spec["events"]) > 8 or not (spec["events"] or presses):
        raise ValueError(f"{name}: give up to eight milestones or count gameplay presses")
    fields = set()
    events = []
    earliest = 1
    for i, event in enumerate(spec["events"], 1):
        label = f"{name} milestone {i}"
        if not isinstance(event, (tuple, list)) or len(event) != 3:
            raise ValueError(f"{label}: give (first, last, expected fields)")
        first = number(event[0], 1, total, label + " first frame")
        last = number(event[1], first, total, label + " last frame")
        earliest = max(first, earliest)
        if last < earliest:
            raise ValueError(f"{label}: allow frame {earliest} or later for a separate event")
        earliest += 1
        expect = resolve(game, event[2], label)
        fields.update(expect)
        events.append(dict(first=first, last=last, expect=expect))
    if len(fields) + len(presses) > 12:
        raise ValueError(f"{name}: fit 12 distinct globals, including one per counted button")
    return dict(spec, events=events)
