"""Directional poses for vehicles. The ordinary sprite packer shares mirrored tiles."""

from ..compiler.contract import ident

EAST = "........ .11..11. 32222221 12133223 12133223 32222221 .11..11. ........"
SOUTHEAST = "..11.... .3221... 1223211. 1233321. .1233221 ..122223 ..12233. ....13.."


def stock(game, name, color):
    frames = []
    for i, pixels in enumerate((EAST, SOUTHEAST)):
        rows = pixels.split()
        for direction in range(i, 8, 2):
            pose = game.sprite(f"car{direction}_{name}", rows, color)
            frames.append((direction, pose))
            rows = ["".join(row) for row in zip(*reversed(rows), strict=True)]
    return [pose for _, pose in sorted(frames)]


class Cars:
    def __init__(self, game):
        self.game = game
        self.skins = {}

    def add(self, name, sprite, color):
        poses = self.game.art.poses
        if sprite is None:
            sprite = stock(self.game, name, color)
        if isinstance(sprite, str):
            return ident(sprite)
        if not isinstance(sprite, (list, tuple)) or len(sprite) not in (4, 8, 16):
            raise ValueError(f"{name}: give a sprite or 4, 8 or 16 clockwise poses from east")
        if any(ident(key) not in poses for key in sprite):
            raise ValueError(f"{name}: declare every driving pose before using it")
        if len({self.game.art.pose_info[key][:2] for key in sprite}) > 1:
            raise ValueError(f"{name}: use the same size for all driving poses")
        step = 16 // len(sprite)
        self.skins[name] = [sprite[((i + step // 2) % 16) // step] for i in range(16)]
        return sprite[0]

    def table(self, names):
        rows = []
        for name in names:
            if name not in self.skins:
                rows.append("{255}")
            else:
                rows.append("{" + ", ".join(f"POSE_{p}" for p in self.skins[name]) + "}")
        return "static const uint8_t skins[][16]={\n    " + ",\n    ".join(rows) + "\n};\n"
