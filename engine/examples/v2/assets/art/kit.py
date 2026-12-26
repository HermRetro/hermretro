"""Pictures in, C out. Draw with Pillow any way you like; this file only fits the result to the hardware."""

import itertools
import re
from functools import lru_cache
from pathlib import Path

from PIL import Image

from bake import publish
from draw import (
    bricks as bricks,
    ground as ground,
    logo as logo,
    noise as noise,
    outline as outline,
    pixels,
    ramp as ramp,
    rows as rows,
    step as step,
    stones as stones,
    tones as tones,
)
from palette import fit, merge, rgb as rgb, see_through
from sprites import pieces, prepare, sheet
from font import HUD

sounds = {}
MOST_TILES, MOST_PALETTES, MOST_BLOCKS = 416, 7, 254
scenes, sprites, sprite_palettes, sprite_sets, kinds_of = [], [], [], [], {"SOLID": 1, "LEDGE": 2}
text_colors = [
    (8, 8, 24),
    (8, 8, 24),
    (64, 72, 112),
    (248, 248, 240),
]  # unused, paper, shadow, ink: change before write()
MOST_MAP = 3840  # one bank of work memory, which holds the scene on screen


def flips(t, w=8):
    lines = [t[i : i + w] for i in range(0, len(t), w)]
    side = [r[::-1] for r in lines]
    return [(0, t), (0x20, sum(side, ())), (0x40, sum(lines[::-1], ())), (0x60, sum(side[::-1], ()))]


@lru_cache(maxsize=4096)
def _planes(row):
    """Most rows recur in the scenery, the alphabet and flipped poses."""
    return tuple(sum((v >> bit & 1) << (7 - i) for i, v in enumerate(row)) for bit in (0, 1))


def encode(t):
    out = []
    for y in range(0, len(t), 8):
        out.extend(_planes(tuple(t[y : y + 8])))
    return out


def word(c):
    return c[0] >> 3 | c[1] >> 3 << 5 | c[2] >> 3 << 10


# ---- what a game declares
def _name(name):
    if not re.fullmatch(r"[A-Za-z_]\w{0,47}", name, re.ASCII):
        raise ValueError(f"Choose a short C identifier for {name!r}")


def flags(names):
    return sum(kind(n) for n in dict.fromkeys(names.split()))


def kind(name):
    _name(name)
    if name not in kinds_of:
        if len(kinds_of) >= 8:
            raise ValueError("A block can have six custom flags in addition to SOLID and LEDGE")
        kinds_of[name] = 1 << len(kinds_of)
    return kinds_of[name]


def reserve(tiles=0, palettes=0):
    """Keeps the last tiles and palettes free of scenes for your own: FREE_TILE in bank 1, sent to FREE_AT + 16 * n, and FREE_PALETTE."""
    global MOST_TILES, MOST_PALETTES
    if scenes or not 0 <= tiles <= 128 or not 0 <= palettes <= 6:
        raise ValueError("Reserve 0–128 tiles and 0–6 palettes before painting the first scene")
    MOST_TILES, MOST_PALETTES = 416 - tiles, 7 - palettes


