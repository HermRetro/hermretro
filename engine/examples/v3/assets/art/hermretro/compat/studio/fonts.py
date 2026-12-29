"""Read the sheet and optional font mapping from the imported snapshot."""

import re

from .catalog import string
from .files import document
from .maps import image


def register(catalog, ui, uid, *, default=False):
    row = catalog.get("font", string(uid, "font id"))
    name = catalog.name("font", uid)
    if name not in ui.faces:
        picture = image(catalog, "font", uid)
        path = catalog.paths["font", uid].removesuffix(".png.gbsres") + ".json"
        info = document(catalog.files[path], path) if catalog.files.get(path) else {}
        mapping = info.get("mapping", row.get("mapping"))
        table = info.get("table")
        first = 32 if picture.height < 128 else 0
        ui.font(name, picture, first=first, mapping=mapping, table=table, default=default)
    return f"hr_set_font(FONT_{name})"


def initialize(catalog, ui):
    fonts = catalog.by_type["font"]
    if fonts:
        uid = catalog.options.get("defaultFontId") or next(iter(fonts))
        register(catalog, ui, uid, default=True)


def inline(catalog, ui, text):
    def insert(match):
        uid = match[1]
        register(catalog, ui, uid)
        return f"!F:{catalog.name('font', uid)}!"

    return re.sub(r"!F:([^!\s]{1,128})!", insert, text)
