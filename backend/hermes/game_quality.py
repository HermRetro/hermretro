"""Bounded, advisory diagnostics for one chat. The replay verdict never depends on these."""

from __future__ import annotations

import json
from dataclasses import dataclass, field

from ..system import engines
from .play_evidence import Evidence

# A heads-up for edits, never a limit on how the game may use its banks.
LOW_SPACE = 256
ROUTE = 'Batch inputs, e.g. {"inputs":"a:2 -:8 right:20"}. Use route for checkpoints and includeImages:false for state alone.'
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
        inputs = step.get("inputs") or [step]
        if isinstance(inputs, str):
            inputs = [{"buttons": part.split(":")[0].split("+")} for part in inputs.split()]
        for action in inputs:
            for button in action.get("buttons", []):
                if button not in ("-", "start", "select"):
                    return button
    return None


@dataclass
class Review:
    sha: str
    tight: dict
    open_design: bool = False
    steps: int = 0
    suggested: set[str] = field(default_factory=set)
    profile: dict | None = None
    sweeps: int = 0
    probes: int = 0
    misses: int = 0
    unclear: int = 0
    layouts: int = 0
    clipped: int = 0
    overlaps: int = 0

    worst: dict = field(default_factory=dict)
    trial: dict | None = None
    evidence: Evidence = field(default_factory=Evidence)

    def sweep(self, args, data):
        if search := data.get("exploration"):
            self.suggested.add("explore")
            status = search["status"]
            if status == "found" and "recordSearch" not in self.suggested:
                self.suggested.add("recordSearch")
                path = "trialPath" if search.get("trialPath") else "inputs"
                return f"Copy only. Use chromatic_emulator_step with exploration.{path} from this frame while recording for evidence."
            if status == "partial":
                if "targets" not in args.get("explore", {}) and "targets" not in self.suggested:
                    self.suggested.add("targets")
                    return 'Goal not reached. Try intermediate explore.targets like [{"x:i16":[40,48]},{"room":2}] and savePath for reuse.'
                return "Goal not reached. Check the endpoint before using this prefix."
            if status in ("no_path", "diverged"):
                return "No confirmed route in this search. Try different moves, readouts or an intermediate goal."
            return None
        self.evidence.trial(args, data)
        self.sweeps += 1
        if self.sweeps >= 4 and "explore" not in self.suggested:
            self.suggested.add("explore")
            return (
                'Chain inputs in chromatic_emulator_trials with your globals, e.g. '
                'explore:{"targets":[{"x:i16":[40,48]},{"room":2}],"savePath":"gate"}. '
                'Reuse via route or record the returned trialPath live.'
            )
        return None

    def gaps(self, sample):
        if not sample:
            return None
        # A long fade at startup must not hide a later short interruption in gameplay.
        kind = "short" if sample["longestGap"] <= 3 else "long"
        previous = self.worst.get(kind)
        if previous:
            old, new = previous["longestGap"], sample["longestGap"]
            if new < old or (
                new == old and sample["skipped"] * previous["frames"] <= previous["skipped"] * sample["frames"]
            ):
                return None
        self.worst[kind] = sample
        # A longer interruption warrants a new warning, a higher frequency alone belongs in the report.
        if previous and (kind == "long" or previous["longestGap"] == sample["longestGap"]):
            return None
        self.suggested.add("tap")
        if kind == "long":
            if self.open_design:
                return (
                    f'From frame {sample["startFrame"]}, {sample["longestGap"]} frames without joypad(). '
                    "Expected for passive work. Check input sampling only if controls should respond here."
                )
            return (
                f'Copy from frame {sample["startFrame"]}: {sample["longestGap"]} consecutive frames without joypad(). '
                "Ignore intentional transitions. Check gameplay with chromatic_emulator_input_test."
            )
        probe = self.trial or {"profileFrames": 120}
        return (
            f'Copy from frame {sample["startFrame"]}: no joypad() on {sample["skipped"]}/{sample["frames"]} frames '
            f'(longest {sample["longestGap"]}). Check short taps if relevant. From neutral: '
            'chromatic_emulator_input_test ' + json.dumps(probe, separators=(",", ":"))
        )

    def step(self, args, sample=None):
        tip = self.gaps(sample)
        if args.keys() & {"route", "routePath", "savedRoute", "trialPath", "find"}:
            self.suggested.add("route")
        elif "inputs" not in args:
            self.steps += 1
        if tip:
            return tip
        if not self.probes and "tap" not in self.suggested and (button := _button(args)):
            self.suggested.add("tap")
            return (
                'Timing matters? In a busy scene step one neutral frame, then chromatic_emulator_input_test '
                f'{{"button":"{button}","variable":"state"}}. Use your effect global. Or pass {{"profileFrames":120}} alone for input and render gaps.'
            )
        if self.steps >= 3 and "route" not in self.suggested:
            self.suggested.add("route")
            return ROUTE
        return None

    def record(self, tool, data):
        if tool == "emulator_input_test":
            if profile := data.get("profile"):
                self.profile = {k: profile[k] for k in ("frames", "joypad", "vsync") if k in profile}
                self.suggested.add("tap")
                if "missedOffsets" not in data:
                    return None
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

    def layout_hint(self):
        if self.open_design:
            return "For text, optionally check your longest labels with chromatic_emulator_observe layout."
        return LAYOUT

    def summary(self):
        result = self.evidence.summary(timing=self.misses or self.unclear, boxes=self.clipped or self.overlaps)
        if self.tight:
            result["lowBankFreeBytes"] = self.tight
        if self.probes:
            result["input"] = {"tests": self.probes, "missed": self.misses, "inconclusive": self.unclear}
        else:
            result["input"] = "Unmeasured. For timing-sensitive actions try chromatic_emulator_input_test."
        if self.worst:
            result["worstInputGaps"] = self.worst
        if self.profile:
            result["lastProfile"] = self.profile
        if self.layouts:
            result["layout"] = {"samples": self.layouts, "clipped": self.clipped, "overlaps": self.overlaps}
        else:
            result["layout"] = self.layout_hint()
        return result


