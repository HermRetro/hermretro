"""Short component calls bound to the current HermRetro game and profile."""

import json
from functools import partial

from ... import runs
from ...build import plan_stages
from ...hermes import host
from ...hermes.declare import Tool
from ...hermes.tool_args import tool_error
from ...system import engines
from .. import access, source_files, workspace
from ..components.game_plugins import inspect_plugins, project_action
from ..components.packages import Packages
from ..components.catalog import Catalog, key, names
from ..components.inventory import FOLDERS, inventory
from ..components.resource_index import lookup
from ..components.discovery import from_plan, search
from ..components.shipped import SHIPPED
from ..components.project import Project, locked
from .. import write_guard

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


def inspect_many(catalog, args):
    if "names" not in args:
        return inspect(catalog, **args)
    if "name" in args:
        raise ValueError("Choose name or names.")
    helpers = {}
    for name in names(args["names"]):
        meta, _ = catalog.get(name)
        row = {"use": meta.use, "cost": meta.cost}
        if meta.dependencies:
            row["needs"] = meta.dependencies
        helpers[name] = row
    return {"helpers": helpers}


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
    plugins = engines.of(scope.engine).game_plugins and (not listing or resources)
    if plugins and scope.root:
        descriptor = json.loads(source_files.read(scope.root / "gbdk.json", 65536))
        if not isinstance(descriptor, dict) or descriptor.get("hermretro") != engines.of(scope.engine).runtime_version:
            raise ValueError("Select a matching V3 project first.")
        if descriptor.get("converterVersion") == 2:
            # A migrated copy still owns its V2 C API. Offer helpers it can
            # actually compile instead of installing inactive V3 packages.
            if action == "save":
                raise ValueError(
                    "This copy uses the V2 converter. Keep custom C in src/ or save a V3 plugin from a composed game."
                )
            plugins = False
    if "events" in args:
        if not plugins or action not in ("add", "validate") or "names" not in args:
            raise ValueError("Use events with one new: plugin in a composed V3 game.")
        if args["events"] is None:
            raise ValueError('Declare events by name, e.g. {"charge":["balance:field","price:u8"]}.')
    catalog = Packages(scope.root, local) if plugins else Catalog(local)
    if action == "search" and "plan" not in args:
        return search(catalog, **args)
    if action == "inspect":
        return inspect_plugins(catalog, args) if plugins else inspect_many(catalog, args)
    if not scope.root:
        raise ValueError("Select or create a game first.")
    if action == "save" and local is None:
        raise ValueError("Personal components are unavailable in benchmarks.")

    def authorize(files, *, removed=()):
        if access.resolve(registry, profile, ids) != scope:
            raise ValueError("Game selection changed.")
        _, bound = registry.binding_for(profile, ids)
        if reason := plan_stages.refusal(plan_stages.own(bound, profile), PREFIX + action):
            raise ValueError(reason)
        targets = [(str(scope.root / p), action == "remove" or p in removed) for p in files]
        if not all(workspace.allowed(scope.root, scope.engine, p, write=True) for p, _ in targets):
            raise ValueError("Use editable source files in this game.")
        if reason := write_guard.refusal(targets, registry, profile, ids):
            raise ValueError(reason)

    with locked(scope.root):
        if resources:
            if not plugins:
                raise ValueError("Select a composed V3 game for its resource index.")
            return lookup(scope.root, **args["inventory"])
        if plugins and action != "search":
            return project_action(catalog, action, args, authorize)
        game = Project(scope.root, catalog, authorize)
        if action == "search":
            return from_plan(game, **args)
        if action == "list" and "inventory" in args:
            return inventory(game, **args["inventory"])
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
