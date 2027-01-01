"""Animate a tile's VRAM slot, preserving the map cells and their collision data."""

from dataclasses import dataclass

from ..compiler.contract import ident, number
from ..compiler.emit import array, module
from .pixels import pixels, planar


@dataclass
class Cycle:
    name: str
    frames: list
    speed: int
    when: str

    def emit(self, out):
        # Private data is only visible from the bank that queues the transfer.
        name = self.name
        fn = f"void hr_cycle_{name}(void) BANKED"
        out.header += f"\n{fn};"
        gate = "" if self.when == "1" else f"if (!({self.when})) return;"
        out.files[f"game_cycle_{name}.c"] = module(
            array("hr_tile_frames", b"".join(self.frames), private=True)
            + f"""
{fn} {{
    static uint8_t hr_tile_phase, hr_tile_delay = {self.speed};
    {gate}
    if (hr_tile_delay && --hr_tile_delay) return;
    if (uploads == HR_UPLOAD_JOBS) return;
    if (++hr_tile_phase == {len(self.frames)}) hr_tile_phase=0;
    hr_transfer(TILE_{name}, 1, hr_tile_frames + ((uint16_t)hr_tile_phase << 4), 0);
    hr_tile_delay={self.speed};
}}
"""
        )
        return f"    hr_cycle_{name}();"


class Cycles:
    def __init__(self, game):
        self.game = game
        self.tracks = []

    def add(self, name, frames, colors="default", *, speed=8, when="1"):
        art = self.game.art
        if ident(name) in art.tile_names:
            raise ValueError(f"Tile {name} already exists")
        number(speed, 1, 255, "ticks per tile frame")
        number(len(frames), 2, 255, "tile animation frames")
        palette = art.color(colors, owner=f"animated tile {name}")
        patterns = []
        for source in frames:
            image = pixels(source, art.bg[palette])
            if len(image) != 8 or len(image[0]) != 8:
                raise ValueError(f"{name}: each animated tile frame needs 8x8 pixels")
            patterns.append(planar(image))
        tile = art.allocate(patterns[0], animated=True)
        art.tile_names[name] = (tile, palette)
        self.tracks.append(Cycle(name, patterns, speed, when))
        self.game.use("animation")
        return name

    def compile(self, out, plan):
        if "animation" not in plan.packages:
            return
        number(len(self.tracks), 1, 4, "simultaneous animated tiles")
        plan.charge("animation", "transfers", len(self.tracks))
        plan.charge("animation", "wram", 2 * len(self.tracks))
        plan.charge("animation", "rom", 16 * sum(len(t.frames) for t in self.tracks))
        calls = "\n".join(track.emit(out) for track in self.tracks)
        out.files["game_cycles.h"] = "static void hr_play_cycles(void) {\n" + calls + "\n}\n"
