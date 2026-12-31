"""The pinned engine tool contracts as Hermes tool schemas.

Names gain a `chromatic_` prefix because the originals (`device`, `setup`, `play`, `flash`) are too generic for a
shared registry. Local `$ref`s are inlined and `$schema` is dropped, because provider tool-schema validators differ in
what they accept.
"""

from __future__ import annotations

import copy
import json
import os
import re
from functools import lru_cache

from ..system import paths

PREFIX = "chromatic_"
TOOLSET = "chromatic"


def _resolve(node, root, depth=0):
    if depth > 32:
        raise ValueError("Schema reference cycle")
    if isinstance(node, dict):
        ref = node.get("$ref")
        if isinstance(ref, str):
            if not ref.startswith("#/"):
                raise ValueError(f"Unsupported schema reference: {ref}")
            target = root
            for part in ref[2:].split("/"):
                part = part.replace("~1", "/").replace("~0", "~")
                target = target[int(part)] if isinstance(target, list) else target[part]
            merged = copy.deepcopy(_resolve(target, root, depth + 1))
            for key, value in node.items():  # sibling keys (a local description) override the target's
                if key != "$ref":
                    merged[key] = _resolve(value, root, depth + 1)
            return merged
        return {key: _resolve(value, root, depth + 1) for key, value in node.items() if key != "$schema"}
    if isinstance(node, list):
        return [_resolve(item, root, depth + 1) for item in node]
    return node


ENGINE_ONLY = frozenset({"emulator_smoke"})


@lru_cache(maxsize=1)
def pinned_tools() -> tuple[dict, ...]:
    return tuple(json.loads(paths.PINNED_TOOLS.read_text())["tools"])


def agent_tools() -> tuple[dict, ...]:
    return tuple(tool for tool in pinned_tools() if tool["name"] not in ENGINE_ONLY)


def hermes_name(original: str) -> str:
    return PREFIX + original


#: Tools that make a new project folder. In Hermes their destination is optional: without one the
#: backend puts the game in the hermretro games folder (``paths.games_dir``).
CREATORS = frozenset({"project_create", "project_create_blank"})


def default_destination(name: object) -> str:
    """``<games folder>/<Name without unsafe characters>`` for a new game called ``name``, numbered (``Name 2``,
    ``Name 3``, …) when that folder is taken: the engine only creates a project in a new folder."""
    text = name if isinstance(name, str) else ""
    slug = (re.sub(r"[^A-Za-z0-9 _.-]+", "", text).strip().strip(".") or "MyGame")[:80]
    folder = paths.games_dir() / slug
    number = 2
    while os.path.lexists(folder):
        folder = paths.games_dir() / f"{slug} {number}"
        number += 1
    return str(folder)


def hermes_schema(tool: dict) -> dict:
    description = tool.get("description", "")
    parameters = _resolve(tool["inputSchema"], tool["inputSchema"])
    if tool["name"] in CREATORS:
        games = str(paths.games_dir())
        description += (
            f" In hermretro, leave destinationPath out: the game is created in the Studio's "
            f"games folder ({games}/<name>)."
        )
        parameters["required"] = [key for key in parameters.get("required", []) if key != "destinationPath"]
        destination = parameters.get("properties", {}).get("destinationPath")
        if isinstance(destination, dict):
            destination["description"] = (
                f"Optional. Default: {games}/<name>. Only for a folder the user "
                f"asked for under the Studio games folder."
            )
    if tool["name"] == "project_create":
        parameters["properties"]["foundation"] = {
            "type": "string",
            "enum": ["runtime", "bare"],
            "description": "V2 only. runtime gives an empty game() and replaceable art. bare gives only GBDK main(). Omit for the example.",
        }
    if tool["name"] == "emulator_run":
        # V2-only broker argument. Registered before a chat has selected an engine.
        parameters["properties"]["verify"] = {
            "type": "string",
            "pattern": "^[A-Za-z][A-Za-z0-9_-]{0,31}$",
            "description": "With romPath alone, record a passing V2 check or file route ending in expect.variables from boot. Returns finishRun on success.",
        }
    if tool["name"] == "emulator_step":
        parameters["properties"].update(
            routePath={
                "type": "string",
                "description": "Instead of route, read its JSON array from scratch/run.json in this game. Reuses until waits on the current ROM.",
            },
            routeSteps={
                "type": "integer",
                "minimum": 1,
                "maximum": parameters["properties"]["route"]["maxItems"],
                "description": "Play only the first N steps of routePath.",
            },
        )
    if tool["name"] == "rom_build":
        parameters["properties"]["convert"] = {
            "type": "boolean",
            "description": "V3 only. Run assets/art/make.py offline and publish before this build. Only with detail, timeoutMs, replayChecks or pocket.",
        }
        parameters["properties"]["replayChecks"] = {
            "type": "boolean",
            "description": "After a successful build of this chat's game, replay bound checks on that ROM. Ends the headless emulator session. Default false. Read playtest separately from build success.",
        }
        # The broker sets a project build's outputPath (backend/broker/broker.py game_rom_arguments).
        output = parameters.get("properties", {}).get("outputPath")
        if isinstance(output, dict):
            output["description"] = (
                "Leave it out for a project build: hermretro writes every build of a game to its one ROM, "
                "build/game.gbc (build/game.gb for a monochrome project), and refuses any other path. Only for "
                "a single C file (sourcePath)."
            )
    if tool["name"] == "graphics_grid":
        fields = parameters["properties"]
        fields.pop("sourcePng", None)
        fields["sourcePath"]["description"] = (
            "Omit for template. For stage or evaluate, give a project PNG or this chat's local image_generate result."
        )
    if tool["name"] == "graphics_reduce":
        # hermretro's own step: backend/hermes/picture_source.py gives the engine such a picture as sourcePng.
        properties = parameters.get("properties", {})
        properties.pop("sourcePng", None)
        parameters["required"] = ["sourcePath", *parameters.get("required", [])]
        source = properties.get("sourcePath")
        if isinstance(source, dict):
            source["description"] = (
                "The picture: a PNG, JPEG or WebP file in this game or this session's local image_generate "
                "result, at most 4096 pixels a side, "
                "4194304 pixels and 24 MB. One outside the game, or not a PNG, is kept in the game as a PNG beside "
                "the output, <outputPath without .png>.source.png."
            )
    if tool["name"] == "script_inspect":
        # The engine lists a plain object (its MCP SDK drops a refinement from the listed schema) and refuses an
        # incomplete script only once it runs; Hermes's argument check refuses it before the call.
        flat = [key for key in parameters["properties"] if key not in ("target", "eventId")]
        parameters["oneOf"] = [
            {"required": ["sceneId"], "not": {"required": ["target"]}},
            {"required": ["target"], "not": {"anyOf": [{"required": [key]} for key in flat]}},
        ]
    if tool["name"] == "scene_apply":
        # hermretro's own argument: the broker reads the file into `operations` (backend/broker/operations_file.py).
        parameters.setdefault("properties", {})["operationsPath"] = {
            "type": "string",
            "description": (
                "Instead of operations: a JSON file holding them (a list, or an object with operations), inside the "
                "game's project. A relative path such as scratch/ops.json is read from the project folder."
            ),
        }
        parameters["required"] = [key for key in parameters.get("required", []) if key != "operations"]
        parameters["oneOf"] = [{"required": ["operations"]}, {"required": ["operationsPath"]}]
    return {"name": hermes_name(tool["name"]), "description": description, "parameters": parameters}
