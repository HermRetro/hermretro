"""Material bits and built-in map symbols shared by authoring and validation."""

MATERIALS = (
    "solid",
    "ledge",
    "hurt",
    "water",
    "ice",
    "ladder",
    "breakable",
    "left",
    "right",
    "rise",
    "fall",
    "bounce",
    "mud",
    "metal",
    "rope",
    "trigger",
)
DEFAULTS = {
    "#": ("solid", "33333333 32222221 22212222 11111111 12111121 11121111 11111111 11111111"),
    "=": ("ledge", "33333333 22222222 11111111 ........ ........ ........ ........ ........"),
    "^": ("hurt", "........ ........ ...3.... ...3...3 ..232.23 ..232.23 .1232123 11222122"),
    "~": ("water", "........ 22...22. ..222..2 11111111 11111111 11211111 11111111 11111121"),
}


def mask(kinds):
    if not isinstance(kinds, str):
        raise ValueError("Give material names as text, e.g. 'solid ice' or 'ledge'")
    value = 0
    for kind in kinds.replace("|", " ").split():
        if kind not in MATERIALS:
            raise ValueError(f"Unknown material {kind}. Choose from {', '.join(MATERIALS)}.")
        value |= 1 << MATERIALS.index(kind)
    return value
