"""Catch common studio mistakes in literal tool arguments. This is not a shell sandbox.

Inspect simple commands without expanding variables, reading scripts or guessing a terminal's cwd.
"""

import os
import re
import shlex

RESOURCE = "Use chromatic_* inspection and editing tools for .gbsproj and .gbsres files. Leave raw resources alone."
HELPER = "Save helper code in the game's scratch/ folder and run the script file. Keep drawing scripts in art/."
_PYTHON = re.compile(r"python(?:[23](?:\.\d+)?)?")
_OPERATORS = ";&|()\n"


def resource(path) -> bool:
    return isinstance(path, str) and path.lower().endswith((".gbsres", ".gbsproj"))


def read_refusal(args: dict) -> str | None:
    path = args.get("path")
    if resource(path) or resource(args.get("file_glob")):
        return RESOURCE
    if isinstance(path, str) and os.path.isabs(path) and "\0" not in path and resource(os.path.realpath(path)):
        return RESOURCE
    return None


def _commands(command: str):
    lexer = shlex.shlex(command, posix=True, punctuation_chars=_OPERATORS + "<>")
    lexer.whitespace = " \t\r"
    lexer.commenters = ""
    words = []
    for word in lexer:
        if word and all(c in _OPERATORS for c in word):
            if words:
                yield words
                words = []
        else:
            words.append(word)
    if words:
        yield words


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
        pattern = name in ("grep", "egrep", "fgrep", "rg")
        for i, arg in enumerate(args):
            previous = args[i - 1] if i else None
            if pattern:
                if previous in ("-g", "--glob", "--include") or arg.startswith(("-g", "--glob=", "--include=")):
                    if resource(arg):
                        return RESOURCE
                    continue
                if arg.startswith("-"):
                    continue
                pattern = False
                continue
            if arg in ("<<", "<<-"):
                return HELPER
            if name in ("echo", "printf") and previous not in (">", ">>", "<"):
                continue
            if resource(arg):
                return RESOURCE
        break
    return None


def terminal_refusal(command) -> str | None:
    if isinstance(command, str):
        try:
            for words in _commands(command):
                if reason := _refusal(words):
                    return reason
        except ValueError:
            pass  # Incomplete shell syntax is the terminal's to diagnose.
    return None
