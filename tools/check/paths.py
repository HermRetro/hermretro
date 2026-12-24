"""Shared generated-file and path-classification registries for check, CI and review tools."""

from __future__ import annotations

import re

# Matches plugin.yaml's `version:` line (used by release tools and CI change filtering).
VERSION_LINE = re.compile(r"^version:[ \t]*[\"']?([^\"'\s#]+)[\"']?.*$", re.MULTILINE)

# Generated files paired with source prefixes for impact narrowing.
PAIRED_GENERATED: dict[str, str | tuple[str, ...]] = {
    "desktop/plugin.js": "page/",
    "art/page.css": "page/",
    "player/frame-shim.js": ("page/frame/", "page/shared/player/"),
    "engine/dist/server.js": "engine/src/",
    "engine/contract/manifest.json": "engine/",
}

# Generated files derived from backend/plugin contracts (always require full checks).
CONTRACT_GENERATED: tuple[str, ...] = (
    "page/core/rpc-names.js",
    "page/core/tool-words.js",
    "backend/hermes/rpc_index.py",
)
CONTRACT_GENERATED_PREFIXES: tuple[str, ...] = tuple(
    path.removesuffix("js").removesuffix("py") for path in CONTRACT_GENERATED
)

# Every generated file committed alongside its source.
GENERATED_FILES: tuple[str, ...] = (*PAIRED_GENERATED, *CONTRACT_GENERATED)

# Shared path groups used by impact selection and CI change classification.
ROOT_DOCS: tuple[str, ...] = ("README.md", "AGENTS.md")
DOC_PREFIXES: tuple[str, ...] = (".agents/skills/", ".github/")
INTEGRATION_TESTS = "tests/integration/"
PAGE_UI_PREFIXES: tuple[str, ...] = (
    "page/pages/",
    "page/app/",
    "page/core/",
    "page/areas/",
    "page/shared/",
    "page/backgrounds/",
)

PAGE_OUTPUTS = frozenset(path for path, source in PAIRED_GENERATED.items() if source == "page/")


def documentation(name):
    return (
        name in ROOT_DOCS
        or name.startswith(DOC_PREFIXES)
        and name.endswith(".md")
        or name.startswith("page/")
        and name.endswith("/README.md")
    )


def tool_area(name):
    if name.startswith("tools/dev/studio/states/") and name.endswith(".json"):
        return "studio"
    if name.startswith(("tools/dev/studio/", "tools/dev/bench/", "tools/dev/mockup/")) and name.endswith(
        (".py", ".mjs")
    ):
        return name.split("/")[2]
    if name.startswith("tests/page/") and name.endswith(".mjs") and not name.endswith(".test.mjs"):
        return "page-fixtures"
    return None


# Desktop installation exercises the harness with a separate activation callback.
DESKTOP_FIXTURES = {"tests/page/harness.mjs", "tests/page/art-fixture.mjs", "tests/page/sdk-stub.mjs"}


def hermes_for(names):
    """Classify regular files only. A generated output cannot authorize its own skip."""
    page = False
    if not names:
        return "full"
    for name in names:
        if not name.isprintable() or name in CONTRACT_GENERATED or name.startswith(INTEGRATION_TESTS):
            return "full"
        if documentation(name) or tool_area(name) or name in PAGE_OUTPUTS:
            continue
        if name.startswith("tests/") and name.endswith((".py", ".test.mjs")):
            continue
        if name.startswith(PAGE_UI_PREFIXES) and name.endswith((".js", ".jsx")):
            page = True
            continue
        return "full"
    if PAGE_OUTPUTS.intersection(names) and not page:
        return "full"
    return "install" if page or DESKTOP_FIXTURES.intersection(names) else "scan"
