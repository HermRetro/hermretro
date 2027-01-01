"""Private C helpers for the game's own translation unit."""

import re
from itertools import chain
from pathlib import Path

ART = Path("assets/art")
SOURCE = re.compile(r"(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-]+[.][ch]")
TOKEN = re.compile(r"\b[A-Za-z]\w*\b", re.ASCII)
IGNORE = re.compile(r'//[^\n]*|/\*.*?\*/|"(?:[^"\\]|\\.)*"|\'(?:[^\'\\]|\\.)*\'', re.DOTALL)


def tokens(code):
    return TOKEN.findall(IGNORE.sub(" ", code))


def references_native(game, out, names):
    """Inspect the game's own C before plugin implementations are added."""
    phases = chain.from_iterable(game.code.values())
    helpers = (text for _, text in game.helper_files.values())
    for code in chain(phases, game.functions, helpers, out.callbacks, out.files.values()):
        if isinstance(code, str) and any(name in code for name in names) and not names.isdisjoint(tokens(code)):
            return True
    return False


def add_helper(game, code, file):
    if file is None:
        if not isinstance(code, str) or not code.strip():
            raise ValueError("Give g.helper C declarations or file='logic.c'")
        game.functions.append(code)
        return
    if code is not None:
        raise ValueError("Give g.helper either C declarations or a file, not both")
    if not isinstance(file, (str, Path)) or not SOURCE.fullmatch(str(file)):
        raise ValueError("Use a relative .c or .h path under assets/art, such as file='logic/board.c'")
    path = ART / file
    if any(part.is_symlink() for part in [*path.parents, path]) or not path.is_file():
        raise ValueError(f"Keep {path} in a regular project file without links")
    name = path.as_posix()
    if name in game.helper_files:
        raise ValueError(f"{name} is already included in this game")
    # A private header restores the including unit's source location when
    # it ends. Copy the body verbatim so line numbers remain meaningful.
    header = f"game_helper_{len(game.helper_files)}.h"
    source = path.read_text(encoding="utf-8")
    game.helper_files[name] = (header, f'#line 1 "{name}"\n{source}\n')
    game.functions.append(f'#include "{header}"')
