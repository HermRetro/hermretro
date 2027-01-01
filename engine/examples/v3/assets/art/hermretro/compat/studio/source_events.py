"""Locate source events without expanding prefabs, invoking scripts or copying whole branches."""

from dataclasses import dataclass

from .catalog import string


@dataclass(frozen=True)
class SourceEvent:
    source: str
    path: str
    node: dict

    @property
    def args(self):
        args = self.node.get("args")
        return args if isinstance(args, dict) else {}

    @property
    def uid(self):
        uid = self.node.get("id")
        return uid if isinstance(uid, str) else None


def events(catalog):
    # Visit physical script nodes once. A prefab used in five scenes still
    # owns one script. Legacy projects can put branches inside arguments.
    remaining = 8192

    def walk(source, path, nodes, depth):
        nonlocal remaining
        if depth > 24:
            raise ValueError("Event lookup exceeds 24 nested levels")
        for index, node in enumerate(nodes):
            if not isinstance(node, dict) or not isinstance(node.get("command"), str):
                continue
            remaining -= 1
            if remaining < 0:
                raise ValueError("Event lookup exceeds 8192 source events")
            site = f"{path}[{index}]"
            yield SourceEvent(source, site, node)
            for group in ("children", "args"):
                values = node.get(group)
                if isinstance(values, dict):
                    for key, branch in values.items():
                        if isinstance(branch, list):
                            yield from walk(source, f"{site}.{group}.{key}", branch, depth + 1)

    for kind in ("scene", "actor", "trigger", "actorPrefab", "triggerPrefab", "script"):
        for uid, row in catalog.by_type[kind].items():
            for key, nodes in row.items():
                if (key == "script" or key.endswith("Script")) and isinstance(nodes, list):
                    yield from walk(f"{kind}:{uid}", key, nodes, 0)


def find(catalog, command, source, where):
    command = string(command, "event command").upper()
    if not command.startswith("EVENT_"):
        command = "EVENT_" + command
    result = []
    for item in events(catalog):
        if item.node["command"] != command or source is not None and item.source != source:
            continue
        if all(key in item.args and item.args[key] == value for key, value in where.items()):
            result.append(dict(id=item.uid, source=item.source, path=item.path))
    return result


def patch_events(catalog, patches):
    if not patches:
        return
    found = {}
    for item in events(catalog):
        if item.uid not in patches:
            continue
        if item.uid in found:
            raise ValueError(f"Duplicate event ID {item.uid!r}. Override its owning resource instead.")
        found[item.uid] = item
    for uid, patch in patches.items():
        if uid not in found:
            raise ValueError(f"Missing event reference {uid!r}")
        item = found[uid]
        if not patch.keys() <= item.args.keys():
            raise ValueError(
                f"event:{uid}: patch existing arguments only. Use a resource override to replace a script."
            )
        item.args.update(patch)
        catalog.diag.note(f"Overrode event:{uid} in {item.source} {item.path}: {', '.join(sorted(patch))}.")
