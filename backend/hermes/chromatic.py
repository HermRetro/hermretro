"""Adapt the published Chromatic contract to Hermes, without the C engine's extensions."""

import re
from copy import deepcopy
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
    elif name == "chromatic_rom_inspect" and getattr(policy, "attachment_prefix", None):
        description = (
            "Inspect a .gb or .gbc attached to this chat without creating a project. Read its exact size and SHA-256, "
            "cartridge header, title, color support, mapper, ROM/RAM capacities, Nintendo logo, checksums, and validation "
            "status. Attachments are for inspection only."
        )
        fields["romPath"]["description"] = "The exact attached/ path supplied with this chat's ROM attachment."
    elif name == "chromatic_rom_build":
        if getattr(policy, "workspace", None):
            fields["sourcePath"]["description"] = "One .c file in this chat's workspace. Omit projectPath."
            fields["outputPath"]["description"] = "Omit for a new C game. The library chooses its ROM path."
            description += (
                " For a new single-file game, use sourcePath in the chat workspace with optional colorMode "
                "(dmg by default, gbc or gbc-only). Omit outputPath. This selects the game. Rebuild with {}."
            )
        else:
            fields["outputPath"]["description"] = (
                "Omit for a project build. The library keeps one ROM in build/game.gb or build/game.gbc. "
                "Only a separate C sourcePath build may choose another path inside this project."
            )
            description += " Omit paths to build this game. A sourcePath builds a separate ROM inside this project."
    elif name == "chromatic_emulator_step" and policy and policy.guided_inputs:
        parameters.pop("required", None)
        fields["inputs"] = {"type": "string", "minLength": 1, "maxLength": 4096}
        description = (
            'Play all holds in ONE call, e.g. inputs:"a:4 -:8 a:4 right+b:20". Each replaces all buttons, - releases. '
            "64 holds, 3600 frames total. Samples last frame. Never repeat to recover images. "
            "Or use buttons with frames for one hold and optional sampleCount (default 4)."
        )
    elif name == "chromatic_emulator_step":
        description += " Hermes drops a call identical to another in the same response, so give a repeated hold a different sampleCount."
    elif name in ("chromatic_web_preview", "chromatic_device_capture"):
        description = description.replace("Codex's built-in browser", "the studio player")
        if name == "chromatic_web_preview":
            description = description.replace("its built-in browser view", "the studio player").replace(
                "outputPath, timeoutMs and force apply only to open.",
                "Use outputPath and timeoutMs for open or recover. Only open can force a rebuild.",
            )
            fields["outputPath"]["description"] = (
                "Open or recover a verified export under build/. Defaults to build/web."
            )
    description = _tool_names().sub(lambda match: contracts.hermes_name(match[0]), description)
    key = "input_schema" if "input_schema" in advertised else "parameters"
    return {**advertised, "description": description, key: parameters}


def original_guide(skill, page, content):
    """Remove studio-only authoring steps that the unchanged server cannot perform."""
    if skill == "rom-debugging" and page in ("SKILL.md", "references/chromatic.md"):
        content = re.sub(r"(?ms)^For a standalone .*?^\n", "", content)
    if skill == "game-development" and page == "SKILL.md":
        content = content.replace(" or [standalone C builds](references/standalone-c.md)", "")
        content = re.sub(r" If a tool cannot express the change, .*? with the file revision\.", "", content)
    if skill == "game-development" and page == "references/project-authoring.md":
        content = re.sub(r"(?ms)^## Native resource edits\n.*?(?=^## )", "", content)
    if skill == "game-development" and page == "references/extensions-and-build.md":
        content = re.sub(r"(?ms)^The separate \[standalone C build\].*?^\n", "", content)
        content = content.replace("A direct GBDK C-source probe cannot capture project-build artifacts.\n", "")
    content = re.sub(r"\[[^\]]+\]\((?:\.\./)+setup/[^)]+\)", "HermRetro setup", content)
    content = re.sub(r"\[[^\]]+\]\((?:\.\./)+deployment/[^)]+\)", "the studio's Install action", content)
    return re.sub(r"\[([^\]]+)\]\((?:chromatic-recoverable-grids|standalone-c)\.md\)", r"\1", content)


def original_schema(name, advertised, policy):
    result = schema(name, advertised, policy)
    if name == "chromatic_project_create":
        fields = result.get("parameters", result.get("input_schema"))["properties"]
        fields["template"]["enum"] = ["starter"]
        result["description"] = (
            "Create the original Workshop sample. The studio supplies a destination. Use select:true to continue in it."
        )
    elif name == "chromatic_rom_build":
        fields = result.get("parameters", result.get("input_schema"))["properties"]
        fields.pop("sourcePath")
        fields.pop("colorMode")
        fields["outputPath"]["description"] = "Omit to write the selected game's ROM."
        fields["projectPath"]["description"] = "Omit to build the selected GB Studio project."
        result["description"] = "Build the selected GB Studio game's ROM. Omit paths."
    return result


def c_schema(name, advertised, policy):
    """A standalone game's files are C. Keep the Chromatic emulator and single-file build contract."""
    if name == "chromatic_playtest":
        return c_tools.schema(name, advertised, policy)
    result = schema(name, advertised, policy)
    if name == "chromatic_graphics_grid":
        # Studio helpers use the shared registration directly, unlike the pinned tools above.
        result = deepcopy(result)
    fields = result.get("parameters", result.get("input_schema", {})).get("properties", {})
    if name == "chromatic_project_create":
        fields["template"]["enum"] = ["c"]
        result["description"] = "Create a standalone GBDK project with template c. Use select:true to continue in it."
    elif name == "chromatic_project_select":
        result["description"] = "Select this game's gbdk.json."
        fields["projectPath"]["description"] = "Path to this game's gbdk.json."
    elif name == "chromatic_project_inspect":
        result["description"] = "Read the selected C game's source files and build settings."
    elif name == "chromatic_rom_build":
        fields.pop("captureDebugArtifacts")
        fields["projectPath"]["description"] = "Omit to build the selected gbdk.json. Incompatible with sourcePath."
        fields["sourcePath"]["description"] = "For a separate ROM only, name a .c file inside this project."
        fields["outputPath"]["description"] = "Omit for the game's ROM. A separate build must use another ROM path."
        result["description"] = (
            "Build this game with GBDK. Omit paths to use gbdk.json. "
            "To compile a single C file separately, pass sourcePath and optional colorMode."
        )
    elif name == "chromatic_graphics_analyze":
        fields.pop("colorMode")
    elif name == "chromatic_graphics_grid":
        fields.pop("spritePalette", None)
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
