"""One conservative plan for the developer loop and Actions. No path is a shell command."""

from __future__ import annotations

import json
import subprocess
from dataclasses import asdict, dataclass
from pathlib import Path

from check import dependencies, unit_home
from check.common import ROOT

PARTS = ("author", "compiler", "repeat", "play")
FOCUS = ("capture", "emulator", "compiler")
GENERATED = {
    "desktop/plugin.js": "page/",
    "player/frame-shim.js": ("page/frame/", "page/shared/player/"),
    "engine/dist/server.js": "engine/src/",
    "engine/contract/manifest.json": "engine/",
}
# These boundaries include relationships invisible to imports (RPC dispatch, JS bundles, worker
# processes, the capture protocol and the files the player serves). An unmapped change is full.
CAPTURE = (
    "engine/native/capture/",
    "engine/src/device-capture/",
    "engine/src/device/native-",
    "tools/engine/compare_capture.",
    "tools/engine/replay_capture.",
    "tools/engine/capture_approval.",
)
CAPTURE_TESTS = {
    "tests/engine/device/native-capture-session.test.mjs",
    "tests/engine/device-capture/native-client.test.mjs",
    "tests/engine/device-capture/native-replay.test.mjs",
}
NATIVE_TEST = ("native-capture", "native-replay", "native-client", "native-timing", "linux-helper", "chromatic-service")
ENGINE = {
    "skins": ("player-", "web-preview", "native-capture-routes"),
    "player": ("player-", "direct-player", "web-preview", "recording-", "native-capture-routes", "native-client"),
    "device": ("chromatic-", "player-flash", "web-preview-flash", "linux-helper", "native-capture-routes"),
    "capture": (*NATIVE_TEST, "player-", "web-preview", "entry."),
    "emulator": ("emulator-", "player-", "recording-", "web-preview", "direct-player", "step-watch", "entry."),
    "compiler": ("build", "bundled-compiler", "c-", "web-build", "toolchain-prepare", "entry."),
    "c-templates": ("c-game-", "c-sample-", "c-pieces-"),
}
# The library's tests and those of the features that grew out of it.
GAMES = (
    "tests.backend.game.",
    "tests.backend.library.",
    "tests.backend.install.",
    "tests.backend.build.",
    "tests.backend.publish.",
    "tests.backend.contributions.",
    "tests.backend.device.",
    "tests.backend.benchmark.test_keep",
)
PYTHON = {
    "skins": ("tests.backend.player.",),
    "backgrounds": ("tests.backend.assets.",),
    "player": ("tests.backend.player.", *GAMES, "tests.engine.", "tests.tools.engine."),
    "device": (
        "tests.backend.broker.",
        *GAMES,
        "tests.backend.hermes.",
        "tests.engine.",
        "tests.tools.engine.",
    ),
    "acceptance": ("tests.tools.ci.", "tests.tools.check.test_check_acceptance"),
    "capture": (
        "tests.engine.",
        "tests.tools.engine.",
        "tests.backend.player.test_capture",
        "tests.backend.broker.test_page_flash",
        "tests.backend.hermes.test_hardware",
        "tests.backend.device.test_device",
        "tests.backend.device.test_flash",
    ),
    "compiler": (
        "tests.engine.",
        "tests.tools.engine.",
        "tests.backend.toolchain.",
        "tests.backend.hermes.test_c_game",
    ),
    "emulator": ("tests.engine.", "tests.tools.engine.", "tests.backend.player.", *GAMES),
    "skills": ("tests.backend.hermes.", *GAMES, "tests.tools.engine."),
    "page": ("tests.backend.player.", "tests.backend.hermes.test_image"),
    "publishing": (*GAMES, "tests.backend.hermes.", "tests.backend.broker."),
}
# Input files read directly by tests, outside the import graph.
READERS = {
    "engine/src/build/c-diagnostics.js": "tests.backend.library.test_new_game_kind",
    "page/shared/art/providers/": "tests.backend.setup.test_page_art",
    "art/": "tests.backend.setup.test_page_art",
    ".agents/skills/hermretro-dev-page/references/build-page.md": "tests.backend.assets.test_asset_versions",
    "skills/game-planning/templates/TEST-PLAN.md": "tests.backend.benchmark.test_driver_complete",
    "tests/engine/c-real/c-sample-game-real.test.mjs": "tests.backend.hermes.test_c_game_skill",
}
ENGINE_INVARIANTS = {
    "tests/engine/shared.test.mjs",
    "tests/engine/imports.test.mjs",
    "tests/engine/engine-root.test.mjs",
}
# These features communicate via hooks, events and RPC names. Their subscribers may have
# no static imports, so retain every Python module, page scenario and acceptance group.
SERVICES = {"broker", "backend", "hermes", "installation", "toolchain"}
JOBS = ("unit", "compatibility", "engine", "page", "lint", "scan", "validate", "install", "update", "macos")


@dataclass(frozen=True)
class Plan:
    areas: list[str]
    reason: str
    checks: list[str]
    jobs: list[str]
    parts: list[str]
    # None means whole suite, [] means the suite was not requested.
    modules: list[str] | None = None
    engine: list[str] | None = None
    page: list[str] | None = None

    def coverage(self, root=ROOT):
        totals = {
            "unit": len(unit_home.test_modules(root)),
            "engine": len(list(root.glob("tests/engine/**/*.test.mjs"))),
            "page": len(list(root.glob("tests/page/**/*test*.mjs"))),
        }
        suites = {"unit": self.modules, "engine": self.engine, "page": self.page}
        return {
            name: {"selected": total if suites[name] is None else len(suites[name]), "total": total}
            for name, total in totals.items()
        }

    def report(self, machine=False) -> str:
        if machine:
            return json.dumps({**asdict(self), "coverage": self.coverage()}, sort_keys=True)

        counts = ", ".join(f"{name} {row['selected']}/{row['total']}" for name, row in self.coverage().items())

        return "\n".join(
            [
                f"Areas: {', '.join(self.areas)} ({self.reason})",
                "Checks: " + ", ".join(self.checks),
                f"Test files selected: {counts}",
                "Jobs: " + ", ".join(self.jobs),
                "Skip: " + (", ".join(j for j in JOBS if j not in self.jobs) or "none"),
                "Acceptance: " + (", ".join(self.parts) or "none"),
            ]
        )


