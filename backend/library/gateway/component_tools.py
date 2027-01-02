"""Short component calls bound to the current HermRetro game and profile."""

import json
from functools import partial

from ... import runs
from ...hermes import host
from ...hermes.declare import Tool
from ...hermes.tool_args import tool_error
from ...system import engines
from .. import access, source_files, workspace, write_guard
from ..components.discovery import from_plan, search
from ..components.game_plugins import inspect_plugins, project_action
from ..components.inventory import FOLDERS, inventory
from ..components.packages import Packages
from ..components.project import locked
from ..components.resource_index import lookup

PREFIX = "chromatic_component_"
STRING = {"type": "string"}
ARRAY = {"type": "array", "items": STRING, "maxItems": 16}
EVENTS = {
    "type": "object",
    "description": 'For one new: plugin, e.g. {"charge":["balance:field","price:u8"]}.',
    "additionalProperties": {"type": "array", "items": STRING},
}
NAME = {"name": STRING}
OFFSET = {"type": "integer", "minimum": 0}
INVENTORY = {
    "type": "object",
    "additionalProperties": False,
    "properties": {
        "folder": {"type": "string", "enum": [*FOLDERS, "game"]},
        "query": STRING,
        "references": {"type": "boolean"},
        "offset": OFFSET,
        "revision": STRING,
    },
}


def dispatch(action, args, session_id, conversation_id):
    if host.is_child(session_id) or host.is_child(conversation_id):
        raise ValueError("Use the parent HermRetro chat.")
    ids = [value for value in (conversation_id, session_id) if value]
    registry, profile = host.registry(), host.profile_identity()
    scope = access.resolve(registry, profile, ids)
    if "component_search" not in engines.of(scope.engine).tools or not scope.components:
        raise ValueError(engines.REFUSAL)
    local = None if runs.destination(ids) else host.data_dir() / "components"
    listing = action == "list" and "inventory" in args
    if listing and not isinstance(args["inventory"], dict):
        raise ValueError("Use inventory with a query or folder.")
    resources = listing and args["inventory"].get("folder") == "game"
    if scope.root:
        descriptor = json.loads(source_files.read(scope.root / "gbdk.json", 65536))
        if not isinstance(descriptor, dict) or descriptor.get("hermretro") != engines.of(scope.engine).runtime_version:
            raise ValueError("Select a matching HermRetro Engine project first.")
        if descriptor.get("converterVersion") == 2:
            raise ValueError("This project uses a retired converter.")
    if "events" in args:
        if action not in ("add", "validate") or "names" not in args:
            raise ValueError("Use events with one new: plugin in a composed HermRetro Engine game.")
        if args["events"] is None:
            raise ValueError('Declare events by name, e.g. {"charge":["balance:field","price:u8"]}.')
    catalog = Packages(scope.root, local)
    if action == "search" and "plan" not in args:
        return search(catalog, **args)
    if action == "inspect":
        return inspect_plugins(catalog, args)
    if not scope.root:
        raise ValueError("Select or create a game first.")
    if action == "save" and local is None:
        raise ValueError("Personal components are unavailable in benchmarks.")

    def authorize(files, *, removed=()):
        if access.resolve(registry, profile, ids) != scope:
            raise ValueError("Game selection changed.")
        targets = [(str(scope.root / p), action == "remove" or p in removed) for p in files]
        if not all(workspace.allowed(scope.root, scope.engine, p, write=True) for p, _ in targets):
            raise ValueError("Use editable source files in this game.")
        if reason := write_guard.refusal(targets, registry, profile, ids):
            raise ValueError(reason)

    with locked(scope.root):
        if resources:
            return lookup(scope.root, **args["inventory"])
        if listing:
            return inventory(scope.root, **args["inventory"])
        if action == "search":
            return from_plan(catalog, **args)
        return project_action(catalog, action, args, authorize)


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


# Registration accepts the union of project formats. Each chat advertises its
# own format, and dispatch checks it against the selected game before writing.
TOOLS = (
    tool(
        "search",
        "Rank by mechanic or plan:true for saved brief. namesOnly for short lists. Pass next as offset.",
        {
            "query": STRING,
            "namesOnly": {"type": "boolean"},
            "offset": OFFSET,
            "limit": {"type": "integer", "minimum": 1, "maximum": 64, "description": "Cap this page of results."},
            "plan": {"type": "boolean"},
        },
    ),
    tool("inspect", "Use name for details or names for batch usage and costs.", {**NAME, "names": ARRAY}),
    tool(
        "add",
        "Copy components and dependencies into src/ or art/. Edit freely. Existing files stay intact.",
        {"names": ARRAY, "events": EVENTS},
        ["names"],
    ),
    tool(
        "list",
        "List copies. inventory:{} finds resources by path or source text. references shows includes.",
        {"inventory": INVENTORY},
    ),
    tool(
        "validate",
        "Check installed files and settings. Pass names to preview additions.",
        {"names": ARRAY, "events": EVENTS},
    ),
    tool("remove", "Remove an unchanged, unused copy. Keeps dependencies.", NAME, ["name"]),
    tool(
        "save",
        "Save reusable src/*.c and .h files locally under a new name. No publishing.",
        {**NAME, "description": {**STRING, "maxLength": 120}, "files": ARRAY, "dependencies": ARRAY},
        ["name"],
    ),
)
