"""Domain ownership and runtime boundaries the import graph cannot express."""

from pathlib import Path
from check.paths import CONTRACT_GENERATED_PREFIXES, INTEGRATION_TESTS, documentation, tool_area
from .partition import PARTS as PARTS

FOCUS = ("capture", "emulator", "compiler")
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
TOOLS = {"studio", "bench", "mockup"}
ENGINE_DOMAINS = {
    "assets",
    "authoring",
    "debug",
    "events",
    "graphics",
    "preview",
    "project",
    "tilemaps",
    "tool-domains",
    "web-annotations",
    "world",
}
PYTHON = {
    **{tool: ("tests.tools.dev.",) for tool in TOOLS},
    "page-fixtures": ("tests.tools.check.test_check_page", "tests.backend.setup.test_page_art"),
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
SERVICES = {"engine-runtime", "player-service", "broker", "backend", "hermes", "installation", "toolchain"}
JOBS = ("unit", "compatibility", "engine", "page", "lint", "scan", "validate", "install", "update", "macos")


def area(name):
    if name.startswith(("skills/", "tests/engine/fixtures/authoring/")):
        return "skills"
    if name.startswith(INTEGRATION_TESTS):
        return "full"
    if name.startswith("tests/acceptance/"):
        return "acceptance"
    if name.startswith("player/skins/"):
        return "skins"
    if name.startswith(("player/web/", "page/frame/", "page/shared/player/")):
        return "player"
    if name.startswith(("page/backgrounds/", "page/core/background.js", "page/app/background-layer.js")):
        return "backgrounds"
    if tool := tool_area(name):
        return tool
    if documentation(name):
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
    if name.startswith("engine/src/") and name.split("/")[2] in ENGINE_DOMAINS:
        return "engine-" + name.split("/")[2]
    if name.startswith("backend/player/"):
        return "player-service"
    if name.startswith("engine/src/build/"):
        return "compiler"
    if name.startswith(CONTRACT_GENERATED_PREFIXES):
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
