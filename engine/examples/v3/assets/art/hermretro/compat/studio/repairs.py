"""Explicit, in-memory repairs for malformed distributed projects. Never edit source resources."""

NAMES = {
    "branches": "Use truePath and falsePath as Studio event branches.",
    "comparators": "Read value when EVENT_IF_VALUE is missing comparator.",
    "quantize": "Reduce overfull automatic color backgrounds with the V3 tile palette converter.",
    "stationary": "Disable steering in scenes where every cell is solid.",
}


class Repairs:
    def __init__(self, requested, diagnostics):
        if not isinstance(requested, (list, tuple, set, frozenset)) or not all(
            isinstance(key, str) and key in NAMES for key in requested
        ):
            raise ValueError(f"Choose repairs from {', '.join(NAMES)}")
        self.allowed = frozenset(requested)
        self.diag = diagnostics

    def apply(self, key, path):
        if key not in self.allowed:
            self.diag.suggested_repairs.add(key)
            return False
        row = self.diag.repairs.setdefault(key, dict(count=0, first=path))
        row["count"] += 1
        self.diag.note(NAMES[key])
        return True

    def event(self, site, cmd, args, children, allowed):
        result = dict(children)
        for key in sorted(allowed):
            if key not in args:
                continue
            if result.get(key) and args[key] and result[key] != args[key]:
                raise ValueError(f"{cmd}: conflicting {key} branches in args and children")
            if not result.get(key):
                result[key] = args[key]
        aliases = {}
        for key in ("true", "false"):
            alias = key + "Path"
            for body in (args.get(alias), result.pop(alias, None)):
                if not body:
                    continue
                if key not in allowed or not isinstance(body, list):
                    raise ValueError(f"{cmd}: unexpected {alias} branch")
                if result.get(key) or key in aliases:
                    raise ValueError(f"{cmd}: conflicting {key} and {alias} branches. Choose one explicitly.")
                aliases[key] = body
        extra = [key for key, body in result.items() if key not in allowed and body]
        if extra:
            raise ValueError(f"{cmd}: unrecognized event branches {extra}")
        if (
            cmd == "EVENT_IF_VALUE"
            and "value" in args
            and "comparator" not in args
            and self.apply("comparators", site.path)
        ):
            args = {**args, "comparator": args["value"]}
        for key, body in aliases.items():
            if not self.apply("branches", site.path):
                raise ValueError(
                    f"{cmd}: move {key}Path to {key} or enable the branches repair on a matching condition"
                )
            result[key] = body
        return args, result
