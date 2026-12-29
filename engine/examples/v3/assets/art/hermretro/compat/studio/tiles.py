"""Repack an indexed Studio sheet without deduplicating its frame numbers."""

from ...graphics.pixels import planar
from .catalog import string
from .maps import image, indices

COMMANDS = {"EVENT_REPLACE_TILE_XY", "EVENT_REPLACE_TILE_XY_SEQUENCE"}


class Tiles:
    def __init__(self, catalog, game, variables):
        self.catalog = catalog
        self.game = game
        self.variables = variables
        self.sheets = {}

    def sheet(self, uid):
        if uid in self.sheets:
            return self.sheets[uid]
        self.catalog.get("tileset", uid)
        name = self.catalog.name("tileset", uid)
        source = indices(image(self.catalog, "tileset", uid))
        if source.width % 8 or source.height % 8:
            raise ValueError(f"Use whole 8px patterns in tileset {uid}")
        pixels = source.tobytes()
        packed = bytearray()
        for y in range(0, source.height, 8):
            for x in range(0, source.width, 8):
                start = y * source.width + x
                packed.extend(planar(pixels[i : i + 8] for i in range(start, start + 8 * source.width, source.width)))
        self.game.data(name, bytes(packed))
        self.sheets[uid] = (name, source.width // 8)
        return self.sheets[uid]

    def action(self, site, cmd, args):
        def value(key, default):
            expr = self.variables.value(args.get(key, default), site)
            return int(expr) if expr.removeprefix("-").isdecimal() else expr

        name, columns = self.sheet(string(args.get("tilesetId"), "tileset id"))
        size = args.get("tileSize", "8px")
        if size not in ("8px", "16px"):
            raise ValueError("Choose 8px or 16px for tileSize")
        span = 2 if size == "16px" else 1
        x, y = value("x", 0), value("y", 0)
        room = self.catalog.name("scene", site.scene)
        plane = self.game.world.scenery.get(room)
        if not plane:
            raise ValueError("Tile swaps require a room with a background")
        for coord, limit in ((x, plane.width), (y, len(plane.cells) // plane.width)):
            if isinstance(coord, int) and not 0 <= coord <= limit - span:
                raise ValueError(f"Tile swap outside {room}")
        options = {}
        if cmd == "EVENT_REPLACE_TILE_XY_SEQUENCE":
            options.update(frames=value("frames", 1), cursor=self.variables.field(args.get("variable"), site))
        call = self.game.replace_tile(name, x, y, value("tileIndex", 0), size=span * 8, columns=columns, **options)
        plane.replaceable = True
        self.catalog.diag.note(
            "Tile swaps change every use of the pattern in the current room. Test shared tiles and re-entry."
        )
        return [("do", call)]
