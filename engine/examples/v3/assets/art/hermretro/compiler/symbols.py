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


def check_symbols(header, fields):
    # The native core is shipped in the project. Read it alongside the selected plugin API.
    core = Path("src/core.h").read_text(encoding="utf8")
    known = {}
    for name, kind in public_names(core + "\n" + header):
        if name in known and known[name] != kind:
            raise ValueError(f"Native symbol {name} is both a {known[name]} and a {kind}. Rename one.")
        known[name] = kind
    for name in fields:
        if name in known or name in KEYWORDS or name.startswith(("hr_", "hrp_", "HR_")):
            raise ValueError(
                f"{name} is reserved by C or an active plugin. Rename the game field to my_{name}."
            )
