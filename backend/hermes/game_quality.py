"""Bounded, advisory C diagnostics for one chat. The replay verdict never depends on these."""

from __future__ import annotations

from dataclasses import dataclass, field

# A heads-up for edits, never a limit on how the game may use its banks.
LOW_SPACE = 256
ROUTE = (
    'Batch state checks, e.g. {"route":[{"inputs":[{"buttons":["a"],"frames":2},{"buttons":[],"frames":8}]}],'
    '"includeImages":false}. Record once and bind checks for replay.'
)
LAYOUT = (
    'Inspect longest labels on screen. Optional chromatic_emulator_observe {"layout":[{"x":8,"y":0,"text":"SCORE"}]}.'
)


def _tight(budget):
    if "banks" in budget:
        banks = budget["banks"]
    else:
        banks = [{"bank": 0, "remaining": budget["fixedRemaining"]}]
        if other := budget.get("tightestSwitchable"):
            banks.append(other)
    return {str(b["bank"]): b["remaining"] for b in banks if b["remaining"] <= LOW_SPACE}


def _space(tight):
    if tight:
        return (
            "Low ROM space. "
            + ", ".join(f"Bank {i} has {n} B free" for i, n in list(tight.items())[:2])
            + ". Check placement before adding data."
        )
    return None


def _button(args):
    for step in args.get("route") or [args]:
        for action in step.get("inputs") or [step]:
            for button in action.get("buttons", []):
                if button not in ("start", "select"):
                    return button
    return None


@dataclass
class Review:
    sha: str
    tight: dict
    steps: int = 0
    suggested: set[str] = field(default_factory=set)
    probes: int = 0
    misses: int = 0
    unclear: int = 0
    layouts: int = 0
    clipped: int = 0
    overlaps: int = 0

    def step(self, args):
        if "route" in args:
            self.suggested.add("route")
        elif "inputs" not in args:
            self.steps += 1
        if not self.probes and "tap" not in self.suggested and (button := _button(args)):
            self.suggested.add("tap")
            return (
                'Timing matters? In a busy scene step one neutral frame, then chromatic_emulator_input_test '
                f'{{"button":"{button}","variable":"state"}}. Use your effect global. No live advance.'
            )
        if self.steps >= 3 and "route" not in self.suggested:
            self.suggested.add("route")
            return ROUTE
        return None

    def record(self, tool, data):
        if tool == "emulator_input_test":
            self.probes += 1
            self.misses += len(data["missedOffsets"])
            self.unclear += len(data.get("inconclusiveOffsets", []))
            if data["missedOffsets"] and data["hold"] == 1 and "hold" not in self.suggested:
                self.suggested.add("hold")
                return "Compare hold:2 at this frame. Check input sampling under load."
        elif tool == "emulator_observe" and (layout := data.get("layout")):
            self.layouts += 1
            self.clipped += len(layout["clipped"])
            self.overlaps += len(layout["overlaps"])
        return None

    def summary(self):
        result = {}
        if self.tight:
            result["lowBankFreeBytes"] = self.tight
        if self.probes:
            result["input"] = {"tests": self.probes, "missed": self.misses, "inconclusive": self.unclear}
        else:
            result["input"] = "Unmeasured. For timing-sensitive actions try chromatic_emulator_input_test."
        if self.layouts:
            result["layout"] = {"samples": self.layouts, "clipped": self.clipped, "overlaps": self.overlaps}
        else:
            result["layout"] = LAYOUT
        return result


def observe(state, tool, args, data):
    """Called under the chat lock. Bind every measurement to its actual ROM, including after a rebuild."""
    review = state.get("quality")
    if tool == "c_check" and data.get("success") and data.get("budget"):
        return _space(_tight(data["budget"]))
    if tool == "rom_build" and data.get("success"):
        sha = (data.get("rom") or {}).get("sha256")
        if not sha or data.get("builder") != "gbdk" or not data.get("budget"):
            state.pop("quality", None)
            return None
        tight = _tight(data["budget"])
        if not review or review.sha != sha:
            # Suggestions belong to the conversation. Measurements belong to one ROM.
            state["quality"] = Review(sha, tight, suggested=review.suggested if review else set())
        else:
            review.tight = tight
        return _space(tight)
    if not review and tool == "emulator_input_test" and data.get("romSha256"):
        # A resumed chat can test the existing C build before rebuilding.
        review = state["quality"] = Review(data["romSha256"], {})
    if review:
        if (state.get("emulator") or {}).get("sha256") == review.sha:
            if tool == "emulator_step":
                return review.step(args)
            if (
                tool == "emulator_observe"
                and not args.get("layout")
                and not review.layouts
                and "layout" not in review.suggested
            ):
                review.suggested.add("layout")
                return LAYOUT
        if data.get("romSha256") == review.sha:
            return review.record(tool, data)
    return None
