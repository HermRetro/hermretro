"""Select checks using feature ownership plus the reverse dependency graph."""

import subprocess
from pathlib import Path
from check import unit_home
from check.common import ROOT
from check.paths import PAIRED_GENERATED as GENERATED, hermes_for, PAGE_OUTPUTS
from . import dependencies, ownership
from .changes import changes, paths
from .features import (
    area,
    TOOLS,
    ENGINE_DOMAINS,
    CAPTURE_TESTS,
    ENGINE,
    ENGINE_INVARIANTS,
    FOCUS,
    JOBS,
    PARTS,
    PYTHON,
    READERS,
    SERVICES,
)
from .report import Plan, full


def select(root, names, files, focus=None, *, read=None, modules=None):
    if focus is not None and focus not in FOCUS:
        raise ValueError("unknown test group")
    if read is None:

        def read(path):
            return (root / path).read_text(encoding="utf-8")

    if not focus:
        if not names:
            return full("no change to compare")
        if names - files:
            return full(f"removed or moved file {min(names - files)!r}")
        source = names - GENERATED.keys()
        for name in sorted(names & GENERATED.keys()):
            if not any(
                path.startswith(GENERATED[name])
                and (name not in PAGE_OUTPUTS or path.endswith((".js", ".jsx", ".png", ".glyphs")))
                for path in source
            ):
                return full(f"unpaired generated file {name!r}")
        areas = {area(name) for name in source}
        if any(name.startswith("skills/c-game-development/templates/") for name in source):
            areas.add("c-templates")
        if "full" in areas:
            return full(
                f"shared contract, infrastructure or unclassified path {min(n for n in source if area(n) == 'full')!r}"
            )
        try:
            related = dependencies.consumers(root, source, files, read=read)
        except (ValueError, SyntaxError, KeyError) as exc:
            return full(f"dynamic or unrecognized import {str(exc)!r}")
        if any(p.startswith(("engine/src/device-capture/", "engine/src/device/native-")) for p in related):
            areas.add("capture")
    else:
        areas = {focus}
        related = set()
    domains = {d for d in ENGINE_DOMAINS if "engine-" + d in areas}
    if domains:
        # Compiled server users and worker calls still need integration coverage.
        areas.add("engine-runtime")
    if modules is None:
        modules = unit_home.test_modules(root)
    prefixes = ("tests.repo.", *(p for group in areas for p in PYTHON.get(group, ())))
    prefixes += tuple(module for prefix, module in READERS.items() if any(n.startswith(prefix) for n in names))
    if areas & set(FOCUS):
        prefixes += (
            "tests.backend.system.",
            "tests.backend.toolchain.test_prepared",
            "tests.backend.toolchain.test_provision",
            "tests.backend.setup.test_device_cli_approval",
        )
    selected = [m for m in modules if m.startswith(prefixes) or m.replace(".", "/") + ".py" in related]
    if any(m.replace(".", "/") + ".py" in related and not m.startswith("tests.repo.") for m in modules):
        areas.add("unit-tests")
    for tool in sorted(areas & TOOLS):
        if not any(m.startswith(f"tests.tools.dev.{tool}.") for m in selected):
            return full(f"missing tests for {tool}")
    if not any(m.startswith("tests.repo.") for m in selected):
        return full("repository tests missing")
    if any(area(n) == "unit-tests" and n[:-3].replace("/", ".") not in selected for n in names):
        return full("undiscovered Python test")
    if "capture" in areas and not files.issuperset(CAPTURE_TESTS):
        return full("missing capture client test")
    engine = set()
    if focus or any(path.startswith("engine/src/") for path in names):
        if not files >= ENGINE_INVARIANTS:
            return full("missing engine architecture tests")
        engine.update(ENGINE_INVARIANTS)
    if "player-service" in areas or domains:
        scoped = ownership.direct_suite("engine", source, related, files, read)
        engine.update(scoped or (p for p in files if p.startswith("tests/engine/") and p.endswith(".test.mjs")))
    for group in sorted(areas & ENGINE.keys()):
        tests = {
            p
            for p in files
            if p.startswith("tests/engine/") and p.endswith(".test.mjs") and Path(p).name.startswith(ENGINE[group])
        }
        if not tests:
            return full("missing engine group")
        engine.update(tests)
    engine.update(p for p in related if p.startswith("tests/engine/") and p.endswith(".test.mjs"))
    page = sorted(p for p in related if p.startswith("tests/page/") and p.endswith(".test.mjs"))
    # The bundled UI, shared storage and navigation cross page boundaries at runtime.
    if areas & {
        "page-fixtures",
        "page",
        "emulator",
        "publishing",
        "player",
        "device",
        "skins",
        "backgrounds",
        *SERVICES,
    }:
        page = None
        if areas == {"page"}:
            page = ownership.direct_suite("page", source, related, files, read)
    checks = {"unit", "credentials", "scan"}
    jobs = {"unit", "scan"}
    parts = set()
    if areas - {"docs"}:
        jobs.add("lint")
        checks.add("lint")
    if engine:
        jobs.add("engine")
        checks.add("engine")
    if page is None or page:
        jobs.add("page")
        checks.update(("page", "bundle"))
    if areas & {"unit-tests", *FOCUS, "engine-tests", "skills", "publishing", "player", "device", *SERVICES}:
        jobs.update(("compatibility", "macos"))
    if areas & {"skills", "page", *FOCUS, "publishing", "player", "device", *SERVICES}:
        jobs.add("install")
    if areas & {"skills", "publishing", *FOCUS, "player", "device", *SERVICES}:
        jobs.update(("validate", "update"))
    # CG1 supplies the real toolchain and rejects skipped C tests. Other groups run
    # documented examples, or exercise the same worker via different broker calls.
    if areas & {"publishing", "c-templates"} or any(
        n.startswith("tests/engine/c-real/") or n.startswith("skills/") and n.endswith("/SKILL.md") for n in related
    ):
        parts.add("compiler")
    if names & {
        "skills/game-planning/references/gb-studio-sound.md",
        "tests/engine/fixtures/authoring/custom-scene-types.md",
        "tests/engine/fixtures/authoring/event-cookbook.md",
        "tests/engine/fixtures/authoring/shooting.md",
    }:
        parts.add("author")
    if "skills/rom-debugging/references/plan-replay.md" in names:
        parts.add("play")
    if areas & {"player", "device"}:
        parts.add("play")
    # All four groups drive the shared worker, including the collision check in repeat.
    if areas & {"emulator", "compiler", "acceptance", *SERVICES}:
        parts.update(PARTS)
    if parts:
        checks.add("acceptance")
    if not focus:
        policy = hermes_for(names)
        if "tools/ci/desktop-install.mjs" in related:
            jobs.add("install")
        if policy == "full":
            jobs.update(("validate", "install", "update"))
        elif policy == "install":
            jobs.add("install")
    return Plan(
        sorted(areas),
        "focused" if focus else f"{len(names)} changed files",
        sorted(checks),
        [j for j in JOBS if j in jobs],
        [p for p in PARTS if p in parts],
        None if areas & SERVICES else selected,
        sorted(engine),
        page,
    )


def plan(base="origin/dev", *, root=ROOT, focus=None, local=True):
    try:
        names = set() if focus else changes(root, base, local)
        extra = ("--others", "--exclude-standard") if local else ()
        files = paths(root, "ls-files", "-z", "--cached", *extra)
        for name in sorted(names):
            if (root / name).is_symlink() or not (root / name).is_file():
                return full(f"missing file or changed symlink {name!r}")
        return select(root, names, files, focus)
    except (OSError, ValueError, SyntaxError, KeyError, subprocess.CalledProcessError):
        return full("unavailable history or uncertain dependencies")
