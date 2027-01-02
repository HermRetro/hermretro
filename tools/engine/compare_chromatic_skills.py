"""Check a trusted Chromatic distribution against the pages a ModRetro Build It chat can actually read."""

from __future__ import annotations

import argparse
import difflib
import hashlib
import json
import re
import sys
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parent))
from engine_dev import paths
from backend.build import modes
from backend.hermes import guides
from backend.system import engines

SKILLS = {
    "modretro-chromatic-authoring": "game-development",
    "modretro-chromatic-pixel-art": "pixel-art",
    "modretro-chromatic-rom-debugging": "rom-debugging",
    "modretro-chromatic-setup": "setup",
    "chromatic-deployment": "deployment",
}
RENAMED = {
    "references/prompting-grid-animation.md": "references/chromatic-grid-animation.md",
    "references/prompting-recoverable-grids.md": "references/chromatic-recoverable-grids.md",
}
REFERENCES = {
    "game-development": ("extensions-and-build", "project-authoring"),
    "pixel-art": (
        "authoring-and-interchange",
        "genre-art-direction",
        "hardware-and-imports",
        "native-pixel-tools",
        "prompting-grid-animation",
        "prompting-recoverable-grids",
    ),
    "rom-debugging": ("emulation-and-regression", "hardware-and-cartridge"),
}
CHART = "pixel-art/assets/keyed-grid-32x32.png"
# The upstream helper is ported into the engine. Flag any update for a fresh behavioral
# comparison. Never run a script found in a distribution during this documentation check.
SCRIPTS = {"pixel-art/scripts/evaluate-grid.mjs": "5a87f14c4676f3b91fc3dea738211939a835f179023508e2b48b898d5611f998"}

# Stable controls and evidence in each procedure. Keep these independent of the installed
# tree so a distribution and a local guide cannot both silently lose the same step.
PROCEDURES = {
    "game-development/SKILL.md": {
        "Browser previews": "web_preview emulator_run emulator_step emulator_observe",
        "Select the intended project": "session_status project_select project_create select",
        "Author native resources": "project_inspect script_inspect sceneRevision STALE_CURSOR project_refresh strong "
        "script_transition collision_edit EVENT_TEXT dialogue_update reject",
    },
    "game-development/references/project-authoring.md": {
        "Scene-mode starting points": "TOPDOWN ADVENTURE PLATFORM SHMUP POINTNCLICK",
        "Preservation checklist": "_index _version _release backgroundId spriteSheetId",
    },
    "game-development/references/extensions-and-build.md": {
        "Local desktop workflow": "projectBuild cBuild web_preview rom_build rom_inspect captureDebugArtifacts",
    },
    "pixel-art/SKILL.md": {
        "Choose a workflow": "native-pixel-tools.md authoring-and-interchange.md",
        "Work in the right context": "hardware-and-imports.md genre-art-direction.md",
    },
    "pixel-art/references/genre-art-direction.md": {"Universal quality bar": "silhouettes contrast anchors loop"},
    "pixel-art/references/chromatic-recoverable-grids.md": {
        "Prompt recipes": "keyed-grid-32x32.png 1024",
        "Step 1: Generate a coarse design without a grid": "22303A 86C06C E0F8CF FF00FF",
        "Step 2: Rebuild on the exact blank grid": "33 FF00FF",
        "Measure before trusting extraction": "interior flagged 071821 65FF00",
        "Run the grid diagnostic": "32,32,30,30 black transparent strict.status 25,000",
    },
    "pixel-art/references/chromatic-grid-animation.md": {
        "2. Author the native frames by hand": "palette transparency anchor in-betweens manifest",
        "3. Review the in-betweens and timing before building the full sheet": "loop overlays timing",
    },
    "pixel-art/references/hardware-and-imports.md": {
        "Monochrome or Color + Monochrome": "192 96 128 64",
        "Color Only": "384 192 256 128",
        "Diagnosis order": "RGB555 OAM graphics_preview_scene emulator_step",
    },
    "pixel-art/references/authoring-and-interchange.md": {
        "Handoff checklist": "graphics_analyze graphics_analyze_scene graphics_preview_scene sprite_contact_sheet",
    },
    "pixel-art/references/native-pixel-tools.md": {
        "Existing bound background": "tilemap_inspect pixelsSha256 replace_cells set_collision_cells",
        "New native artwork": "asset_import sprite_preview sprite_contact_sheet emulator_observe emulator_step",
    },
    "rom-debugging/SKILL.md": {
        "A preview URL refuses the connection": "web_preview status recover",
        "Build and choose the right evidence": "rom_build rom_inspect sourcePath",
        "Direct play and regression checks": "emulator_run emulator_observe emulator_step execution imageDelivery "
        "emulator_review recording restart",
        "Diagnose and report": "captureDebugArtifacts debugMode emulator_debug emulator_inspect",
    },
    "rom-debugging/references/emulation-and-regression.md": {
        "Direct steps and observations": "sampleCount includeImages maxWallTimeMs executionWallTimeMs",
        "Bounded hardware and source diagnostics": "includeScanlineSummary includeScene variableNames",
    },
    "rom-debugging/references/hardware-and-cartridge.md": {
        "Cartridge header": "rom_inspect 0x0143 0x0147 0x014D 0x014E 0x014F",
        "Display and sprite constraints": "40 10 includeScanlineSummary",
    },
    "setup/SKILL.md": {
        "Diagnose the failed step": "toolchain_doctor PROJECT_SELECTION_REQUIRED",
        "Install only missing dependencies": "toolchain_prepare build emulator cli-version gbdk-version",
        "Device activation and playtesting": "Updater activation",
    },
    "deployment/SKILL.md": {
        "Choose the device and ROM": "list_devices deviceToken requestId rom_inspect sizeBytes SHA-256",
        "Prepare a first write on a new computer": "Updater developer_mode_required",
        "Choose the requested action": "install_drivers detect_cartridge confirm requestId",
        "Check the ROM and get first-flash consent": "homebrew erase saves backup acknowledgement permission",
        "Recover an interrupted action": "operation_status operationId requestId requestedOperationUnknown",
    },
}


