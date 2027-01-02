"""Which pages of the studio's shared guides each engine can read."""

from __future__ import annotations

import re
from pathlib import Path

from ..build import modes
from ..library import Access
from ..system import engines, paths
from ..toolchain import recorder
from . import authoring, chromatic


# An authoring guide belongs to one engine. Each page added to a shared guide needs an explicit audience,
# including files listed by Hermes but never linked: every engine here, or one in its ``authoring`` entry.
def _references(*names):
    return {f"references/{name}.md" for name in names}


_SHARED = {
    "deployment": _references("chromatic-device-testing", "eligibility", "operations", "recovery"),
    "game-design": _references("difficulty", "game-design", "solvability"),
    "game-planning": _references("documents")
    | {f"templates/{name}.md" for name in ("BACKLOG", "DECISIONS", "GAME-BRIEF", "TEST-PLAN")},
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


def descriptions(engine):
    """Keep the skill index in sync with the Recorder-only deployment page."""
    labels = authoring.of(engine).descriptions
    if "deployment" in labels and not recorder.available():
        return {**labels, "deployment": labels["deployment"].replace(" capture its USB video feed,", "")}
    return labels


def request(args, policy):
    """Hermes can show plugin-qualified names. Resolve only this game's accessible guides."""
    name = args.get("name") if isinstance(args, dict) else None
    if not isinstance(name, str) or not engines.of(policy.engine).game_plugins:
        return args
    short = name.removeprefix("plugin:")
    if name.startswith("plugin:") and short == engines.of(policy.engine).guide:
        short = "hermretro:" + short
    if not policy.guide(short):
        return args
    resolved = {**args, "name": short} if short != name else args
    if short == "hermretro:pixel-art" and args.get("file_path") == "references/cover.md":
        cover = {**resolved, "file_path": "references/workflow.md"}
        if allowed(policy.engine, cover, policy.components, policy.mode):
            return cover
    return resolved


def reference_hint(path, access):
    """Suggest only accessible guide pages. Never look up the supplied external path."""
    engine = engines.of(access.engine)
    if not engine.game_plugins or ".." in path.parts or path.parts[-4:-1] != ("skills", engine.guide, "references"):
        return None
    page = {"name": f"hermretro:{engine.guide}", "file_path": f"references/{path.name}"}
    if allowed(access.engine, page, access.components, access.mode):
        return f'Use skill_view with name "{page["name"]}" and file_path "{page["file_path"]}".'
    return None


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
    if page == "SKILL.md":
        return True
    chosen = authoring.of(engine, components)
    if page in chosen.replaced_pages.get(skill, ()):
        return False
    if skill == "deployment" and page == "references/chromatic-capture.md":
        return page in chosen.pages.get(skill, ()) and recorder.available()
    if chosen.whole_guide and skill == engines.of(engine).guide:
        if page in {"references/plan.md", "references/brief.md"}:
            return mode == modes.UNATTENDED
        return True
    if page in _SHARED.get(skill, ()) or page in chosen.pages.get(skill, ()):
        return True
    return mode == modes.UNATTENDED and page in chosen.planned_pages.get(skill, ())


def filter_view(guide, args, engine, components, mode=None):
    """Remove the host's unscoped sibling banner and index only readable pages."""
    skill = args["name"].partition(":")[2]
    if engines.of(engine).release:
        # This host path is outside the game. Keep the next lookup on skill_view.
        guide.pop("skill_dir", None)
        guide["name"] = args["name"]
    if isinstance(links := guide.get("linked_files"), dict):
        visible = {}
        for group, files in links.items():
            if (skill, group) in {("c-game-development", "templates"), ("engine-v3", "references")}:
                continue  # The entry page routes to individual files. Avoid a second directory listing.
            pages = [p for p in files if allowed(engine, {**args, "file_path": p}, components, mode)]
            if pages:
                visible[group] = pages
        guide["linked_files"] = visible
    if not isinstance(content := guide.get("content"), str):
        return guide
    chosen = authoring.of(engine, components)
    page = Path(args.get("file_path") or "SKILL.md").as_posix()
    local = chosen.local_pages.get((skill, page))
    if local:
        source = engines.of(engine).guide
        if allowed(engine, {"name": f"hermretro:{source}", "file_path": local}, components, mode):
            content = (paths.PLUGIN_ROOT / "skills" / source / local).read_text(encoding="utf-8")
    if page == "SKILL.md":
        content = re.sub(r"\A\[Bundle context: [^\]]+\]\s*", "", content)
        content = re.sub(r"\A---\nname: " + re.escape(skill) + r"\n.*?\n---\n+", "", content, flags=re.DOTALL)
        if skill in chosen.descriptions:
            guide["description"] = descriptions(engine)[skill]
        if entry := chosen.entry_pages.get(skill):
            content = (paths.PLUGIN_ROOT / "skills" / skill / entry).read_text(encoding="utf-8")
            # Served as SKILL.md, one directory above the source page.
            content = content.replace("](../../", "](../")
            content = re.sub(r"\]\(([a-z0-9-]+\.md)", r"](references/\1", content)
        if skill == "game-planning" and mode == modes.UNATTENDED:
            content = "Decide the design and approve your brief. Follow references/documents.md for the brief, backlog, decisions and test plan. Finish and verify the game."
        if hint := chosen.hints.get(skill):
            content = content.rstrip() + "\n\n" + hint
    if skill == "deployment" and "chromatic-capture.md" in content and not recorder.available():
        content = "".join(line for line in content.splitlines(keepends=True) if "chromatic-capture.md" not in line)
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
    if not engines.of(engine).studio_metadata:
        content = chromatic.original_guide(
            skill, chosen.entry_pages.get(skill, page) if page == "SKILL.md" else page, content
        )
    guide["content"] = content
    return guide