def full(reason: str) -> Plan:
    return Plan(
        ["full"],
        reason,
        ["unit", "bundle", "engine", "lint", "page", "credentials", "scan", "acceptance"],
        list(JOBS),
        list(PARTS),
    )


def git(root, *args):
    return subprocess.check_output(["git", *args], cwd=root, stderr=subprocess.PIPE).decode("utf-8")


def paths(root, *args):
    return set(git(root, *args).split("\0")) - {""}


def changes(root, base, local=True):
    old = git(root, "rev-parse", "--verify", "--end-of-options", base + "^{commit}").strip()
    if local:
        old = git(root, "merge-base", old, "HEAD").strip()
    diff = ("diff", "--no-ext-diff", "--no-renames", "--name-only", "-z")
    names = paths(root, *diff, old, "HEAD", "--")
    if local:
        names |= paths(root, *diff, "--cached", "HEAD", "--")
        names |= paths(root, *diff, "--")
        names |= paths(root, "ls-files", "--others", "--exclude-standard", "-z")
    return names


def area(name):
    if name.startswith("skills/"):
        return "skills"
    if name.startswith("tests/integration/"):
        return "full"
    if name.startswith("tests/acceptance/"):
        return "acceptance"
    if name.startswith("player/skins/"):
        return "skins"
    if name.startswith(("player/web/", "page/frame/", "page/shared/player/")):
        return "player"
    if name.startswith(("page/backgrounds/", "page/core/background.js", "page/app/background-layer.js")):
        return "backgrounds"
    if name in ("README.md", "AGENTS.md", "CONTRIBUTING.md") or (
        name.startswith((".agents/skills/", ".github/")) and name.endswith(".md")
    ):
        return "docs"
    if name.startswith(("backend/publish/", "tests/backend/publish/")) and not name.startswith(
        "backend/publish/gateway/"
    ):
        return "publishing"
    if (
        name.startswith(CAPTURE)
        or name.startswith("tests/engine/")
        and any(part.startswith(NATIVE_TEST) for part in name.split("/")[2:])
    ):
        return "capture"
    if name.startswith("engine/src/device/"):
        return "device"
    if name.startswith(("backend/broker/", "backend/hermes/", "backend/toolchain/")):
        return name.split("/")[1]
    if name.startswith("backend/setup/"):
        return "installation"
    if name.startswith(
        (
            "backend/assets/",
            "backend/history/",
            "backend/library/",
            "backend/install/",
            "backend/build/",
            "backend/publish/",
            "backend/contributions/",
            "backend/device/",
            "backend/game/",
            "backend/runs/",
            "backend/benchmark/",
        )
    ):
        return "backend"
    if name.startswith(("engine/src/emulator/", "engine/scripts/emulator_worker/", "engine/src/recording/")):
        return "emulator"
    if name.startswith("engine/src/build/"):
        return "compiler"
    if name.startswith(("page/core/rpc-names.", "page/core/tool-words.")):
        return "full"
    if name.startswith(("page/", "art/")):
        return "page"
    if name.startswith("tests/page/") and name.endswith(".test.mjs"):
        return "page-tests"
    if name.startswith("tests/engine/") and name.endswith(".test.mjs"):
        return "engine-tests"
    if (
        name.startswith("tests/")
        and not name.startswith("tests/acceptance/")
        and name.endswith(".py")
        and Path(name).name.startswith("test")
    ):
        return "unit-tests"
    return "full"


def select(root, names, files, focus=None):
    if focus is not None and focus not in FOCUS:
        raise ValueError("unknown test group")
    if not focus:
        if not names:
            return full("no change to compare")
        if names - files:
            return full("removed or moved file")
        source = names - GENERATED.keys()
        for name in names & GENERATED.keys():
            if not any(path.startswith(GENERATED[name]) for path in source):
                return full("unpaired generated file")
        areas = {area(name) for name in source}
        if any(name.startswith("skills/c-game-development/templates/") for name in source):
            areas.add("c-templates")
        if "full" in areas:
            return full("shared contract, infrastructure or unclassified path")
        try:
            related = dependencies.consumers(root, source, files)
        except (ValueError, SyntaxError, KeyError):
            return full("dynamic or unrecognized import")
        if any(p.startswith(("engine/src/device-capture/", "engine/src/device/native-")) for p in related):
            areas.add("capture")
    else:
        areas = {focus}
        related = set()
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
    for group in areas & ENGINE.keys():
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
    if areas & {"page", "emulator", "publishing", "player", "device", "skins", "backgrounds", *SERVICES}:
        page = None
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
        "skills/game-development/references/custom-scene-types.md",
        "skills/game-development/references/event-cookbook.md",
        "skills/game-development/references/shooting.md",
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
        if any((root / name).is_symlink() or not (root / name).is_file() for name in names):
            return full("missing file or changed symlink")
        return select(root, names, files, focus)
    except (OSError, ValueError, SyntaxError, KeyError, subprocess.CalledProcessError):
        return full("unavailable history or uncertain dependencies")
