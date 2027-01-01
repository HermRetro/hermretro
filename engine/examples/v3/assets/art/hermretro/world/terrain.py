"""Material bits and built-in map symbols shared by authoring and validation."""

from ..compiler.emit import array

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
# Keep the original 16-bit native material API. Only rooms with extra
# geometry need a second table, shared across all instances of a tile.
SHAPES = ("ceiling", "wall_left", "wall_right", "half_low", "half_high", "tagged")
PROPERTIES = MATERIALS + SHAPES


def bit(name):
    return 1 << PROPERTIES.index(name)


HALVES = bit("half_low") | bit("half_high")
SIDES = bit("wall_left") | bit("wall_right") | bit("ceiling")


def surface(bits):
    """The first four bits match Studio's top, bottom, left and right faces."""
    return ((bits >> 1) & 1) | ((bits >> 16) << 1)


def properties(records, header, plan):
    """Emit optional geometry without changing the size of the material table."""
    flags = 0
    for _, _, kinds in records:
        flags |= kinds
    for name in MATERIALS:
        header.append(f"#define MAT_{name.upper()} {bit(name)}u")
    header.append(f"#define HR_TERRAIN_MASK {flags & 0xFFFF}u")
    for name in PROPERTIES:
        if flags & bit(name):
            header.append(f"#define HR_TERRAIN_{name.upper()} 1")
    if flags & mask("rise fall"):
        header.append("#define HR_SLOPES 1")
    if flags & SIDES:
        header.append("#define HR_SIDE_WALLS 1")
    if flags & HALVES:
        header.append("#define HR_SHALLOW 1")
        header.append("uint8_t hr_half(int16_t x, int16_t y) BANKED;")
    if flags & bit("tagged"):
        header.append("uint8_t hr_tagged(int16_t x, int16_t y) BANKED;")
    else:
        header.append("#define hr_tagged(x,y) ((void)(x), (void)(y), 0u)")
    if flags & (SIDES | bit("ledge")):
        header.append("uint8_t hr_edge(int16_t x, int16_t y, uint8_t span, uint8_t face) BANKED;")
    for name in ("ledge", *SHAPES):
        header.append(f"#define FACE_{name.upper()} {surface(bit(name))}u")
    data = array("hr_kinds", [row[2] & 0xFFFF for row in records], "uint16_t")
    if flags >> 16:
        header.append("extern const uint8_t hr_shapes[];")
        plan.charge("world", "rom", len(records))
        data += array("hr_shapes", [surface(row[2]) for row in records])
    return data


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
        if kind not in PROPERTIES:
            raise ValueError(f"Unknown material {kind}. Choose from {', '.join(PROPERTIES)}.")
        value |= bit(kind)
    modifiers = value & HALVES
    if modifiers and (modifiers == HALVES or bool(value & bit("rise")) == bool(value & bit("fall"))):
        raise ValueError("Use half_low or half_high with exactly one of rise or fall.")
    return value
