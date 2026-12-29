"""Read one topic from the game's last conversion. Never import or evaluate game examples."""

import json
import re
from functools import cached_property

from .. import source_files
from . import studio_names
from .shipped import Component

INDEX = "src/baked/index.json"
GUIDES = (
    "api:game",
    "api:art",
    "api:checks",
    "api:maps",
    "api:device",
    "api:gbvm",
    "api:events",
    "api:studio",
    "api:controller",
)
DECLARATION = re.compile(r"\s*(\w+\s+\w+\s*\([^(){};]{0,240}\))\s*(?:BANKED|NONBANKED)?\s*;")


def _read(root):
    try:
        data = json.loads(source_files.read(root / INDEX, 2 << 20))
        if isinstance(data, dict) and data.get("version") == 3:
            return data
    except (OSError, ValueError, RecursionError):
        pass
    return {}


def _small(value):
    return value if isinstance(value, dict) and len(json.dumps(value)) <= 4096 else {}


def declarations(name, files, meta):
    """Offer short public function declarations only, without macro or include expansion."""
    api = meta.get("exports")
    if not api:
        return []
    header = files["src/" + api][:8192].decode(errors="replace")
    prefix = "hrp_" + name.replace(".", "__") + "_"
    lines = re.sub(r"\bHR\(\s*(\w+)\s*\)", prefix + r"\1", header).splitlines()
    return [match[1] for line in lines if (match := DECLARATION.fullmatch(line))][:12]


def _search_terms(topic):
    """Match calls, named settings and enum choices without indexing explanatory prose."""
    words = []
    for group in topic.values():
        if isinstance(group, (list, dict)):
            words.extend(word for word in group if isinstance(word, str))
    return " ".join(words)


def _movement_ranges(info):
    """Read both the original two-value bounds and packed [min, max, default] rows."""
    ranges, defaults = info.get("ranges"), info.get("defaults")
    if not isinstance(ranges, dict) or not isinstance(defaults, dict):
        return info
    bounds, values = {}, defaults.copy()
    for name, row in ranges.items():
        if not isinstance(row, list) or len(row) not in (2, 3) or any(type(n) is not int for n in row):
            return {}
        if len(row) == 3:
            if name in values:
                return {}
            values[name] = row[2]
        bounds[name] = row[:2]
    return _small({**info, "ranges": bounds, "defaults": values})


