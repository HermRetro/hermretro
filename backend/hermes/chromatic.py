"""Adapt the published Chromatic contract to Hermes, without the C engine's extensions."""

import re
from functools import cache

from ..system import modretro
from . import contracts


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
        # The broker chooses a new directory under the studio library.
        fields.pop("destinationPath")
        parameters["required"].remove("destinationPath")
        description = "Create a new editable project with one empty Start scene and minimal resources."
        if name == "chromatic_project_create":
            description = "Create an editable project from the bundled starter sample."
            fields["template"]["enum"] = ["starter"]
            fields.pop("templateSourcePath")
        description += " The studio chooses a new folder. Use select:true to continue in it."
    elif name == "chromatic_rom_build":
        for key in ("sourcePath", "colorMode", "projectPath", "outputPath"):
            fields.pop(key)
        description = (
            "Build the selected native game project with the official CLI. "
            "Pass the returned outputPath to rom_inspect or emulator_run."
        )
    elif name == "chromatic_asset_import":
        # The worker validates explicit asset IDs before writing any sidecars.
        fields["id"] = {"type": "string", "format": "uuid", "description": "Optional UUID. Omit to generate."}
    elif name == "chromatic_toolchain_doctor":
        fields["tasks"]["items"]["enum"].remove("cBuild")
    elif name == "chromatic_emulator_step":
        description += " Hermes drops a call identical to another in the same response, so give a repeated hold a different sampleCount."
    elif name in ("chromatic_web_preview", "chromatic_device_capture"):
        description = description.replace("Codex's built-in browser", "the studio player")
    description = _tool_names().sub(lambda match: contracts.hermes_name(match[0]), description)
    key = "input_schema" if "input_schema" in advertised else "parameters"
    return {**advertised, "description": description, key: parameters}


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
    return data, text
