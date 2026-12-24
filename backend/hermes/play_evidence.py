"""Small HermRetro observations for a single ROM. Never substitute copy trials for recorded play."""

from dataclasses import dataclass, field


def _sprite_notice(row):
    parts = [f'Frame {row["frame"]}, line {row["line"]}: {row["peak"]} sprites compete for 10 slots.']
    if slots := row.get("overLineSlots"):
        parts.append(f"OAM {slots[:6]} beyond ten on this line.")
    if objects := row.get("atRisk"):
        first = objects[0]
        parts.append(f'OAM {first["slot"]} tile {first["tile"]} bank {first["bank"]} at ({first["x"]},{first["y"]}).')
    if hidden := row.get("hiddenBlockers"):
        parts.append(f"Hide offscreen OAM {hidden} vertically.")
    parts.append("Check flicker. Put key actors first in OAM or spread effects.")
    return " ".join(parts)


@dataclass
class Evidence:
    frames: int = 0
    overflow: int = 0
    full: int = 0
    excluded: int = 0
    first_risk: dict | None = None
    peak: dict = field(default_factory=dict)
    streak: dict = field(default_factory=dict)
    partial: bool = False
    pacing: dict = field(default_factory=dict)
    trials: dict = field(default_factory=dict)
    warned: set = field(default_factory=set)
    release: dict | None = None
    temporary: int = 0
    route_stops: int = 0
    last_stop: int | None = None

    def _sprites(self, sprites, notices):
        self.frames += sprites["frames"]
        self.partial |= bool(sprites.get("partial"))
        self.overflow += sprites.get("over", 0)
        self.full += sprites.get("full", 0)
        self.excluded += sprites.get("excludedObjects", 0)
        if sprites.get("longestOver", 0) > self.streak.get("longestOver", 0):
            self.streak = {k: sprites[k] for k in ("longestOver", "overStart")}
        if self.first_risk is None and sprites.get("firstRisk"):
            self.first_risk = sprites["firstRisk"]
            notices.append(_sprite_notice(self.first_risk))
            self.warned.add("sprites")
        if sprites["peak"] > self.peak.get("peak", 0):
            keys = ("peak", "frame", "line", "overLineSlots", "hiddenBlockers", "atRisk")
            self.peak = {k: sprites[k] for k in keys if k in sprites}
            if sprites["peak"] > 10 and "sprites" not in self.warned:
                self.warned.add("sprites")
                notices.append(_sprite_notice(sprites))
        if sprites.get("full") and "full" not in self.warned:
            self.warned.add("full")
            notices.append(f'Frame {sprites["firstFull"]}: all 40 OAM slots in vertical range.')

    def offer_frame(self, steps, picture):
        """A state-only step can still be reviewed later through an image-enabled replay."""
        if "picture" in self.warned:
            return False
        for step in steps:
            risk = step["sprites"].get("firstRisk")
            if risk and risk["frame"] == picture.get("frame"):
                self.warned.add("picture")
                return True
        return False

    def _profile(self, step, name, sample, notices):
        first_frame = step["startFrame"] + 1
        totals = self.pacing.setdefault(name, {"frames": 0, "active": 0, "longestGap": 0})
        totals["frames"] += step.get("profileFrames", step["sprites"]["frames"])
        totals["active"] += sample["activeFrames"]
        if sample["longestGap"] > totals["longestGap"]:
            totals["longestGap"] = sample["longestGap"]
            totals["firstGap"] = first_frame + sample["firstGaps"][0]
            totals.pop("longestStart", None)
            if "longestOffset" in sample:
                totals["longestStart"] = first_frame + sample["longestOffset"]
        if name == "vsync" and sample["activeFrames"] and sample["longestGap"] and name not in self.warned:
            self.warned.add(name)
            first = first_frame + sample.get("longestOffset", sample["firstGaps"][0])
            notices.append(f"Copy missed vsync() at frame {first}. Check pacing if unintended.")
        if press := sample.get("firstUnpolled"):
            totals["unpolled"] = totals.get("unpolled", 0) + sample["unpolled"]
            if "firstUnpolled" not in totals:
                frame = first_frame + press["offset"]
                totals["firstUnpolled"] = {"button": press["button"], "frame": frame, "frames": press["frames"]}
                notices.append(
                    f'Copy frame {frame}: no joypad() during {press["button"]} for {press["frames"]}f. '
                    "Check its effect unless polling another way."
                )

    def step(self, steps, data):
        notices = []
        for step in steps:
            self._sprites(step["sprites"], notices)
            for name in ("joypad", "vsync"):
                if sample := step.get(name):
                    self._profile(step, name, sample, notices)
        if data.get("unmet") or (data.get("route") or {}).get("status") == "stopped":
            self.route_stops += 1
            self.last_stop = data.get("frame")
        return " ".join(notices)

    def trial(self, args, data):
        count = len(data["rows"])
        if data.get("temporary"):
            self.temporary += count
            return
        mode = data["boot"]
        checked = data.get("checked", [])
        misses = data.get("failed", {})
        result = self.trials.setdefault(mode, {"cases": 0})
        result["cases"] += count
        for check in checked:
            totals = result.setdefault(check, {"tested": 0, "missed": 0})
            totals["tested"] += count
            totals["missed"] += len(misses.get(check, []))
        if data.get("warningCount"):
            result["warnings"] = result.get("warnings", 0) + data["warningCount"]
            # Compact reports can omit later warnings. Keep one example, never infer coverage.
            for item in data.get("warnings", []):
                if item.get("guard") and "firstDrop" not in result:
                    result["firstDrop"] = {k: item[k] for k in ("guard", "frame", "case", "before", "after")}
                if "hud" in item and "firstHud" not in result:
                    hud = item["hud"]
                    result["firstHud"] = {
                        "case": item["case"],
                        "clipped": hud["clipped"][:1],
                        "overlaps": hud["overlaps"][:1],
                    }
        if mode == "fresh" and "release" in checked:
            self.release = {"expected": args["release"], "cases": count, "missed": len(misses.get("release", []))}

    def follow_up(self, timing, boxes):
        """Prioritize specific questions. An experimental miss can be intentional."""
        if timing or self.pacing.get("joypad", {}).get("unpolled"):
            yield "Compare short and held taps during busy play."
        if self.overflow or boxes or any("firstHud" in r for r in self.trials.values()):
            yield "Review consecutive frames for obscured hazards and HUD readability."
        if any("firstDrop" in r for r in self.trials.values()):
            yield "Check time to react at spawn and after retry."
        if self.route_stops or any(r.get("until", {}).get("missed") for r in self.trials.values()):
            yield "For unexpected stops, test another path and verify escape or restart."
        if any(r.get("expect", {}).get("missed") for k, r in self.trials.items() if k in ("retained", "corrupt")):
            yield "Compare Continue with a fresh boot and check recovery from a bad save."

    def summary(self, *, timing=False, boxes=False):
        if not (self.frames or self.trials or self.temporary or self.partial):
            return {}
        result = {"humanReview": "Check readability, sound and game feel. Copy trials are separate from replay."}
        if checks := list(self.follow_up(timing, boxes)):
            result["followUp"] = checks
        if self.route_stops:
            result["routeStops"] = {"count": self.route_stops, "lastFrame": self.last_stop}
        if self.frames or self.partial:
            result["sprites"] = {
                "frames": self.frames,
                "overLimit": self.overflow,
                "full": self.full,
                "excludedObjects": self.excluded,
                **self.peak,
                **({"firstRisk": self.first_risk} if self.first_risk else {}),
                **self.streak,
            }
            if self.partial:
                result["sprites"]["partial"] = True
            result["copyPacing"] = self.pacing or "Unavailable"
        if self.trials:
            result["copyTrials"] = self.trials
        if self.temporary:
            result["temporaryCases"] = self.temporary
        result["lastReleaseStart"] = (
            self.release or "Unchecked. Try chromatic_emulator_trials with boot:fresh and release."
        )
        return result
