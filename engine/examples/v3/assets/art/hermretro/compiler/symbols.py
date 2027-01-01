"""Preflight public names in our generated declarations, before invoking the C compiler."""

import re
from pathlib import Path

KEYWORDS = set(
    [
        "auto",
        "break",
        "case",
        "char",
        "const",
        "continue",
        "default",
        "do",
        "double",
        "else",
        "enum",
        "extern",
        "float",
        "for",
        "goto",
        "if",
        "inline",
        "int",
        "long",
        "register",
        "restrict",
        "return",
        "short",
        "signed",
        "sizeof",
        "static",
        "struct",
        "switch",
        "typedef",
        "union",
        "unsigned",
        "void",
        "volatile",
        "while",
        "bool",
        "true",
        "false",
        "main",
        "BANKED",
        "NONBANKED",
    ]
)
# Common public names included through core.h. Catch likely choices for game
# fields before the compiler points the author at a toolchain header.
GBDK = {
    "delay",
    "mode",
    "get_mode",
    "get_system",
    "reset",
    "vsync",
    "joypad",
    "waitpad",
    "waitpadup",
    "set_interrupts",
    "enable_interrupts",
    "disable_interrupts",
    "wait_vbl_done",
    "display_off",
    "refresh_OAM",
    "shadow_OAM",
    "sys_time",
    "move_sprite",
    "scroll_sprite",
    "set_sprite_tile",
    "set_sprite_prop",
    "move_bkg",
    "set_bkg_data",
    "set_sprite_data",
    "set_bkg_tiles",
    "set_win_tiles",
    "set_bkg_palette",
    "set_sprite_palette",
    "cpu_fast",
    "cpu_slow",
    "CURRENT_BANK",
    "J_A",
    "J_B",
    "J_UP",
    "J_DOWN",
    "J_LEFT",
    "J_RIGHT",
    "J_SELECT",
    "J_START",
}
MACRO = re.compile(r"^#define\s+(\w+)")
VARIABLES = re.compile(r"^extern\s+([^;()]+);")
FUNCTION = re.compile(r"^(?:void|u?int(?:8|16|32)_t)\s+(\w+)\(")


def public_names(source):
    """Only inspect the narrow declaration format the converter itself emits."""
    for line in source.splitlines():
        if match := MACRO.match(line):
            yield match[1], "macro"
        elif match := VARIABLES.match(line):
            for declarator in match[1].split(","):
                name = declarator.split("[", 1)[0].strip().split()[-1]
                yield name.removeprefix("*"), "variable"
        elif match := FUNCTION.match(line):
            yield match[1], "function"


def check_fields(fields, known=()):
    """Report all conflicts together, with unique alternatives that fit a C identifier."""
    taken = set(fields) | set(known) | GBDK | KEYWORDS
    conflicts = []
    for name in fields:
        if name in GBDK:
            owner = "GBDK"
        elif name in known or name in KEYWORDS or name.startswith(("hr_", "hrp_", "HR_")):
            owner = "C or an active plugin"
        else:
            continue
        stem = "my_" + name[:33]
        candidate = stem
        index = 1
        while candidate in taken:
            candidate = f"{stem}{index}"
            index += 1
        conflicts.append(f"{name} is reserved by {owner}. Rename the game field to {candidate}.")
        taken.add(candidate)
    if conflicts:
        raise ValueError(" ".join(conflicts))


def check_symbols(header, fields):
    # The native core is shipped in the project. Read it alongside the selected plugin API.
    core = Path("src/core.h").read_text(encoding="utf8")
    core += "\n" + Path("src/coordinates.h").read_text(encoding="utf8")
    runtime = dict(public_names(core))
    known = runtime.copy()
    for name, kind in public_names(header):
        if runtime.get(name) == kind == "function":
            raise ValueError(f"{name} is already defined by the runtime core. Rename your function.")
        if name in known and known[name] != kind:
            raise ValueError(f"Native symbol {name} is both a {known[name]} and a {kind}. Rename one.")
        known[name] = kind
    check_fields(fields, known)
