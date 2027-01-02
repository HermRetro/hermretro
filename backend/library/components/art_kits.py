"""HermRetro Engine art kits install editable, offline generators independently of the game loop."""

from .. import source_files
from ...system import paths
from .catalog import GENERATORS
from .shipped import Component

LETTERING = "kit:lettering"
ART = "kit:art"
_LABELS = (*GENERATORS["pixel_art"], *GENERATORS[LETTERING], "art/gbatlas.py")
_FILES = {LETTERING: _LABELS, ART: (*_LABELS, "art/gbactors.py", "art/gbpalette.py", *GENERATORS["kit:illustration"])}
SUMMARIES = {
    LETTERING: Component(
        "Bare C fonts, 2bpp tiles and two-bank GBC maps",
        "Use art.gbatlas label and pack in chromatic_project_script. See engine-authoring references/bare.md.",
        "Offline only. Choose which data to include in the ROM.",
        keywords="glyphs lettering tilemap HUD pixel art tile packing",
    ),
    ART: Component(
        "Bare C sprites, maps, palettes and fonts",
        "Use art.gbactors poses for sprites, art.gbatlas pack_many for shared maps. Check art.gbpalette preflight(pixels, palettes) before fit. See engine-authoring references/bare.md.",
        "Offline. Shares flipped tiles and keeps sprite data separate from backgrounds.",
        keywords="bare sprites actor poses 2bpp VRAM scene art kit",
    ),
}


def describe(name):
    return {
        "id": name,
        "files": sorted(_FILES[name]),
        "use": SUMMARIES[name].use,
        "cost": SUMMARIES[name].cost,
    }


def install(name, root, authorize, *, preview):
    """Allow a repeat or a partial copy, without overwriting a maker's edits."""
    files = {path: source_files.read(paths.ENGINE_ROOT / "kits" / path) for path in _FILES[name]}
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
        return {"kit": name, "files": sorted(missing), "retired": []}
    if missing:
        authorize(sorted(missing))
        source_files.apply_changes((root / path, None, data) for path, data in missing.items())
    return {"kit": name, "changed": sorted(missing), "use": SUMMARIES[name].use}
