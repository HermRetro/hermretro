"""Frame-level measurements on a private trial. Return aggregates, never a RAM trace."""

from collections import deque

from .protocol import RequestValidationError, bounded_integer

ROLES = {
    "x", "y", "cx", "cy", "health", "checkpoint", "ground", "alert", "event",
    "attack", "late", "overflow",
}


def validate(value, count):
    if not isinstance(value, dict) or set(value) != {"signals", "landing"}:
        raise RequestValidationError("Use signals and landing for measurements")
    signals = value["signals"]
    if not isinstance(signals, dict) or not signals or set(signals) - ROLES:
        raise RequestValidationError("Invalid measurement roles")
    for key, index in signals.items():
        bounded_integer(index, key, 0, count - 1)
    edges = value["landing"]
    if edges is not None:
        if not isinstance(edges, list) or len(edges) != 2 or not {"ground", "x"} <= signals.keys():
            raise RequestValidationError("A landing interval needs x and ground")
        low = bounded_integer(edges[0], "left edge", -32768, 32767)
        bounded_integer(edges[1], "right edge", low, 32767)


class Measurements:
    """One sample per displayed frame. Gaps include the start and tail of the trial."""

    def __init__(self, options, first, start):
        self.signals = options["signals"]
        self.edges = options["landing"]
        self.start = start
        self.last = self.read(first)
        self.result = {}
        self.last_at = {}
        self.attention = start if self.last.get("alert") else None
        self.damage = deque()
        self.outside = 0
        self.min_margin = None
        self.late = 0
        if self.last.get("overflow"):
            self.result["firstOverflow"] = start

    def read(self, values):
        return {key: values[index] for key, index in self.signals.items()}

    def mark(self, key, frame):
        row = self.result.setdefault(key, {"first": frame, "count": 0})
        row["count"] += 1
        if key in self.last_at:
            delta = frame - self.last_at[key]
            row["shortestGap"] = min(delta, row.get("shortestGap", delta))
        row["longestGap"] = max(frame - self.last_at.get(key, self.start), row.get("longestGap", 0))
        self.last_at[key] = frame

    def position(self, now, frame):
        if {"x", "y", "cx", "cy"} <= now.keys():
            x = now["x"] - now["cx"]
            y = now["y"] - now["cy"]
            if not (0 <= x < 160 and 0 <= y < 144):
                self.outside += 1
                self.result.setdefault("firstOutside", frame)
        if now.get("ground") and not self.last["ground"]:
            self.mark("landings", frame)
            if self.edges:
                margin = min(now["x"] - self.edges[0], self.edges[1] - now["x"])
                if self.min_margin is None or margin < self.min_margin:
                    self.min_margin = margin
                    self.result["tightestLanding"] = {"frame": frame, "x": now["x"], "margin": margin}

    def combat(self, now, frame):
        if now.get("alert") and not self.last["alert"]:
            self.attention = frame
        if "alert" in now and not now["alert"] and not self.last["alert"]:
            self.attention = None
        if now.get("health", 0) < self.last.get("health", 0):
            self.mark("damage", frame)
            self.damage.append(frame)
            while self.damage[0] <= frame - 60:
                self.damage.popleft()
            peak = self.result.get("worst60", {})
            if len(self.damage) > peak.get("hits", 0):
                self.result["worst60"] = {"from": self.damage[0], "hits": len(self.damage)}
        if "attack" in now:
            fired = now["attack"] and not self.last["attack"]
        else:
            fired = self.last_at.get("damage") == frame
        if fired and self.attention is not None:
            delta = frame - self.attention
            if delta < self.result.get("reaction", {}).get("frames", delta + 1):
                self.result["reaction"] = {"from": self.attention, "frames": delta}
            self.attention = None

    def sample(self, values, frame):
        now = self.read(values)
        self.position(now, frame)
        self.combat(now, frame)
        for role in ("event", "checkpoint"):
            if now.get(role) != self.last.get(role):
                self.mark(role, frame)
        if now.get("overflow"):
            self.result.setdefault("firstOverflow", frame)
        if "late" in now:
            skipped = (now["late"] - self.last["late"]) & 0xFFFF
            if skipped:
                self.late += skipped
                self.result.setdefault("firstLate", frame)
        self.last = now

    def finish(self, frame):
        for key in ("checkpoint", "event"):
            if key in self.signals:
                row = self.result.setdefault(key, {"count": 0})
                row["longestGap"] = max(frame - self.last_at.get(key, self.start), row.get("longestGap", 0))
        if "late" in self.signals:
            self.result["late"] = self.late
        if self.outside:
            self.result["outsideFrames"] = self.outside
        return self.result
