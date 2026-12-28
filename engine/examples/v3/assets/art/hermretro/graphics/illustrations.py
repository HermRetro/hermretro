"""CGB-only full-screen stills with alternating palette banks per eight scanlines."""

from ..compiler.contract import ident, number
from ..compiler.emit import array, module
from .pixels import planar, word
from .quantize import convert


class Illustrations:
    def __init__(self, game):
        self.game = game
        self.frames = {}

    def add(self, name, image, *, protect=(), dither=False, proof=None, duration=0):
        if ident(name) in self.frames:
            raise ValueError(f"Duplicate illustration {name}")
        if self.game.target != "gbc":
            raise ValueError(
                "Illustrations need target='gbc'. Use a regular background for compatible games."
            )
        number(duration, 0, 65535, "illustration duration")
        self.game.use("illustration")
        self.frames[name] = convert(
            image, cache=self.game.art.cache, slots=4, bands=True, protect=protect, dither=dither, proof=proof
        )
        self.game.art.reports[name] = self.frames[name].report()
        return f"hr_picture(PICTURE_{name}, {duration}u)"

    def compile(self, out, plan):
        if "illustration" not in plan.packages:
            return
        number(len(self.frames), 1, 128, "illustrations")
        cases = []
        for i, (name, frame) in enumerate(self.frames.items()):
            fn = f"void hr_load_picture_{name}(void) BANKED"
            cases.append(f"case PICTURE_{name}: hr_load_picture_{name}(); break;")
            out.header += f"\n#define PICTURE_{name} {i}\n{fn};"
            attrs = [(n & 7) | (8 if j >= 256 else 0) for j, n in enumerate(frame.indices)]
            data = b"".join(planar(tile) for tile in frame.patterns)
            inks = [word(c) for colors in frame.palettes for c in colors]
            out.files[f"game_picture_{name}.c"] = module(
                array("hr_image_tiles", data, private=True)
                + array("hr_image_attrs", attrs, private=True)
                + array("hr_image_inks", inks, "uint16_t", private=True)
                + f"""
{fn} {{
    memcpy(hr_inks,hr_image_inks,sizeof(hr_image_inks));
    set_bkg_data(0,0,hr_image_tiles);
    VBK_REG=VBK_ATTRIBUTES;
    set_bkg_data(0,104,hr_image_tiles+4096);
    set_bkg_tiles(0,0,20,18,hr_image_attrs);
    VBK_REG=VBK_TILES;
}}
"""
            )
            plan.charge("illustration", "rom", len(data) + len(attrs) + len(inks) * 2)
        out.header += f"""
#define HR_PICTURES {len(self.frames)}
extern uint8_t picture;
extern uint16_t hr_inks[288];
void hr_picture(uint8_t id,uint16_t duration) BANKED;
"""
        out.files["game_pictures.h"] = (
            array("hr_bitmap_map", [i & 255 for i in range(360)], private=True)
            + f"""
static void load_picture(uint8_t id) {{
    switch(id) {{
        {chr(10).join(cases)}
    }}
    set_bkg_tiles(0,0,20,18,hr_bitmap_map);
}}
"""
        )
