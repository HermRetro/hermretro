"""The V3 art kit copies the existing offline generators, independent of the game loop."""

from .. import source_files
from .catalog import GENERATORS, packaged
from .shipped import Component, SHIPPED

NAME = "kit:lettering"
PARTS = (*SHIPPED[NAME].dependencies, NAME)
SUMMARY = Component(
    "Bare C fonts, 2bpp tiles and two-bank GBC maps",
    "Use art.gbatlas label and pack in chromatic_project_script. See engine-v3 references/bare.md.",
    "Offline only. Choose which data to include in the ROM.",
    keywords="glyphs lettering tilemap HUD pixel art tile packing",
)


def describe():
    return {
        "id": NAME,
        "files": sorted(path for part in PARTS for path in GENERATORS[part]),
        "use": SUMMARY.use,
        "cost": SUMMARY.cost,
    }


def install(root, authorize, *, preview):
    """Allow a repeat or a partial copy, without overwriting a maker's edits."""
    files = {path: text.encode() for part in PARTS for path, text in packaged(part).items()}
    authorize(sorted(files))
    missing = {}
    for path, data in files.items():
        try:
            existing = source_files.read(root / path)
        except FileNotFoundError:
            missing[path] = data
        else:
            if existing != data:
                raise ValueError(f"{path} already differs. Keep the edited generator or rename it first.")
    if preview:
        return {"kit": NAME, "files": sorted(missing), "retired": []}
    if missing:
        authorize(sorted(missing))
        source_files.apply_changes((root / path, None, data) for path, data in missing.items())
    return {"kit": NAME, "changed": sorted(missing), "use": SUMMARY.use}