def _boot(rom):
    path = rom.get("path")
    if not isinstance(path, str) or not path or len(path) > 512:
        return "chromatic_emulator_run with the new romPath"
    return "chromatic_emulator_run " + json.dumps({"romPath": path}, separators=(",", ":"))


def observe(state, tool, args, data, *, response=None):
    """Called under the chat lock. Bind every measurement to its actual ROM, including after a rebuild."""
    if (
        tool == "emulator_inspect"
        and (summary := data.get("scanlineSummary"))
        and summary.get("overLimitScanlines", 0) > 0
    ):
        return (
            f"Sprite peak {summary['peakObjects']}/10 on one scanline. "
            "Check for missing sprites in motion. Count hardware pieces, including offscreen X positions."
        )
    review = state.get("quality")
    chosen = engines.of(state.get("engine"))
    if tool == "project_create" and args.get("template") == "c" and args.get("select"):
        state["firstPlay"] = True
        if chosen.game_plugins:
            start = "README.md and play-routes.json are absent. Write directly if needed. "
            if args.get("foundation") == "bare":
                return (
                    start + 'Edit src/main.c. Create routes like {"idle":[["-:60",{"ready":1}]]}. '
                    "Bare starts without art/, assets/art/ or src/baked/. See engine-authoring references/bare.md for kit:art. "
                    "Tiles pair lo0,hi0,…,lo7,hi7, bit 7 left."
                )
            return (
                start
                + "Keep hr_run(). In assets/art/make.py use `from hermretro import Game` and g.helper for custom C. "
                'Use game_mode, level_id and game_reset instead of reserved mode, stage and reset. Add g.check before g.build(). Run chromatic_rom_build {"convert":true}.'
            )
        if chosen.game_checks:
            if args.get("foundation") == "bare":
                return "Write your own src/main.c. Check the requested behavior with play-routes.json or live play."
            return (
                "Use your own C or any helpers that fit. Optional studio.Game and g.check in assets/art/make.py. "
                "Test the behavior that defines this brief."
            )
        return "Fast first build: try one real mechanic in src/main.c with temporary graphics. Build and test it before expanding."
    if tool == "emulator_run":
        state.pop("firstPlay", None)
    if tool == "c_check" and data.get("success") and data.get("budget"):
        return _space(_tight(data["budget"]))
    if (
        tool == "rom_build"
        and data.get("success") is False
        and data.get("builder") == "gbdk"
        and not state.get("splitTip")
        and any(
            isinstance(row, dict) and row.get("code") == "ROM_BANK_OVERFLOW" for row in data.get("diagnostics") or []
        )
    ):
        state["splitTip"] = True
        return (
            "Move existing blocks with a small scratch/ script via chromatic_project_script. "
            "Split at unique markers to avoid rewriting unchanged code."
        )
    if tool == "rom_build" and data.get("success"):
        sha = (data.get("rom") or {}).get("sha256")
        if not sha or data.get("builder") != "gbdk" or not data.get("budget"):
            state.pop("quality", None)
            return None
        tight = _tight(data["budget"])
        if not review or review.sha != sha:
            # Suggestions belong to the conversation. Measurements belong to one ROM.
            state["quality"] = Review(
                sha, tight, open_design=chosen.open_design, suggested=review.suggested if review else set()
            )
        else:
            review.tight = tight
        warning = _space(tight)
        live = state.get("emulator") or {}
        if chosen.game_plugins and live.get("sha256") and live["sha256"] != sha:
            tip = f"The emulator still has a different ROM. Before live checks use {_boot(data['rom'])}."
            return f"{warning} {tip}" if warning else tip
        if state.pop("firstPlay", None) and data["rom"].get("path") and "quickCheck" not in args:
            if data.get("incremental") and data.get("routeChecks"):
                return warning
            if chosen.game_plugins:
                tip = (
                    f"Boot with {_boot(data['rom'])}. "
                    'Use chromatic_emulator_inspect {"view":"symbols"} for non-static globals, {"view":"screen"} for pixels. '
                    "Try chromatic_emulator_step with route and feedback:true for screen and audio changes."
                )
            elif chosen.open_design:
                tip = 'Check the brief on the ROM with chromatic_emulator_run then chromatic_emulator_step. Idle with inputs:"-:60".'
            else:
                tip = (
                    'Test a mechanic in one call: chromatic_emulator_run with romPath and '
                    'tryInput:{"button":"right","variable":"x:i16"} (use your global). '
                    'Or chromatic_emulator_step for visual play.'
                )
            return f"{warning} {tip}" if warning else tip
        return warning
    trial = data.get("inputCheck") if tool == "emulator_run" else None
    gap = data.get("inputGaps") if tool == "emulator_step" else None
    monitor = data.get("monitor") if tool in ("emulator_step", "emulator_replay") else None
    digest = (monitor or gap or data).get("romSha256")
    if not review and (tool in ("emulator_input_test", "emulator_trials") or trial or gap or monitor) and digest:
        # A resumed chat can test the existing C build before rebuilding.
        review = state["quality"] = Review(digest, {}, open_design=chosen.open_design)
    if review:
        if tool == "emulator_trials" and digest == review.sha:
            return review.sweep(args, data)
        if (state.get("emulator") or {}).get("sha256") == review.sha:
            notice = None
            if monitor and monitor["romSha256"] == review.sha:
                notice = review.evidence.step(monitor["steps"], data)
                if response is not None and args.get("includeImages") is not False:
                    picture = response.get("spriteFrame")
                    if picture and review.evidence.offer_frame(monitor["steps"], picture):
                        response["showSpriteFrame"] = True
                if args.get("detail") != "full":
                    data.pop("monitor")
                if tool == "emulator_replay":
                    return notice
            if tool == "emulator_step":
                sample = None
                if gap and gap.get("romSha256") == review.sha:
                    sample = {k: v for k, v in gap.items() if k != "romSha256"}
                    # Keep one warning and the worst sample, not a copy on every step.
                    data.pop("inputGaps")
                tip = review.step(args, sample)
                return " ".join(filter(None, (notice, tip))) or None
            if (
                tool == "emulator_observe"
                and not args.get("layout")
                and not review.layouts
                and "layout" not in review.suggested
            ):
                review.suggested.add("layout")
                return review.layout_hint()
        if data.get("romSha256") == review.sha:
            probe = trial or (data if tool == "emulator_input_test" else {})
            if probe.get("variable") and probe.get("button") and "missedOffsets" in probe:
                review.trial = {"button": probe["button"], "variable": probe["variable"]}
            if trial and "missedOffsets" in trial:
                return review.record("emulator_input_test", trial)
            return review.record(tool, data)
    return None