def inventory(source):
    files = {}
    for original, skill in SKILLS.items():
        folder = source / original
        files.update(
            {
                f"{skill}/{file.relative_to(folder).as_posix()}": file
                for name in ("references", "assets", "scripts")
                for file in (folder / name).rglob("*")
                if file.is_file()
            }
        )
    expected = {f"{skill}/references/{name}.md" for skill, names in REFERENCES.items() for name in names}
    if changed := (expected | {CHART} | set(SCRIPTS)) ^ files.keys():
        raise ValueError(f"Changed references or helpers: {sorted(changed)}")
    for name, digest in SCRIPTS.items():
        if hashlib.sha256(files[name].read_bytes()).hexdigest() != digest:
            raise ValueError(f"Recheck the port of changed helper: {name}")
    if files[CHART].read_bytes() != (paths.PLUGIN_ROOT / "skills" / CHART).read_bytes():
        raise ValueError(f"Template differs: {CHART}")
    if not guides.allowed(
        engines.ORIGINAL, {"name": "hermretro:pixel-art", "file_path": CHART.split("/", 1)[1]}, mode=modes.BUILD
    ):
        raise ValueError(f"Template unavailable: {CHART}")


def procedures(name, text):
    sections = re.split(r"^#{1,6} (.+)$", text.replace("chromatic_", ""), flags=re.MULTILINE)
    bodies = dict(zip(sections[1::2], sections[2::2], strict=True))
    for heading, controls in PROCEDURES[name].items():
        body = bodies.get(heading, "")
        for control in controls.split():
            if not re.search(rf"(?<!\w){re.escape(control)}(?!\w)", body):
                raise ValueError(f"Missing workflow step in {name}, {heading}: {control}")


def examples(text, prefix):
    # Both fenced and inline calls. Decode JSON so wrapping, spacing and key order are immaterial.
    for match in re.finditer(r"(?:^|`)" + prefix + r"([a-z_]+)[ \t]+(\{)", text, re.MULTILINE):
        try:
            args, _ = json.JSONDecoder().raw_decode(text[match.start(2) :])
        except json.JSONDecodeError:
            continue  # Partial objects and examples with ellipses.
        # Changes to names or sample dialogue need no engine changes. Keep every
        # operational field, including exact input sequences, durations and guard flags.
        for key in ("name", "dialogue", "text"):
            if isinstance(args.get(key), str):
                args[key] = "<example>"
        yield match[1], args


