"""Catch common studio mistakes in literal tool arguments. This is not a shell sandbox.

Inspect simple commands without expanding variables, reading scripts or guessing a terminal's cwd.
"""

import os
import re
import shlex

RESOURCE = "Use chromatic_* inspection and editing tools for .gbsproj and .gbsres files. Leave raw resources alone."
HELPER = "Save helper code in the game's scratch/ folder and run the script file. Keep drawing scripts in art/."
_PYTHON = re.compile(r"python(?:[23](?:\.\d+)?)?")
# Keep quoted operators and hashes inside words. Only a hash at a token boundary starts a comment.
_TOKEN = re.compile(
    r"""[ \t\r]+|\#[^\n]*|[;&|()\n]+|<<-?|>>?|<|(?:[^ \t\r\n;&|()<>'"\\]|\\.|'[^']*'|"(?:[^"\\]|\\.)*")+""", re.S
)


def resource(path) -> bool:
    return isinstance(path, str) and path.lower().endswith((".gbsres", ".gbsproj"))


def read_refusal(args: dict) -> str | None:
    path = args.get("path")
    if resource(path) or resource(args.get("file_glob")):
        return RESOURCE
    if isinstance(path, str) and os.path.isabs(path) and "\0" not in path and resource(os.path.realpath(path)):
        return RESOURCE
    return None


def _join_lines(raw: str) -> str:
    """The shell removes backslash-newline outside single quotes before it reads a word."""
    if "\\\n" not in raw:
        return raw
    result = []
    quote = None
    chars = iter(raw)
    for char in chars:
        if char == "\\" and quote != "'":
            escaped = next(chars, "")
            if escaped != "\n":
                result.extend((char, escaped))
            continue
        if char == quote:
            quote = None
        elif not quote and char in ("'", '"'):
            quote = char
        result.append(char)
    return "".join(result)


def _tokens(command: str):
    offset = 0
    while token := _TOKEN.match(command, offset):
        offset = token.end()
        raw = token.group()
        if raw[0] not in " \t\r#" and (word := _join_lines(raw)):
            yield word


def _search_paths(args: list[str]):
    """Skip the search pattern and negative globs, wherever the glob options occur."""
    pattern = True
    options = True
    words = iter(args)
    for arg in words:
        if options and arg == "--":
            options = False
        elif options and arg in ("-g", "--glob", "--iglob", "--include"):
            glob = next(words, "")
            if not glob.startswith("!"):
                yield glob
        elif options and arg.startswith(("-g", "--glob=", "--iglob=", "--include=")):
            glob = arg[2:] if arg.startswith("-g") else arg.partition("=")[2]
            if not glob.startswith("!"):
                yield glob
        elif options and arg in ("-e", "--regexp"):
            next(words, None)
            pattern = False
        elif options and arg.startswith(("-e", "--regexp=")):
            pattern = False
        elif options and arg.startswith("-"):
            continue
        elif pattern:
            pattern = False
        else:
            yield arg


def _inline_python(args: list[str]) -> bool:
    for arg in args:
        if not arg.startswith("-") or arg in ("--", "-"):
            break
        if arg.startswith("-c") or re.match(r"^-[BiIOqsSuvVEx]+c", arg):
            return True
    return False


def _refusal(words: list[str]) -> str | None:
    for index, word in enumerate(words):
        name = os.path.basename(word)
        if name in ("env", "command", "exec") or re.match(r"^[a-zA-Z_]\w*=", word):
            continue
        args = words[index + 1 :]
        if _PYTHON.fullmatch(name) and _inline_python(args):
            return HELPER
        if name == "rm":
            for arg in args:
                if arg == "--":
                    break
                if arg == "--recursive" or re.match(r"^-[^-]*[rR]", arg):
                    return "Do not remove directories recursively. Check the files and remove only approved individual files."
        if name in ("echo", "printf"):
            return None
        paths = _search_paths(args) if name in ("grep", "egrep", "fgrep", "rg") else args
        if any(resource(path) for path in paths):
            return RESOURCE
        break
    return None


def inspect_terminal(command) -> tuple[str | None, list[tuple[str, bool]]]:
    """Return a refusal or the literal absolute output paths for the usual file guard."""
    if not isinstance(command, str):
        return None, []
    outputs = []
    words = []
    redirect = None
    for token in _tokens(command):
        if token[0] in ";&|()\n":
            if reason := _refusal(words):
                return reason, []
            words = []
            redirect = None
        elif token in ("<<", "<<-"):
            return HELPER, []
        elif token in ("<", ">", ">>"):
            redirect = token
        else:
            word = shlex.split(token)[0]
            if redirect:
                if resource(word):
                    return RESOURCE, []
                if redirect != "<" and os.path.isabs(word) and "\0" not in word:
                    outputs.append((word, False))
                redirect = None
            else:
                words.append(word)
    return _refusal(words), outputs
