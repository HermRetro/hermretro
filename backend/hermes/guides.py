"""Which pages of the studio's shared guides each engine can read."""

from __future__ import annotations

import re
from pathlib import Path

from ..system import engines, paths
from ..build import modes
from ..library import Access


# An authoring guide belongs to one engine. Each page added to a shared guide
# needs an explicit audience, including files listed by Hermes but never linked.
def _references(*names):
    return {f"references/{name}.md" for name in names}


_SHARED = {
    "deployment": _references("chromatic-device-testing", "eligibility", "operations", "recovery"),
    "game-design": _references("difficulty", "game-design", "solvability"),
    "game-planning": _references("documents", "review", "review-tools")
    | {f"templates/{name}.md" for name in ("BACKLOG", "DECISIONS", "GAME-BRIEF", "TEST-PLAN")},
    "hermretro-game-uploading": _references("sharing"),
    "pixel-art": _references(
        "genre-art-direction",
        "hardware",
        "prompting-grid-animation",
        "prompting-recoverable-grids",
        "workflow",
    )
    | {"assets/keyed-grid-32x32.png"},
    "rom-debugging": _references("hardware-and-cartridge"),
    "setup": _references("dependencies", "setup"),
}
_STUDIO = {
    "game-development": _references("project-authoring", "extensions-and-build", "tilemaps"),
    "pixel-art": _references("chromatic", "native-pixel-tools", "authoring-and-interchange", "hardware-and-imports"),
    "rom-debugging": _references(
        "chromatic", "chromatic-recordings", "emulation-and-regression", "player", "stepped-playtesting"
    ),
}
_C = {
    "pixel-art": _references("c-graphics", "painted-art"),
    "rom-debugging": _references("c-checks", "finish", "plan-replay", "play", "quality", "recorded-playtesting"),
}
_CONTROL = _references("game-loop", "art", "banks-and-saves", "building", "cartridge", "playing-and-faults", "sound")


# These shared skills have distinct native entry pages. Never expose their C sibling text.
_NATIVE_ENTRIES = {"pixel-art", "rom-debugging"}


def allowed(engine, args, components=True, mode=None):
    if not isinstance(args, dict):
        return False
    name = args.get("name")
    if not isinstance(name, str) or not Access(engine, mode=mode).guide(name):
        return False
    skill = name.partition(":")[2]
    file = args.get("file_path") or "SKILL.md"
    if not isinstance(file, str) or Path(file).is_absolute() or ".." in Path(file).parts:
        return False
    folder = (paths.PLUGIN_ROOT / "skills" / skill).resolve()
    target = folder / file
    if not target.is_file() or target.resolve() != target:
        return False
    page = target.relative_to(folder).as_posix()
    if (
        skill == "game-planning"
        and mode == modes.UNATTENDED
        and page in ("references/review.md", "references/review-tools.md")
    ):
        return False
    if page == "SKILL.md":
        return True
    if (
        engine == engines.MODRETRO
        and mode in (modes.GUIDED, modes.UNATTENDED)
        and (skill, page)
        in {
            ("game-development", "references/tools/handing-over.md"),
            ("rom-debugging", "references/finish.md"),
        }
    ):
        return True
    if engine != engines.MODRETRO and skill == engines.GUIDES.get(engine):
        return components or engine != engines.HERMRETRO or page in _CONTROL
    if page in _SHARED.get(skill, ()):
        return True
    if engine == engines.MODRETRO:
        return page in _STUDIO.get(skill, ())
    return engine in (engines.HERMRETRO, engines.SCRATCH) and page in _C.get(skill, ())


# Add only the next useful reference. The detailed procedures live in the skills.
_STUDIO_HINTS = {
    "setup": "Verify builds with chromatic_toolchain_doctor tasks [projectBuild] and probes [cli-version, gbdk-version].",
}
_C_HINTS = {
    "pixel-art": "Use references/c-graphics.md to convert artwork with chromatic_graphics_to_c.",
    "rom-debugging": "Use references/c-checks.md for typed globals and input tests.",
    "setup": "Verify builds with chromatic_toolchain_doctor tasks [cBuild] and probes [gbdk-version].",
}


# Guided plays each level on its own. A whole run is only for a user who asks for one, or a plan that lists it.
_GUIDED_FINISH = {
    "Use F1 for a requested finish, even without a plan.": "Without a plan, use F1 only for a requested run from "
    "power-on to the ending. Report levels played separately in tested.",
    "For a requested finish, report F1 with a continuous final-ROM run.": "For a requested run from power-on to the "
    "ending, report F1 with it. Report levels played separately in `tested`.",
    "For a requested complete game or finish\ntest, [record one run]": "For a requested run from start to\n"
    "end, [record one run]",
    "For a requested finish, use check F1.": "For a requested run from power-on to the ending, use check F1.",
}


def guided_finish(text):
    for whole, own in _GUIDED_FINISH.items():
        text = text.replace(whole, own)
    return text


def filter_view(guide, args, engine, components, mode=None):
    """Remove the host's unscoped sibling banner and index only readable pages."""
    skill = args["name"].partition(":")[2]
    if isinstance(links := guide.get("linked_files"), dict):
        visible = {}
        for group, files in links.items():
            if group == "templates" and skill == "c-game-development":
                continue  # indexed by the quick reference, still readable individually
            pages = [p for p in files if allowed(engine, {**args, "file_path": p}, components, mode)]
            if pages:
                visible[group] = pages
        guide["linked_files"] = visible
    if not isinstance(content := guide.get("content"), str):
        return guide
    if Path(args.get("file_path") or "SKILL.md") == Path("SKILL.md"):
        content = re.sub(r"\A\[Bundle context: [^\]]+\]\s*", "", content)
        content = re.sub(r"\A---\nname: " + re.escape(skill) + r"\n.*?\n---\n+", "", content, flags=re.DOTALL)
        if engine == engines.MODRETRO and skill in _NATIVE_ENTRIES:
            content = (paths.PLUGIN_ROOT / "skills" / skill / "references/chromatic.md").read_text(encoding="utf-8")
            # Served as SKILL.md, one directory above the source page.
            content = content.replace("](../../", "](../")
            content = re.sub(r"\]\(([a-z0-9-]+\.md)", r"](references/\1", content)
        if skill == "game-planning" and mode == modes.UNATTENDED:
            content = "Decide the design and approve your brief. Follow references/documents.md for the brief, backlog, decisions and test plan. Finish and verify the game."
        hints = _STUDIO_HINTS if engine == engines.MODRETRO else _C_HINTS if engine in engines.FORMATS else {}
        if skill in hints:
            content = content.rstrip() + "\n\n" + hints[skill]
    if skill == "c-game-development" and not components:
        content = "".join(
            line
            for line in content.partition("## Optional editable components")[0].splitlines(keepends=True)
            if not any(
                page in line
                for page in (
                    "references/components.md",
                    "references/starting.md",
                    "references/pieces.md",
                    "chromatic_component_",
                )
            )
        )
        content = re.sub(r"\[[^\]]*\]\(\.\./templates/[^)]*/([^/)]+)\)", r"\1", content)
    guide["content"] = guided_finish(content) if mode == modes.GUIDED else content
    return guide
