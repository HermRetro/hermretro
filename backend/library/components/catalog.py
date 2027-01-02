"""Editable generator files used by the Game Boy authoring tools."""

GENERATORS = {
    "kit:lettering": ("art/gbfont.py",),
    "kit:illustration": ("art/gbpaint.py",),
    "kit:sprite_sheet": ("art/gbsheet.py",),
    "kit:search_batches": ("art/gbbatch_search.py",),
    "pixel_art": ("art/gbart.py", "art/gbtiles.py", "art/gbexport.py"),
    "kit:tilemaps": ("art/gbmap.py",),
    "kit:art_preview": ("art/gbpreview.py",),
    "kit:world": ("art/gbworld.py",),
    "kit:composer": ("art/gbmusic.py",),
    "kit:asset_batch": ("art/gbbatch.py",),
}
ART_FILES = {path: name for name, files in GENERATORS.items() for path in files}