def scene(name, picture, grid=None, kinds=None, things=None, spots="", extra=None, front=""):
    """picture: any size in steps of 16. grid: one character a 16 x 16 block. kinds: character to 'SOLID', 'LEDGE' or
    your own names. things: character to a picture laid over the block, which block_clear takes away again.
    spots: characters listed in the scene's spots as character, column, row. extra: NAME to a picture and its kinds, blocks
    for block_put; give every scene the same extra and a name means the same block in all of them. front: characters whose
    thing covers sprites (a treetop, an arch); one colour shows beside it."""
    _name(name)
    if name == "shared" or name.startswith("set_"):
        raise ValueError(f"Choose a C scene name other than shared or set_*: {name}")
    if any(s["name"] == name for s in scenes):
        raise ValueError(f"Duplicate scene {name}")
    if picture.width % 16 or picture.height % 16 or not picture.width or not picture.height:
        raise ValueError(f"{name}: use multiples of 16 pixels")
    kinds, things, extra = kinds or {}, things or {}, extra or {}
    picture = picture.convert("RGB")
    w, h = picture.width // 16, picture.height // 16
    grid = ["." * w] * h if grid is None else grid
    if len(grid) != h or not all(len(r) == w for r in grid):
        raise ValueError(f"{name} needs a grid of {w} x {h} blocks")
    if (w + 1) * h > MOST_MAP or w >= 255 or h > 128:
        raise ValueError(
            f"{name} has {w} x {h} blocks. Use up to 254 columns, 128 rows and (width + 1) × height ≤ {MOST_MAP}"
        )
    for label in extra:
        _name(label)
        for other in scenes:
            if label in other["extra"] and other["extra"].index(label) != list(extra).index(label):
                raise ValueError(f"Use {label} at the same block index in each scene")
    if any(im.size != (16, 16) for im in [*things.values(), *(t[0] for t in extra.values())]):
        raise ValueError(f"{name} needs 16 x 16 pictures for things and extra blocks")
    if any(not 0 < ord(c) < 128 for c in spots):
        raise ValueError("Use ASCII markers for spots")
    parts, plan = [], []

    def add(im, k):
        parts.extend(tuple(pixels(im.crop((x, y, x + 8, y + 8)))) for y in (0, 8) for x in (0, 8))
        plan.append(k)
        return len(plan) - 1

    where, under, over_all = [], {}, {}
    for im, k in extra.values():
        add(im.convert("RGB"), flags(k))
    for names in kinds.values():
        for n in names.split():
            kind(n)
    for r, c in itertools.product(range(h), range(w)):
        q, im = grid[r][c], picture.crop((c * 16, r * 16, c * 16 + 16, r * 16 + 16))
        k = flags(kinds.get(q, ""))
        if q in things:
            base = add(im, 0)
            over = things[q].convert("RGBA")
            im.paste(over, (0, 0), over)
            under[len(plan)] = base
            if q in front:
                over_all[len(plan)] = over
        where.append(add(im, k))
    pals, cells, wanted = fit(parts, MOST_PALETTES, convert=lru_cache(maxsize=4096)(rgb))
    ahead = {}
    for i, over in over_all.items():
        for n, (y, x) in enumerate(itertools.product((0, 8), (0, 8)), i * 4):
            on = [a > 127 for a in pixels(over.getchannel("A").crop((x, y, x + 8, y + 8)))]
            if any(on):
                ahead[n] = on
    if ahead:
        see_through(pals, cells, ahead)
    tiles, seen, uses = [], {}, []
    for i, (p, tile, _) in enumerate(cells):
        n, f = next(((seen[v], f) for f, v in flips(tile) if v in seen), (len(tiles), 0))
        if n == len(tiles):
            seen[tile] = n
            tiles.append(tile)
        uses.append((n, f, p | 0x80 if i in ahead else p))
    # A merged pattern can reference an unused slot in a shorter palette.
    # Match the generated hardware padding in the preview too.
    for palette in pals:
        palette.extend([palette[-1]] * (4 - len(palette)))
    drawn = len(tiles)
    if drawn > MOST_TILES:
        tiles, to = merge(tiles, MOST_TILES)
        uses = [(to[n], f, p) for n, f, p in uses]
    blocks, seen_blocks, ids = [], {}, []
    for i, k in enumerate(plan):
        four = uses[i * 4 : i * 4 + 4]
        b = (
            (
                *(n if n < 160 else n - 160 for n, _, _ in four),
                *(p | f | (0 if n < 160 else 8) for n, f, p in four),
            ),
            k,
            ids[under[i]] if i in under else -1,
        )
        ids.append(len(blocks) if i < len(extra) else seen_blocks.setdefault(b, len(blocks)))
        if ids[-1] == len(blocks):
            blocks.append(b)
    lost = sum(c[2] for c in cells)
    print(
        f"{name}: {w}x{h} blocks, {len(tiles)} tiles of {MOST_TILES}, {len(blocks)} different blocks of {MOST_BLOCKS}, "
        f"{len(pals)} palettes"
        + (f" (from {wanted} colour sets)" if wanted > len(pals) else "")
        + (f", {lost} of {len(cells)} tiles changed colour" if lost else "")
        + (f", {drawn - len(tiles)} tiles replaced by the likest other" if drawn > len(tiles) else "")
    )
    if len(blocks) > MOST_BLOCKS:
        raise ValueError(f"{name} needs {len(blocks)} different blocks. Reuse 16 x 16 areas to fit {MOST_BLOCKS}.")
    scenes.append(
        dict(
            name=name,
            w=w,
            h=h,
            pals=pals,
            tiles=tiles,
            blocks=blocks,
            map=[ids[i] for i in where],
            extra=list(extra),
            spots=[(q, c, r) for r, line in enumerate(grid) for c, q in enumerate(line) if q in spots],
        )
    )


