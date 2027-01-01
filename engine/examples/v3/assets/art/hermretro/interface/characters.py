"""Optional byte-to-tile tables for changing initials, identifiers and custom symbols."""

from ..compiler.emit import array, module
from ..graphics.pixels import block


def alphabet(chars):
    if not isinstance(chars, str) or not chars or any(not 32 <= ord(c) <= 255 for c in chars):
        raise ValueError("Supply one or more character codes from 32 to 255, such as g.ui.charset('ABC')")
    return tuple(sorted(set(chars)))


def compile_characters(ui, layouts, out, plan):
    fonts = {}
    for layout in layouts:
        for font in layout.fonts:
            if font.codes:
                fonts[font.name] = font
    if not fonts:
        return
    chars = ui.alphabet or tuple(map(chr, range(32, 127)))
    first, last = ord(chars[0]), ord(chars[-1])
    stride = last - first + 1
    glyphs = []
    try:
        for face in ui.faces:
            font = fonts.get(face)
            table = [256] * stride
            if font:
                for c in chars:
                    if c in font.glyphs or font.face and c in font.face.glyphs:
                        # %c is a byte in the active font, independent of input text mapping.
                        table[ord(c) - first] = font.tile(block(font.piece(c), 0, 0))
                    elif ui.alphabet:
                        raise ValueError(f"Font {face} lacks character {c!r} in g.ui.charset")
            glyphs.extend(table)
    except ValueError as exc:
        if "256 background tiles" in str(exc):
            raise ValueError(f"{exc} Limit variable characters with g.ui.charset('ABC').") from exc
        raise
    index = f"(uint16_t)HR_GLYPH_FACE*{stride}u+" if len(ui.faces) > 1 else ""
    plan.charge("interface", "rom", len(glyphs) * 2)
    out.header += "\nuint8_t hr_character(uint8_t code) BANKED;\n"
    out.files["game_characters.c"] = module(
        array("characters", glyphs, "uint16_t", private=True)
        + f"""
uint8_t hr_character(uint8_t code) BANKED {{
    if (code >= {first} && code <= {last}) {{
        uint16_t tile = characters[{index}code-{first}];
        if (tile < 256u) return tile;
    }}
    overflow |= 64;
    return 0;
}}"""
    )
