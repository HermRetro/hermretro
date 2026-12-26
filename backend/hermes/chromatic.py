"""Adapt the published Chromatic contract to Hermes, without the C engine's extensions."""

import re
from functools import cache

from ..system import modretro
from . import c_tools, contracts


@cache
def _tool_names():
    names = (name for name in modretro.tools() if "_" in name)
    return re.compile(r"\b(?:" + "|".join(names) + r")\b")


def schema(name, advertised, policy):
    tool = modretro.tools().get(name.removeprefix(contracts.PREFIX))
    if not tool or not name.startswith(contracts.PREFIX):
        return advertised
    description = tool["description"]
    parameters = contracts._resolve(tool["inputSchema"], tool["inputSchema"])
    fields = parameters["properties"]
    if name in ("chromatic_project_create", "chromatic_project_create_blank"):
        parameters["required"].remove("destinationPath")
        fields["destinationPath"]["description"] = (
            "Optional new folder under the studio games folder. Omit for the default."
        )
        description = "Create an editable blank project with one empty Start scene and minimal resources."
        if name == "chromatic_project_create":
            description = "Create an editable starter sample or a standalone GBDK game (template c)."
            fields["template"] = {"type": "string", "enum": ["starter", "c"]}
            fields.pop("templateSourcePath")
        description += " The studio supplies a destination. Use select:true to continue in it."
    elif name == "chromatic_project_discover":
        description = "Inspect this game's project or its descriptor without changing selection."
    elif name == "chromatic_rom_build":
        description += " Omit paths to build this game. A sourcePath builds a separate ROM inside this project."
    elif name == "chromatic_emulator_step":
        description += " Hermes drops a call identical to another in the same response, so give a repeated hold a different sampleCount."
    elif name in ("chromatic_web_preview", "chromatic_device_capture"):
        description = description.replace("Codex's built-in browser", "the studio player")
    description = _tool_names().sub(lambda match: contracts.hermes_name(match[0]), description)
    key = "input_schema" if "input_schema" in advertised else "parameters"
    return {**advertised, "description": description, key: parameters}


def c_schema(name, advertised, policy):
    """A standalone game's files are C. Keep the Chromatic emulator and single-file build contract."""
    if name == "chromatic_playtest":
        return c_tools.schema(name, advertised, policy)
    result = schema(name, advertised, policy)
    fields = result.get("parameters", result.get("input_schema", {})).get("properties", {})
    if name == "chromatic_project_create":
        fields["template"]["enum"] = ["c"]
        result["description"] = "Create a standalone GBDK project with template c. Use select:true to continue in it."
    elif name == "chromatic_project_select":
        result["description"] = "Select this game's gbdk.json."
    elif name == "chromatic_project_inspect":
        result["description"] = "Read the selected C game's source files and build settings."
    elif name == "chromatic_rom_build":
        fields.pop("captureDebugArtifacts")
        result["description"] = (
            "Build this game with GBDK. Omit paths to use gbdk.json. "
            "To compile a single C file separately, pass sourcePath and optional colorMode."
        )
    elif name == "chromatic_emulator_run":
        fields.pop("debugMode")
        result["description"] = "Boot the exact ROM for stepped play. Keep the returned sessionId."
    return result


def reply(tool, data, text, error):
    """Translate shared-worker additions without changing the broker's copy."""
    data = data.copy()
    if error:
        data.pop("nextStep", None)
        if data.get("code") == "SOURCE_DEBUG_DISABLED":
            data["error"] = (
                "Source debugging is unavailable in ROM-only mode. Build with "
                "captureDebugArtifacts:true and explicitly run with debugMode:'source'."
            )
        elif data.get("code") == "SOURCE_DEBUG_UNAVAILABLE" and "unless captureDebugArtifacts" in str(
            data.get("error")
        ):
            data["error"] = (
                "No authenticated source build for this ROM is available in the selected project. "
                "Run chromatic_rom_build with captureDebugArtifacts:true first."
            )
    elif tool == "chromatic_rom_build":
        data.pop("opening", None)
    elif isinstance(revision := data.get("revision"), str):
        # The worker labels project and resource reads separately in addition to revision.
        if data.get("resourceRevision") == revision:
            data.pop("resourceRevision")
            data.pop("projectRevision", None)
        elif data.get("projectRevision") == revision:
            data.pop("projectRevision")
    if tool == "chromatic_scene_apply" and isinstance(data.get("operationResults"), list):
        # The studio remembers owners for compaction. Chromatic returns only their IDs and paths.
        data["operationResults"] = [
            {key: value for key, value in item.items() if key != "resourceType"} if isinstance(item, dict) else item
            for item in data["operationResults"]
        ]
    return data, text