def sprite_set(name):
    """The sprites declared after this are a set: sprite_set(&set_NAME) loads it in place of the last one. Those before the
    first set are always there. Together they hold 128 images and 8 palettes at a time, and a game has as many sets as it likes."""
    _name(name)
    if any(existing == name for existing, _, _ in sprite_sets):
        raise ValueError(f"Duplicate sprite set {name}")
    sprite_sets.append((name, len(sprites), []))


def palette_for(colors):
    own = sprite_sets[-1][2] if sprite_sets else sprite_palettes
    first = len(sprite_palettes) if sprite_sets else 0
    if sprite_sets:
        for i, p in enumerate(sprite_palettes):
            if set(colors) <= set(p):
                return i, p
    for i, p in enumerate(own):
        if len(set(p) | set(colors)) <= 3:
            p.extend(c for c in colors if c not in p)
            return first + i, p
    if first + len(own) >= 8:
        raise ValueError("Sprites need more than eight palettes. Share colours or switch a sprite_set between scenes.")
    own.append(list(colors))
    return first + len(own) - 1, own[-1]


def sprite(name, **poses):
    """Each pose is a picture or a list of them, clear where nothing is drawn. Up to 3 colours, or 6 in two layers."""
    _sprite(name, poses, 6)


def sprite_flat(name, **poses):
    """Use at most three colours across all poses. Every 8×16 cell takes at most one object."""
    _sprite(name, poses, 3)


def _sprite(name, poses, limit):
    _name(name)
    if any(existing == name for existing, _, _ in sprites):
        raise ValueError(f"Duplicate sprite {name}")
    for pose in poses:
        _name(pose)
    frames, layers = prepare(name, poses, limit)
    sprites.append((name, frames, [(palette_for(q), q) for q in layers if q]))


# ---- C
def array(name, data, kind="uint8_t"):
    return f"const {kind} {name}[] = {{{','.join(map(str, data)) or 0}}};\n"


icons = {}


def icon(char, picture):
    """Replaces a character by a drawing of 8 rows of 8: # ink, o shadow, . paper. text() then shows it, in a HUD say."""
    if (
        len(char) != 1
        or not 32 <= ord(char) < 128
        or len(picture.split()) > 8
        or any(len(r) > 8 for r in picture.split())
    ):
        raise ValueError("An icon replaces one ASCII character with up to 8 rows of 8 pixels")
    icons[char] = (
        tuple({"#": 3, "o": 2, "*": 0}.get(c, 1) for line in picture.split() for c in line.ljust(8, ".")[:8])
        + (1,) * 64
    )


def letter_sizes(font):
    """For say(): the first column of ink of each letter times 16, plus its width with one free column."""
    out = []
    for n in range(0, len(font), 16):
        ink = [x for x in range(8) if any(font[n + r] & font[n + r + 1] & 128 >> x for r in range(0, 16, 2))] or [
            0,
            1,
            2,
        ]
        out.append(ink[0] << 4 | ink[-1] - ink[0] + 2)
    return out


def glyphs():
    out = []
    for c in map(chr, range(32, 128)):
        g = (HUD.get(c) or HUD.get(c.upper()) or [0]) + [0] * 8
        cell = [[1] * 8 for _ in range(8)]
        for tone, move in ((2, 1), (3, 0)):
            for y, x in itertools.product(range(8 - move), range(5)):
                if g[y] >> (4 - x) & 1:
                    cell[y + move][x + 1 + move] = tone
        out += encode(icons[c][:64] if c in icons else tuple(sum(cell, [])))
    return out


