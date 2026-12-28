"""Observe the first transition into each requested state on a private replay."""

from .protocol import RequestValidationError, bounded_integer
from .watch import png_sample

BUTTONS = {"right", "left", "up", "down", "a", "b", "select", "start"}


def validate(spec, probes, total):
    if not isinstance(spec, dict) or set(spec) != {"events", "screen", "presses"}:
        raise RequestValidationError("Invalid milestone options")
    events, presses = spec["events"], spec["presses"]
    if not isinstance(events, list) or len(events) > 8 or not (events or presses):
        raise RequestValidationError("Use up to eight events or count presses")
    if type(spec["screen"]) is not bool or not isinstance(presses, dict) or set(presses) - BUTTONS:
        raise RequestValidationError("Invalid milestone capture or buttons")
    seen = set()
    for button, counter in presses.items():
        if not isinstance(counter, dict) or set(counter) != {"index", "want"}:
            raise RequestValidationError("Invalid milestone counter")
        bounded_integer(counter["want"], button, 0, total)
        index = bounded_integer(counter["index"], button, 0, len(probes) - 1)
        if index in seen or probes[index]["length"] != 1 or probes[index]["signed"]:
            raise RequestValidationError("Use a distinct unsigned byte per button")
        seen.add(index)
    earliest = 1
    for event in events:
        if not isinstance(event, dict) or set(event) != {"first", "last", "values"}:
            raise RequestValidationError("Invalid milestone")
        first = bounded_integer(event["first"], "first", 1, total)
        earliest = max(first, earliest)
        bounded_integer(event["last"], "last", earliest, total)
        earliest += 1
        values = event["values"]
        if not isinstance(values, list) or len(values) != len(probes) or not any(v is not None for v in values):
            raise RequestValidationError("Specify expected values by probe")
        for value, probe in zip(values, probes, strict=True):
            if value is not None:
                limit = 1 << (probe["length"] * 8 - int(probe["signed"]))
                bounded_integer(value, "milestone value", -limit if probe["signed"] else 0, limit - 1)


def matches(pattern, values):
    return all(n is None or n == actual for n, actual in zip(pattern, values, strict=True))


class Milestones:
    def __init__(self, spec, previous, start, total):
        self.events = spec["events"]
        self.start = start
        self.total = total
        self.spec = spec
        self.counts = dict.fromkeys(spec["presses"], 0)
        self.reached = []
        self.error = None
        self.previous = previous

    def transition(self, previous, current, offset):
        index = len(self.reached)
        if index == len(self.events):
            return None
        # Repeated conditions refer to successive edges. Do not award the
        # same edge twice or mistake a later repetition for a skipped event.
        seen = set()
        for i in range(index, len(self.events)):
            event = self.events[i]
            pattern = tuple(event["values"])
            if pattern in seen:
                continue
            seen.add(pattern)
            if not matches(pattern, current) or matches(pattern, previous):
                continue
            if i > index:
                reason = "order" if len(self.reached) == index else "simultaneous"
                return dict(reason=reason, index=i, offset=offset)
            if offset < event["first"]:
                return dict(reason="early", index=i, offset=offset)
            self.reached.append(offset)
        if len(self.reached) == index and offset >= self.events[index]["last"]:
            return dict(reason="missing", index=index, offset=offset)
        return None

    def presses(self, previous, current, offset):
        for button, counter in self.spec["presses"].items():
            index = counter["index"]
            self.counts[button] += (current[index] - previous[index]) & 0xff
        for button, count in self.counts.items():
            wanted = self.spec["presses"][button]["want"]
            if count > wanted or (offset == self.total and count != wanted):
                return dict(button=button, offset=offset)
        return None

    def sample(self, game, previous, current, frame):
        offset = frame - self.start
        self.error = self.transition(previous, current, offset)
        if self.counts:
            error = self.presses(previous, current, offset)
            self.error = self.error or error
        if self.previous is not None and not self.error:
            self.previous = game.screen.image.copy()
        return self.error is not None

    def result(self, game, frame):
        result = dict(reached=self.reached)
        if self.counts:
            result["presses"] = self.counts
        if self.error:
            result["error"] = self.error
            if self.previous is not None:
                result["samples"] = [
                    dict(frame=frame - 1, **png_sample(self.previous)),
                    dict(frame=frame, **png_sample(game.screen.image)),
                ]
        return result
