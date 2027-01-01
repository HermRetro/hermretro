"""Which pages of the studio's shared guides each engine can read."""

from __future__ import annotations

import re
from pathlib import Path

from ..system import engines, paths
from ..toolchain import recorder
from ..build import modes
from ..library import Access
from . import authoring, chromatic


# An authoring guide belongs to one engine. Each page added to a shared guide needs an explicit audience,
# including files listed by Hermes but never linked: every engine here, or one in its ``authoring`` entry.
def _references(*names):
    return {f"references/{name}.md" for name in names}


_SHARED = {
    "deployment": _references("chromatic-device-testing", "eligibility", "operations", "recovery"),
    "game-design": _references("difficulty", "game-design", "solvability"),
    "game-planning": _references("documents", "review", "review-tools")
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
# Planning pages about the user's reviews and Guided's own way of playing. An unattended game has neither.
_GUIDED_ONLY = _references("gb-studio-routes", "gb-studio-sound", "review", "review-tools")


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
    if skill == "game-planning" and mode == modes.UNATTENDED and page in _GUIDED_ONLY:
        return False
    if page == "SKILL.md":
        return True
    chosen = authoring.of(engine, components)
    if page in chosen.replaced_pages.get(skill, ()):
        return False
    if skill == "deployment" and page == "references/chromatic-capture.md":
        return page in chosen.pages.get(skill, ()) and recorder.available()
    if chosen.whole_guide and skill == engines.of(engine).guide:
        if page == "references/guided.md":
            return mode == modes.GUIDED
        if page in {"references/plan.md", "references/brief.md"}:
            return mode in (modes.GUIDED, modes.UNATTENDED)
        return True
    if page in _SHARED.get(skill, ()) or page in chosen.pages.get(skill, ()):
        return True
    return mode in (modes.GUIDED, modes.UNATTENDED) and page in chosen.planned_pages.get(skill, ())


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
    guide["content"] = (
        guided_finish(content) if mode == modes.GUIDED and not engines.of(engine).open_design else content
    )
    return guide