def songs(path):
    """Songs and effects from a text file, played as song_NAME and sfx_NAME."""
    import song

    files, report, book = song.compile_book(Path(path).read_text(), "music")
    sounds.update(files)
    print("\n".join(report + sorted({"NOTE " + str(w) for w in book.warn})))


def colors_of(palettes):
    return sum(([0] + [word(c) for c in p] + [0] * (3 - len(p)) for p in palettes), [])


def write(*, program=None, checks=None, game=None):
    files = dict(sounds)
    head = "#ifndef ART_H\n#define ART_H\n"
    if program is not None:
        head += "#define HR_STUDIO 1\n"
    head += '#include "music.h"\n' if "music.h" in files else ""
    head += "".join(f"#define {n} {v}\n" for n, v in kinds_of.items() if v > 2)
    if MOST_TILES < 416:
        first = MOST_TILES - 160
        address = 0x8801 + (first - 128) * 16
        head += f"#define FREE_TILE {first}\n#define FREE_AT {address}u\n"
    if MOST_PALETTES < 7:
        head += f"#define FREE_PALETTE {MOST_PALETTES}\n"
    fixed, images, common, said = '#include "core.h"\n', [], {}, []
    ends = [at for _, at, _ in sprite_sets] + [len(sprites)]
    poses_by_piece = {}

    def draw(some, images, known):
        nonlocal fixed, head
        for name, poses, layers in some:
            for pose, frames in poses.items():
                names = []
                for k, im in enumerate(frames):
                    objects, lines = [], {}
                    for y, x, p, t in pieces(im, layers):
                        lines[y] = lines.get(y, 0) + 1
                        f, piece = next(((f, v) for f, v in flips(t) if v in known), (0, t))
                        n = known.get(piece)
                        if n is None:
                            n = known.setdefault(t, len(known))
                            images.append(t)
                        # Look up the bytes stored in VRAM, including deduplicated flips.
                        # A shared piece cannot tell us which pose the game drew.
                        label = f"{name}_{pose}"
                        if poses_by_piece.setdefault(piece, label) != label:
                            poses_by_piece[piece] = None
                        objects += [y, x, n % 64 * 2, p | f | (8 if n >= 64 else 0)]
                    peak = max(lines.values(), default=0)
                    if peak > 5:
                        said.append(f"{name}_{pose} frame {k} uses {peak} of 10 sprites on one scanline")
                    names.append(f"{name}_{pose}{k}")
                    fixed += "static " + array(names[-1], [len(objects) // 4, im.width, im.height, *objects])
                fixed += f"const uint8_t *const {name}_{pose}[] = {{{','.join(names)}}};\n"
                head += f"extern const uint8_t *const {name}_{pose}[{len(names)}];\n"
        if len(known) > 128:
            raise ValueError(
                f"Sprites need {len(known)} images of 8 x 16 at a time. Split them into sets of up to 128."
            )

    draw(sprites[: ends[0]], images, common)
    said.append(f"sprites: {len(images)} images of 128, {len(sprite_palettes)} palettes of 8")
    shared = '#pragma bank 255\n#include <gb/gb.h>\nBANKREF(art_shared)\n' + array("art_font", font := glyphs())
    shared += array("art_sprites", [b for t in images for b in encode(t)])
    shared += array("art_text_colors", [word(rgb(c)) for c in text_colors], "uint16_t")
    shared += array("art_sprite_colors", colors_of(sprite_palettes) + [0] * (32 - 4 * len(sprite_palettes)), "uint16_t")
    fixed += f"const uint8_t art_sprite_count = {len(images)};\n"
    fixed += array("art_letters", letter_sizes(font))
    for (name, start, palettes), end in zip(sprite_sets, ends[1:], strict=True):
        own = []
        draw(sprites[start:end], own, dict(common))
        said.append(
            f"  with set_{name}: {len(images) + len(own)} images, {len(sprite_palettes) + len(palettes)} palettes"
        )
        files[f"art_set_{name}.c"] = (
            f'#pragma bank 255\n#include <gb/gb.h>\nBANKREF(art_set_{name})\n'
            + array(f"art_set_{name}_tiles", [b for t in own for b in encode(t)])
            + array(f"art_set_{name}_colors", colors_of(palettes), "uint16_t")
        )
        fixed += f"BANKREF_EXTERN(art_set_{name})\nextern const uint8_t art_set_{name}_tiles[];\nextern const uint16_t art_set_{name}_colors[];\n"
        fixed += f"const set_t set_{name} = {{BANK(art_set_{name}), {len(images)}, {len(own)}, {len(sprite_palettes)}, {len(palettes)}, art_set_{name}_tiles, art_set_{name}_colors}};\n"
        head += f"extern const set_t set_{name};\n"
    head += (
        "BANKREF_EXTERN(art_shared)\nextern const uint8_t art_font[], art_letters[], art_sprites[], art_sprite_count;\n"
    )
    head += "extern const uint16_t art_text_colors[], art_sprite_colors[];\n"
    extras = {}
    for s in scenes:
        n = s["name"]
        c = f'#pragma bank 255\n#include <gb/gb.h>\nBANKREF(art_{n})\n' + array(f"art_{n}_map", s["map"])
        c += array(f"art_{n}_tiles", [b for t in s["tiles"] for b in encode(t)])
        c += array(f"art_{n}_blocks", [v for b in s["blocks"] for v in b[0]])
        k, u = [b[1] for b in s["blocks"]], [b[2] if b[2] >= 0 else i for i, b in enumerate(s["blocks"])]
        c += array(f"art_{n}_kinds", (k + [0] * 256)[:254] + [1, 0]) + array(f"art_{n}_under", u)
        c += array(
            f"art_{n}_colors",
            sum(([word(q) for q in (p + p[-1:] * 4)[:4]] for p in s["pals"]), []) + [0] * (28 - 4 * len(s["pals"])),
            "uint16_t",
        )
        files[f"art_{n}.c"] = c
        fixed += f"BANKREF_EXTERN(art_{n})\n" + "".join(
            f"extern const {t} art_{n}_{p}[];\n"
            for p, t in (
                ("map", "uint8_t"),
                ("tiles", "uint8_t"),
                ("blocks", "uint8_t"),
                ("kinds", "uint8_t"),
                ("under", "uint8_t"),
                ("colors", "uint16_t"),
            )
        )
        fixed += "static " + array(f"spots_{n}", [v for q, x, y in s["spots"] for v in (ord(q), x, y)] + [0])
        fixed += f"const scene_t {n} = {{BANK(art_{n}), {s['w']}, {s['h']}, {len(s['blocks'])}, {len(s['tiles'])}, art_{n}_map, art_{n}_tiles, art_{n}_blocks, art_{n}_kinds, art_{n}_under, spots_{n}, art_{n}_colors}};\n"
        head += f"extern const scene_t {n};\n"
        extras.update((e, i) for i, e in enumerate(s["extra"]))
    head += "".join(f"#define {e} {i}\n" for e, i in extras.items())
    files["art.c"] = fixed
    files["art_shared.c"] = shared
    files["art.h"] = head + "#endif\n"
    print("\n".join(said))
    labels = {bytes(encode(piece)).hex(): label for piece, label in poses_by_piece.items() if label}
    if program:
        if program.keys() & files.keys():
            raise ValueError("Choose scene names outside the hr_* prefix")
        files.update(program)
    if game is None:
        game = {
            "scenes": [s["name"] for s in scenes],
            "poses": [f"{name}_{pose}" for name, poses, _ in sprites for pose in poses],
        }
    publish(files, preview(), labels, checks, game)


def shown(s):
    im = Image.new("RGB", (s["w"] * 16, s["h"] * 16))
    rendered = {}
    for i, b in enumerate(s["map"]):
        q = s["blocks"][b][0]
        for k in range(4):
            a = q[4 + k]
            key = q[k], a & 0x7F
            if key not in rendered:
                t = s["tiles"][q[k] + (160 if a & 8 else 0)]
                if a & 0x60:
                    t = dict(flips(t))[a & 0x60]
                cell = Image.new("RGB", (8, 8))
                palette = s["pals"][a & 7]
                cell.putdata([palette[v] for v in t])
                rendered[key] = cell
            im.paste(rendered[key], (i % s["w"] * 16 + k % 2 * 8, i // s["w"] * 16 + k // 2 * 8))
    return im


def preview():
    return sheet([shown(s) for s in scenes], sprites)
