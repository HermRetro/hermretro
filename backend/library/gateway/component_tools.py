"""Short component calls bound to the current HermRetro game and profile."""

import json
from functools import partial

from ... import runs
from ...build import plan_stages
from ...hermes import host
from ...hermes.declare import Tool
from ...hermes.tool_args import tool_error
from ...system import engines
from .. import access, workspace
from ..components.catalog import Catalog, key
from ..components.shipped import SHIPPED
from ..components.project import Project, locked
from . import file_guard

PREFIX = "chromatic_component_"
STRING = {"type": "string"}
ARRAY = {"type": "array", "items": STRING, "maxItems": 16}
NAME = {"name": STRING}


def search(catalog, query="", offset=0):
    if not isinstance(query, str) or type(offset) is not int or offset < 0:
        raise ValueError("Use text and a non-negative offset.")
    words = query.lower().split()
    matches = {}
    for name in [*SHIPPED, *catalog.local_names()]:
        try:
            meta = SHIPPED.get(name) or catalog.get(name)[0]
        except (OSError, ValueError, TypeError, RecursionError):
            # A broken local snapshot must not hide the rest of the library.
            continue
        haystack = f"{name} {meta.description} {meta.use} {meta.keywords}".lower()
        if all(word in haystack for word in words):
            matches[name] = meta.description
    page = list(matches)[offset : offset + 16]
    result = {"matches": {n: matches[n] for n in page}}
    if len(matches) > offset + 16:
        result["next"] = offset + 16
    return result


def inspect(catalog, name):
    meta, files = catalog.get(key(name))
    return {
        "name": name,
        "source": "built-in" if name in SHIPPED else "local",
        "description": meta.description,
        "files": list(files),
        "needs": meta.dependencies,
        "use": meta.use,
        "cost": meta.cost,
    }


def dispatch(action, args, session_id, conversation_id):
    if host.is_child(session_id) or host.is_child(conversation_id):
        raise ValueError("Use the parent HermRetro chat.")
    ids = [value for value in (conversation_id, session_id) if value]
    registry, profile = host.registry(), host.profile_identity()
    scope = access.resolve(registry, profile, ids)
    if scope.engine != engines.HERMRETRO or not scope.components:
        raise ValueError(engines.REFUSAL)
    local = None if runs.destination(ids) else host.data_dir() / "components"
    catalog = Catalog(local)
    if action == "search":
        return search(catalog, **args)
    if action == "inspect":
        return inspect(catalog, **args)
    if not scope.root:
        raise ValueError("Select or create a game first.")
    if action == "save" and local is None:
        raise ValueError("Personal components are unavailable in benchmarks.")

    def authorize(files):
        if access.resolve(registry, profile, ids) != scope:
            raise ValueError("Game selection changed.")
        _, bound = registry.binding_for(profile, ids)
        if reason := plan_stages.refusal(plan_stages.own(bound, profile), PREFIX + action):
            raise ValueError(reason)
        targets = [(str(scope.root / p), action == "remove") for p in files]
        if not all(workspace.allowed(scope.root, scope.engine, p, write=True) for p, _ in targets):
            raise ValueError("Use editable source files in this game.")
        if reason := file_guard.refusal(targets, registry, profile, ids):
            raise ValueError(reason)

    with locked(scope.root):
        game = Project(scope.root, catalog, authorize)
        if action == "list":
            return {"installed": game.listing()}
        if action == "validate":
            return game.preview(args["names"]) if "names" in args else {"issues": game.validate()}
        if action == "add":
            return game.add(args["names"])
        if action == "remove":
            return game.remove(args["name"])
        if action == "save":
            return game.save(**args)
        raise ValueError("Unknown component operation.")


def handle(action, args, session_id=None, conversation_id=None, **_kwargs):
    try:
        result = dispatch(action, args, session_id, conversation_id)
        return json.dumps({"ok": True, **result}, separators=(",", ":"))
    except (OSError, ValueError, TypeError, KeyError, AttributeError, RecursionError) as error:
        return tool_error(str(error), "COMPONENT_REFUSED")


def tool(action, description, fields, required=()):
    schema = {
        "name": PREFIX + action,
        "description": description,
        "parameters": {
            "type": "object",
            "properties": fields,
            "additionalProperties": False,
            "required": list(required),
        },
    }
    return Tool(schema, partial(handle, action))


TOOLS = (
    tool(
        "search",
        "Find optional editable C components. Omit query to browse.",
        {"query": STRING, "offset": {"type": "integer", "minimum": 0}},
    ),
    tool("inspect", "Show files, dependencies, usage and hardware costs.", NAME, ["name"]),
    tool(
        "add",
        "Copy components and dependencies into src/ together. Edit freely. Existing files stay intact.",
        {"names": ARRAY},
        ["names"],
    ),
    tool("list", "Show installed copies and edited or missing files.", {}),
    tool(
        "validate",
        "Check installed files and settings. Pass names to preview additions.",
        {"names": ARRAY},
    ),
    tool("remove", "Remove an unchanged, unused copy. Keeps dependencies.", NAME, ["name"]),
    tool(
        "save",
        "Save reusable src/*.c and .h files locally under a new name. No publishing.",
        {**NAME, "description": {**STRING, "maxLength": 120}, "files": ARRAY, "dependencies": ARRAY},
        ["name", "description", "files"],
    ),
)
