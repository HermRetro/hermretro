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
)
CONTRACT_GENERATED_PREFIXES: tuple[str, ...] = tuple(path.removesuffix("js") for path in CONTRACT_GENERATED)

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