def compare_examples(name, expected, actual):
    calls = examples(actual, "chromatic_")
    count = 0
    for tool, args in examples(expected, ""):
        if tool == "device_capture":
            continue  # Covered on the separate Recorder page.
        if name == "rom-debugging/references/emulation-and-regression.md" and tool.startswith("web_"):
            continue  # The custom export sequence lives in extensions-and-build.
        if tool in ("project_select", "project_discover") and args.get("projectPath", "").startswith("games/"):
            continue  # A chat may not switch to a sibling project.
        if tool == "project_create" and "destinationPath" in args:
            args.pop("destinationPath", None)
            args["select"] = True
        if tool == "rom_build":
            args.pop("projectPath", None)
            args.pop("outputPath", None)
        if (tool, args) not in calls:
            raise ValueError(f"Missing, changed or reordered example in {name}: {tool} {args}")
        count += 1
    return count


def served(skill, page):
    args = {"name": f"hermretro:{skill}", "file_path": page}
    # Setup and device operations belong to Studio. Audit the archived guides without
    # exposing them to an upstream chat.
    if skill in {"deployment", "setup"}:
        path = paths.PLUGIN_ROOT / "skills" / skill / ("references/chromatic.md" if page == "SKILL.md" else page)
        return path.read_text(encoding="utf-8")
    if not guides.allowed(engines.ORIGINAL, args, mode=modes.BUILD):
        raise ValueError(f"Unavailable in ModRetro Build It: {skill}/{page}")
    path = paths.PLUGIN_ROOT / "skills" / skill / page
    return guides.filter_view({"content": path.read_text(encoding="utf-8")}, args, engines.ORIGINAL, True, modes.BUILD)[
        "content"
    ]


def headings(text):
    return re.findall(r"^#{1,6} .+$", text, re.MULTILINE)


def compare(plugin, show_diff=False):
    source = plugin / "skills"
    installed = {p.parent.name for p in source.glob("*/SKILL.md")}
    if installed != set(SKILLS):
        raise ValueError(f"Unexpected skill inventory difference: {sorted(installed ^ set(SKILLS))}")
    inventory(source)
    labels = {**guides.descriptions(engines.ORIGINAL), **guides.descriptions(engines.ORIGINAL_C)}
    count = sections = calls = 0
    for original, skill in SKILLS.items():
        folder = source / original
        for file in [folder / "SKILL.md", *sorted((folder / "references").rglob("*.md"))]:
            page = file.relative_to(folder).as_posix()
            other = RENAMED.get(page, page)
            actual = served(skill, other)
            expected = file.read_text(encoding="utf-8")
            if page == "SKILL.md":
                header, sep, expected = expected.partition("\n---\n")
                if not sep or f"description: {labels[skill]}" not in header.splitlines():
                    raise ValueError(f"Description changed: {original}")
                expected = expected.lstrip()
            if show_diff:
                print(
                    "".join(
                        difflib.unified_diff(
                            expected.splitlines(True), actual.splitlines(True), f"{original}/{page}", f"{skill}/{other}"
                        )
                    ),
                    end="",
                )
            # Local sections may explain host-specific controls. Keep the original reading order.
            remaining = iter(headings(actual))
            for heading in headings(expected):
                if heading not in remaining:
                    raise ValueError(f"Missing or reordered section in {skill}/{other}: {heading}")
                sections += 1
            name = f"{skill}/{other}"
            procedures(name, expected)
            procedures(name, actual)
            calls += compare_examples(name, expected, actual)
            count += 1
            print(
                f"{skill}/{other}: {len(headings(expected))} sections, {len(expected.split())} → {len(actual.split())} words"
            )
    capture = served("deployment", "references/chromatic-capture.md")
    for action in (
        "open_settings",
        "permission_status",
        "start_recording",
        "live_frame",
        "read_capture",
        "stop_recording",
    ):
        if action not in capture:
            raise ValueError(f"Missing capture action: {action}")
    grid = served("pixel-art", "references/chromatic-recoverable-grids.md")
    if "chromatic_graphics_grid" in grid:
        raise ValueError("Unavailable grid tool in the upstream guide: chromatic_graphics_grid")
    print(
        f"{len(labels)} descriptions, {count} pages, {sections} ordered headings, "
        f"{sum(map(len, PROCEDURES.values()))} procedures, {calls} ordered examples, template and grid helper checked."
    )
    return count, sections


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("plugin", type=Path)
    parser.add_argument("--diff", action="store_true", help="Show every wording and example difference.")
    options = parser.parse_args()
    # Compare the full deployment guide on every host, without inspecting a real Recorder installation.
    with patch.object(guides.recorder, "available", return_value=True):
        compare(options.plugin, options.diff)
