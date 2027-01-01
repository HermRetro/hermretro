"""Build and inspect exactly one public file set, with no network or compiler."""

from __future__ import annotations

import json
from pathlib import Path

from ...install import install_check, install_git
from ...game import descriptors, file_sha256, game_card, game_files, game_project_file, layout, layout_check, release
from ...library.gateway import JobError
from . import discover_listing, publish_copy, publish_ready, publish_scan


def finding(code, path, message):
    return {"code": code, "path": path, "message": message}


def _structure(root: Path, copy: Path) -> list[dict]:
    descriptor = game_project_file(copy)
    if descriptor is None:
        return [finding("NO_SOURCE", "", "Choose a project with a .gbsproj or gbdk.json file.")]
    if len(descriptors.project_entries(root)[1]) != 1:
        return [finding("AMBIGUOUS_PROJECT", "", "Keep one project file at the game root.")]
    try:
        if not isinstance(json.loads(descriptor.read_text(encoding="utf-8-sig")), dict):
            raise ValueError
    except ValueError:
        return [finding("BAD_PROJECT", descriptor.name, f"Check the JSON in {descriptor.name}.")]
    if descriptor.name.lower() == descriptors.C_PROJECT_FILE and not any(
        path.suffix.lower() in (".c", ".s") for path in (copy / "src").rglob("*") if path.is_file()
    ):
        return [finding("NO_SOURCE", "src", "Put the C or assembly source files in src/.")]
    return []


def manifest(copy, names, checkpoint=None):
    files = []
    for name in names:
        if checkpoint:
            checkpoint()
        path = copy / name
        files.append({"path": name, "size": path.stat().st_size, "sha256": file_sha256(path)})
    return files


def prepare(
    root: Path,
    copy: Path,
    entry: dict,
    source: bool,
    written: dict | None = None,
    *,
    discover=None,
    repo=None,
    checkpoint=None,
) -> dict:
    problems, sources = publish_copy.snapshot(root, copy, source=source, checkpoint=checkpoint)
    result = {"problems": problems, "warnings": [], "manifest": [], "source": source, "rom": None}
    result["sources"] = sources
    if problems:
        return result
    if release.installed(root) is not None:
        problems.append(finding("NOT_YOURS", "", "Remix this installed game before sharing it."))
        return result
    if source:
        problems.extend(_structure(root, copy))
    build = entry.get("lastBuild")
    # Judge the original snapshot, before changing metadata or filtering the project's files.
    why = publish_ready.rom_problems(copy, build, sources)
    relative = layout.game_rom(copy)
    if not source and not why and game_project_file(copy) is None:
        # A ROM kept without a project still needs a successful matching build. A partial
        # project cannot prove freshness by dropping just its descriptor.
        inputs = ("src", "project", "assets", "plugins")
        if (
            game_project_file(root) is not None
            or any((root / folder).exists() for folder in inputs)
            or not isinstance(build, dict)
            or build.get("ok") is not True
            or build.get("sha256") != file_sha256(copy / relative)
        ):
            why.append(finding("ROM_OLD", relative, "Restore the project and build the game again."))
    result["original"] = release.payload_digest(copy, source=source, checkpoint=checkpoint)
    if written:
        publish_copy.write_release(copy, written)
        publish_copy.check_licence(copy, written, result)
        result["baseline"] = release.payload_digest(copy, source=source, checkpoint=checkpoint)
    else:
        result["baseline"] = result["original"]
    if why:
        if source:
            (copy / relative).unlink(missing_ok=True)
            result["warnings"].append(finding("ROM_OMITTED", relative, "ROM omitted. " + why[0]["message"]))
        else:
            problems.extend(why)
    else:
        result["rom"] = relative
    for item in layout_check.check(copy)["problems"]:
        if not source and item["code"] == "NO_SOURCE":
            continue
        if not written and item["code"] == "NOT_LAID_OUT":
            result["warnings"].append(item)
        else:
            problems.append(item)
    card = game_card.load(copy)
    metadata = problems if written else result["warnings"]
    status = game_card.status(copy, strict=True)
    if not status["complete"]:
        metadata.append(finding("CARD", "game.json", "Missing " + ", ".join(status["missing"]) + "."))
    metadata.extend(publish_ready.licence_problems(copy, card))
    if written:
        problems.extend(publish_ready.readme_problems(copy))
    elif game_files.replaceable(copy / "README.md"):
        # A starter README describes a different game and references template files outside the project.
        (copy / "README.md").unlink(missing_ok=True)
    if card:
        card.update(sourceAvailable=source, romAvailable=not why)
        if why:
            for field in ("rom", "romSha256", "builtWith"):
                card.pop(field, None)
        game_files.write_text(copy / "game.json", game_card.card_text(card))
    names = release.files(copy, source=source)
    if discover is not None and written and not problems:
        try:
            discover_listing.check_license(copy)
            card["coverSha256"] = discover_listing.stage_cover(copy)
            game_files.write_text(copy / "game.json", game_card.card_text(card))
            names.extend(
                discover_listing.stage(
                    root, copy, result["rom"], discover, written["notes"], repo=repo, version=written["version"]
                )
            )
            names.sort()
        except JobError as error:
            problems.append(finding(error.code, "", error.message))
    for name in names:
        if not name.isprintable() or "\\" in name:
            problems.append(finding("BAD_NAME", name, "Rename this file before sharing it."))
    files = result["manifest"] = manifest(copy, names, checkpoint)
    tree = [{"path": f["path"], "size": f["size"], "mode": "100644", "kind": "blob"} for f in files]
    tree_issues = install_git.tree_problems(
        tree, max_files=install_check.MAX_FILES, max_total=install_check.MAX_TOTAL_BYTES
    )
    # Keep path and portability findings here. The scan reports the same size and count limits
    # from the actual bytes, using the sharing tool's error codes.
    problems.extend(item for item in tree_issues if item["code"] not in ("TOO_MANY", "TOO_BIG"))
    scan = publish_scan.scan(copy, names, checkpoint=checkpoint)
    problems.extend(scan["blocking"])
    result["warnings"].extend(
        scan["warnings"] + publish_ready.readme_links(copy, names) + publish_ready.unused_assets(copy, names)
    )
    result["warnings"].extend(layout_check.check(root)["warnings"])
    if written and not problems and not why:
        problems.extend(publish_ready.installable(copy, source=source, names=names))
    return result
