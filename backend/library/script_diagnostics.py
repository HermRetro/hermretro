"""Short recovery advice for failed offline helpers. The original error always travels with it."""

import re


def _python_hint(error, site):
    """Match the final exception first. A progress message can describe an unrelated problem."""
    if error.startswith("IndexError:") and "out of range" in error:
        if re.search(r"\b(?:tiles?|tile_\w+|tilemap|map_ids)\b", site, re.IGNORECASE):
            return (
                "Check the slice length. For 2bpp allow 16 bytes per 8×8 tile after mapping the first ID and VRAM bank. "
                "Verify the source map's row width and cell order."
            )
        return (
            "Check the index and sequence length. A slice past the end can be short or empty. "
            "Trace its start, stop and source length before indexing."
        )
    if error.startswith("KeyError:") and re.search(r"font|glyph|draw_text|HUD\[", site, re.IGNORECASE):
        return "Check all missing characters with set(text) - set(font). Add glyphs or use art.gbfont.glyphs() from kit:art."
    if error.startswith("NameError:") and re.search(r"\{\w+\s*:\s*\[.*\bfor\s+", site):
        return "Bind the key in the outer dictionary comprehension, e.g. {k: [f(x) for x in row] for k, row in pairs}."
    if error.startswith("NameError:") and "is not define" in error:
        return "Check spelling and scope. Pass local values into helpers or keep shared state on self."
    if error.startswith("AssertionError") and re.search(r"\bassert\s+len\(\w+\)\s*==\s*\d+", site):
        return "Check the caller's input against the expected length. For art, verify every row width and the row count together."
    if "must be greater than or equal to" in error and ".rectangle(" in site:
        return (
            "Pillow rectangle ends are inclusive. Skip empty boxes and use (x, y, x+w-1, y+h-1) with positive w and h."
        )
    if "unpack" in error and re.search(r"\br,\s*g,\s*b\b", site, re.IGNORECASE):
        return "Pass one sequence of (r, g, b) triples. Check for an extra list layer or an alpha channel."
    if "list indices must be integers" in error and re.search(r"\b(?:ink|shade|pixel)\b", site):
        return "Convert ASCII pixel rows with art.gbart.grid before indexing a palette. Use integer shades 0–3."
    if "color must be int or tuple" in error or "needs an RGB triple" in error:
        return "For RGB pixels pass (r, g, b) with channels 0–255. In kit:art use art.gbtiles.rgb8('#d0eaff')."
    if "unsupported operand type(s) for +: 'int' and 'list'" in error and "sum(" in site:
        return "sum() starts at 0. Flatten lists with [item for row in rows for item in row]."
    if "object of type 'int' has no len()" in error and "2bpp" in site.lower():
        return "Pass a grid of rows to art.gbtiles.tiles(pixels). For ASCII rows use tiles(art.gbart.grid(rows))."
    if "cannot be interpreted as an integer" in error and "'bytes'" in error:
        return "Join tile blocks with b''.join(blocks). art.gbexport.c_array also accepts a list of byte blocks."
    return None


def _art_hint(error, output):
    if "is empty. Supply at least one pixel" in error and "grid(" in output:
        return "Give blank rows their full width, e.g. '........' for eight transparent pixels."
    if "block palette conflict" in error:
        return (
            "Use one palette per 8×8 cell. Check whether a default palette was already assigned "
            "before the block's first draw."
        )
    if re.search(r"\bsprite tile \d+ merged\b", error):
        return (
            "Identical or flipped patterns can share a tile. Use the returned tile ID and flip flags, "
            "or skip deduplication when fixed sprite IDs are required."
        )
    if "Use a rectangular grid of whole 8×" in error:
        return "Check every row width and the full height. Use multiples of 8 for tiles, or 8×16 for tall sprites."
    if (
        ("invalid literal for int()" in error and any(text in error for text in ("'.'", r"'\n'", "' '")))
        or "needs an index 0–3. Got '" in error
        or ("unsupported operand type(s) for &: 'str' and 'int'" in error and "tile" in output.lower())
    ):
        return "In kit:art use art.gbart.grid(rows) for multiline art with dots, spaces and digits. Use pad=0 for short rows."
    if "palette conflicts" in output and "Inspect .conflicts" in output:
        return "Save .preview('scratch/atlas.png') and exit successfully before calling .header() to keep the preview."
    overflow = (
        "tiles exceed bank",
        "atlas.counts[1]",
        "too many unique tiles",
        "tile bank overflow",
        "tile budget exceeded",
        "tile ids exceed",
    )
    if any(text in output.lower() for text in overflow) or re.search(
        r"assert\s+len\((?:(?:bg_)?tiles|\w+\.ids)\)\s*<=?\s*(?:128|255|256|512)\b", output, re.IGNORECASE
    ):
        return (
            "For a CGB background try atlas = art.gbatlas.pack(pic, first=0). It shares flips across two VRAM banks. "
            "Check atlas.counts against sprite use. Share IDs across maps with pack_many([scene, hud]) or split over 512 tiles."
        )
    if any(text in output.lower() for text in ("palette conflicts", "mixed palettes", "mixes palettes", "conflicts:")):
        return "One 8×8 cell can use four colors. With free slots try art.gbpalette.fit(pic, palettes, slots=8). Check .conflicts."
    return None


def failure_hint(code, output, *, composed):
    if code in (-9, 137):
        return (
            "Possible resource limit (20s CPU, Linux 512 MiB). Split the work into smaller batches. "
            "Return successfully to keep progress in scratch/. This run published nothing."
        )
    site, _, error = output.rstrip().rpartition("\n")
    if "FileNotFoundError" in error:
        if composed and ("play-routes.json" in error or "README.md" in error):
            return "Use read_file and patch for existing root files or write_file to create them. Scripts only see editable project folders."
        if composed and "/frames/" in error and ".png" in error:
            return 'Use chromatic_emulator_inspect with {"view":"screen","rect":[0,0,16,8]} for pixels. Pass values to the script via args.'
        if composed or "gbdk.json" in output or "build/" in output:
            return "Only editable project folders are staged. Pass needed values via args."
    if composed and (hint := _python_hint(error, site) or _art_hint(error, output)):
        return hint
    if composed and "Missing assets/plugins/" in error and "/plugin.json" in error:
        return "Check the plugin ID with chromatic_component_search before adding it. For a built-in topic use g.describe('api:events') or another api: name."
    if "BlockingIOError" in error or "multiprocessing" in output:
        return "Use a single process. Save intermediate results in scratch/ on successful exit."
    return None
