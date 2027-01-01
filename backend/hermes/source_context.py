"""Reuse only source lines visible in this model request. Nothing survives compaction."""

from __future__ import annotations

import re

from .. import library

_LOOP = re.compile(r"\b(?:main|game_loop|vsync|wait_vbl_done)\s*\(")
_GBDK_RESET = re.compile(r"^\s*static\s+void\s+reset\s*\(", re.MULTILINE)
_NUMBERED = re.compile(r"([1-9][0-9]{0,8})\|(.*)")
EARLY_BUILD = (
    'Try chromatic_rom_build {"quickCheck":{"button":"right","variable":"x:i16"}} with your button and global '
    'to compare against idle before polish. Or {} to build alone. chromatic_c_check checks individual files.'
)


OBSERVE = (
    "Build with chromatic_rom_build {}. Verify the intended behavior on the ROM, including waiting if relevant. "
    "Optional play-routes.json works with any C."
)

PROTOTYPE = (
    "For a new game, try one original action in src/main.c with temporary art. "
    "Build with chromatic_rom_build {} before expanding art or levels. "
    'Optional play-routes.json in the game root with your global, e.g. '
    '{"move":[{"inputs":"right:8","until":{"variable":"x","changes":true}}]}.'
)

REUSE = (
    "For further edits patch only changed lines. For bulk moves or repeated data use a short "
    "scratch/ or art/ Python helper via chromatic_project_script."
)


# Only flag concrete calls in the visible edit. Never evaluate an agent's script.
_ROUTE_IO = re.compile(r"""\b(?:open|Path)\(\s*["'](?:\./)?play-routes\.json["']""")
_ROOT_COVER = re.compile(r"""\b(?:png|save|open|Path)\(\s*["'](?:\./)?cover\.png["']\s*[,)]""")

_HARDWARE = (
    (
        re.compile(r"\b(?:move_sprite|move_metasprite\w*|set_sprite_tile)\s*\("),
        "GBC sprites: 40 total, 10 per scanline. Put essential actors first in OAM. Hide unused sprites vertically. Test a crowded row.",
    ),
    (
        re.compile(r"\b(?:set_bkg_data|set_bkg_tiles|set_win_tiles)\s*\("),
        "GBC screen: 20×18 visible tiles. Check scrolling edges and long labels.",
    ),
    (
        re.compile(r"\b(?:ENABLE_RAM|SWITCH_RAM|SRAM)\b"),
        "Check cartridge RAM settings and reload after power cycling. A live checkpoint alone cannot verify saves.",
    ),
)
BUILD_GAP = "Substantial C edits since a confirmed build in view. Consider chromatic_rom_build {} before more changes."


def mechanic(name, options, data, intent, seen):
    """Offer one built-in lookup on a runtime project, before a maker starts writing."""
    if not intent or "components" in data:
        return None
    if name == "read_file":
        if not (options["path"].endswith("/assets/art/make.py") and isinstance(data.get("content"), str)):
            return None
        if data.get("not_found") or data.get("is_binary") or data.get("is_image"):
            return None
    else:
        project = data.get("structuredContent")
        if not isinstance(project, dict) or not project.get("projectRoot") or project.get("format") != "c":
            return None
        if name == "chromatic_project_create":
            if options.get("foundation", "runtime") != "runtime" or options.get("select") is not True:
                return None
        elif name == "chromatic_project_inspect":
            settings = project.get("settings")
            if (
                not isinstance(settings, dict)
                or settings.get("converterVersion") == 2
                or not project.get("lastConversion")
            ):
                return None
        else:
            return None
    suggestion = library.mechanic_hint(intent)
    if suggestion and (key := ("mechanic", suggestion["inspect"])) not in seen:
        seen[key] = True
        return suggestion
    return None