class Guidance:
    def __init__(self, project, template):
        data = _read(project) if project else {}
        self.project = isinstance(data.get("manual"), dict)
        if not self.project:
            data = _read(template)
        self.manual = data.get("manual", {})
        self.studio_events = data.get("studioEvents")
        options = data.get("callOptions")
        self.call_options = options if isinstance(options, dict) else {}
        profile = data.get("profile")
        costs = profile.get("systems") if isinstance(profile, dict) else None
        self.costs = costs if self.project and isinstance(costs, dict) else {}

    def _entry(self, name):
        info = _small(self.manual.get(name))
        calls = info.get("calls")
        if not (isinstance(calls, list) and calls and all(isinstance(s, str) for s in calls)):
            return {}
        return info

    def topic(self, name):
        info = self._entry(name)
        if name == "motion":
            info = _movement_ranges(info)
        calls = info.get("calls", [])
        if not info.get("shared") and all("(" in call for call in calls):
            return info
        # Newer indexes share declarations across topics. Resolve only
        # complete declarations from this index, never chains or imports.
        if len(calls) > 64:
            return {}
        expanded = [call if "(" in call else self.signatures.get("api:" + call) for call in calls]
        if not all(expanded):
            return {}
        result = {**info, "calls": expanded}
        shared = result.pop("shared", {})
        if not isinstance(shared, dict) or len(shared) > 8:
            return {}
        for key, owner in shared.items():
            if key in result or not isinstance(owner, str):
                return {}
            if owner.startswith("call:"):
                choices = self.call_options.get(owner.removeprefix("call:"))
            else:
                choices = self._entry(owner).get(key)
            if not isinstance(choices, list) or not all(isinstance(value, str) for value in choices):
                return {}
            result[key] = choices
        return _small(result)

    def event(self, query):
        """Look up a Studio ID or explicit title in the selected conversion."""
        command = studio_names.command(query)
        if not command or not isinstance(self.studio_events, list):
            return None
        for raw in self.studio_events[:128]:
            row = _small(raw)
            commands = row.get("commands")
            if not isinstance(commands, list) or command not in commands:
                continue
            route = row.get("route")
            verify = row.get("verify")
            target = row.get("inspect")
            if (
                route in ("import", "port")
                and isinstance(verify, str)
                and 0 < len(verify) <= 200
                and isinstance(target, str)
                and (target in self.manual or target in self.signatures)
                and re.fullmatch(r"(?:api:)?[a-zA-Z0-9_.]{1,80}", target)
            ):
                return dict(command=command, route=route, inspect=target, verify=verify)
        return None

    def summaries(self):
        for key in GUIDES:
            info = self.topic(key)
            if isinstance(label := info.get("description"), str):
                yield key, Component(label[:128], "", "", keywords=_search_terms(info))

    def keywords(self, meta):
        settings = meta.get("settings", {})
        words = [*meta.get("keywords", []), *meta.get("provides", []), *settings, *meta.get("events", {})]
        for setting in settings.values():
            if setting.get("type") == "enum":
                words.extend(setting["values"])
        words.append(_search_terms(self.topic(meta["id"])))
        return " ".join(words)

    @cached_property
    def signatures(self):
        """Index the exported calls once per request, including those from an older conversion."""
        signatures = {}
        for key in self.manual:
            for signature in self._entry(key).get("calls", []):
                name, opening, _ = signature.partition("(")
                if opening and name:
                    signatures.setdefault("api:" + name, signature)
        return signatures

    @property
    def source(self):
        return "conversion" if self.project else "template"

    def exact(self, query):
        """Recognize an exported method, including a trailing empty argument list."""
        path = query.removesuffix("()")
        if path in GUIDES:
            return None
        if not re.fullmatch(r"(?:api:)?[a-z_][a-z0-9_.]{0,95}", path):
            return None
        if not path.startswith("api:") and "." not in path and path != "studioproject":
            return None
        key = "api:" + path.removeprefix("api:")
        for name, signature in self.signatures.items():
            if name.casefold() == key and len(signature) <= 512:
                return name, signature
        return None

    def _hint(self, name):
        method = name.removeprefix("api:").split("(")[0].split(".")[-1]
        if method.isidentifier():
            matches = [key for key in self.signatures if key.endswith("." + method)]
            if matches:
                return "Try " + " or ".join(matches[:3]) + "."
        return f"Choose from {', '.join(GUIDES)}."

    def _unknown(self, name):
        return ValueError(f"Unknown call or guide {name}. {self._hint(name)}")

    def methods(self, names, *, required):
        result = {"source": self.source, "calls": [self.signatures[key] for key in names if key in self.signatures]}
        if required and not result["calls"]:
            raise self._unknown(names[0])
        missing = {key: self._hint(key) for key in names if key not in self.signatures}
        if missing:
            result["not_found"] = missing
        return result

    def _movement(self, name, info):
        """Keep the controller overview small. Exact calls expose every tuning value."""
        motion = self.topic("motion")
        if not motion or not all(key in self.signatures for key in ("api:actor.movement", "api:actor.ability")):
            return info
        defaults = motion.get("defaults")
        abilities = motion.get("ability")
        ranges = motion.get("ranges")
        if not all(isinstance(value, dict) for value in (defaults, abilities, ranges)):
            return info
        if name == "motion":
            inspect = ["api:actor.movement", "api:actor.ability"]
            if self.topic("api:controller"):
                inspect.append("api:controller")
            return {
                **info,
                "defaults": {k: v for k, v in defaults.items() if k not in ranges and not isinstance(v, bool)},
                "ability": list(abilities),
                "inspect": inspect,
            }
        if name == "api:actor.ability":
            return {**info, "ability": abilities}
        keys = info.get("keywords", [])
        if name == "api:actor.movement" and keys and set(keys) == defaults.keys():
            return {"calls": info["calls"], "defaults": defaults}
        if name == "api:g.player" and len(keys) > 40 and defaults.keys() <= set(keys):
            common = {"speed", "jump_height", "time_to_apex", "coyote_frames", "jump_buffer", "gravity", "directions"}
            return {
                **info,
                "keywords": [key for key in keys if key not in defaults or key in common],
                "also": "api:actor.movement",
            }
        return info

    def inspect(self, name, *, short):
        if name.startswith("studio:"):
            if info := self.event(name):
                return {"source": self.source, "guide": info}
            raise ValueError("No such event in this game's Studio index. Check the ID or inspect api:studio.")
        info = self.topic(name)
        if not info:
            if name not in self.signatures:
                raise self._unknown(name)
            info = {"calls": [self.signatures[name]]}
            # Older games have no forwarded-argument index. Honor the selected
            # project's exact API and never fill gaps from a newer template.
            keys = self.call_options.get(name.removeprefix("api:"))
            if (
                isinstance(keys, list)
                and 0 < len(keys) <= 64
                and all(isinstance(key, str) and len(key) <= 64 and key.isidentifier() for key in keys)
            ):
                info["keywords"] = keys
        if short:
            compact = {"calls": info["calls"][:3]}
            if example := info.get("example"):
                compact["example"] = example
            info = compact
        elif name in ("api:g.player", "api:actor.movement", "api:actor.ability"):
            info = self._movement(name, info)
        return {"source": self.source, "guide": info}

    def detail(self, meta, *, short):
        name = meta["id"]
        info = self.topic(name)
        if short:
            result = {
                k: meta[k]
                for k in ("example", "cost", "requires", "exclusive", "replay", "data", "events")
                if meta.get(k)
            }
            if not result.get("example"):
                result["example"] = f"g.use('{name}')"
        else:
            # Aliases improve ranking but add no instructions for the chosen mechanic.
            result = {key: value for key, value in meta.items() if key != "keywords"}
            if info:
                result["guide"] = self._movement(name, info) if name == "motion" else info
        if cost := _small(self.costs.get(name)):
            result["lastEstimate"] = cost
        return result