class SourceContext:
    def __init__(self, *, hints=True, studio=False, composed=False):
        self.studio = studio
        self.composed = composed
        self.lines = {}
        self.offered = not hints
        self.reuse_offered = not hints
        self.prototype_offered = not hints
        self.route_io_warned = not (hints and composed)
        self.root_cover_warned = not (hints and composed)
        self.cover_warned = not (hints and composed)
        self.hardware = set()
        self.reset_warned = not (hints and composed)
        self.built()

    def built(self):
        self.edited = 0
        self.gap_offered = False

    def prototype(self, path=None):
        if not self.offered and not self.prototype_offered:
            self.prototype_offered = True
            if self.composed:
                if path and "/assets/art/" in path and path.endswith(".py"):
                    return (
                        'Runtime assets/art/make.py: chromatic_rom_build {"convert":true}. '
                        'Bare C: run the helper with chromatic_project_script, then chromatic_rom_build {}.'
                    )
                if path and path.endswith(".py") and ("/art/" in path or "/scratch/" in path):
                    return "Run this helper with chromatic_project_script using its game-relative path."
                return 'Build C with chromatic_rom_build {}. Use {"convert":true} for assets/art/make.py edits.'
            if self.studio:
                return "If using assets/art/make.py, run chromatic_project_script after edits. " + OBSERVE
            return PROTOTYPE
        return None

    def generated(self, files):
        if not isinstance(files, list) or not all(isinstance(path, str) for path in files):
            return None
        if not self.cover_warned and any(
            path.startswith("assets/") and path.lower().endswith(".png") and "cover" in path.rsplit("/", 1)[-1].lower()
            for path in files
        ):
            self.cover_warned = True
            return "For chromatic_game_info draw a distinct title image at art/cover.png. Copies of assets/ fail."
        if "src/main.c" in files and not self.gap_offered:
            self.gap_offered = True
            self.offered = True
            return OBSERVE if self.studio else EARLY_BUILD
        if any(path.startswith(("src/", "assets/", "art/")) for path in files):
            return self.prototype()
        return None

    def edit(self, path, text, *, written):
        if written:
            self.lines[path] = dict(enumerate(text.split("\n"), 1))
        tips = []
        if path.endswith(".py") and not self.route_io_warned and _ROUTE_IO.search(text):
            self.route_io_warned = True
            tips.append(
                "The helper cannot access play-routes.json. Use read_file and patch for the game root. "
                "Save generated routes under scratch/ first."
            )
        if path.endswith(".py") and not self.root_cover_warned and _ROOT_COVER.search(text):
            self.root_cover_warned = True
            tips.append("The studio manages cover.png. Save art/cover.png and pass that path to chromatic_game_info.")
        if not tips and path.endswith(("/docs/game/TEST-PLAN.md", ".py")) and (tip := self.prototype(path)):
            tips.append(tip)
        if path.endswith((".c", ".h")):
            self.edited += len(text)
            if not self.reset_warned and _GBDK_RESET.search(text):
                self.reset_warned = True
                tips.append(
                    "GBDK declares reset(). Rename your static function and its calls to game_reset() before building."
                )
            if not self.offered and path.endswith(".c") and _LOOP.search(text):
                self.offered = True
                tips.append(OBSERVE if self.studio else EARLY_BUILD)
            if self.edited >= 8192 and not self.gap_offered:
                self.gap_offered = True
                if not tips:
                    tips.append(BUILD_GAP)
            for pattern, tip in _HARDWARE:
                if tip not in self.hardware and pattern.search(text):
                    self.hardware.add(tip)
                    tips.append(tip)
                    break
        if written and not self.reuse_offered and len(text) >= 8192 and path.endswith((".c", ".h", ".py")):
            self.reuse_offered = True
            tips.append(REUSE)
        return " ".join(tips) or None

    def reuse(self, path, content):
        """Compare the actual returned characters, never infer freshness from timestamps or edits."""
        rows = []
        for line in content.split("\n"):
            match = _NUMBERED.fullmatch(line)
            if not match:
                return content
            number = int(match[1])
            if rows and number != rows[-1][0] + 1:
                return content
            rows.append((number, match[2]))

        visible = self.lines.setdefault(path, {})
        result = []
        start = 0
        for i, (number, text) in enumerate(rows):
            if visible.get(number) == text:
                continue
            result.extend(_unchanged(rows[start:i]))
            result.append(f"{number}|{text}")
            visible[number] = text
            start = i + 1
        result.extend(_unchanged(rows[start:]))
        return "\n".join(result)


def _unchanged(rows):
    if sum(len(text) for _, text in rows) >= 180:
        return [f"[lines {rows[0][0]}-{rows[-1][0]} unchanged here, read_file limit<=16 for text]"]
    return [f"{number}|{text}" for number, text in rows]
