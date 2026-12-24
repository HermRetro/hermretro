"""How backend features connect, checked from the source alone (AST, no imports, fast).

A feature lives in backend/<feature>/ and connects to others only through what they expose, so a change
inside one feature cannot quietly break another:

- A module may import the standard library, its own feature, backend.system and backend.hermes (the shared
  layers), and another feature only through its front door: ``from .. import game`` or
  ``from ..library import Registry``, using names in that front door's ``__all__``.
- A front door exports a whole module only when that module declares its own ``__all__``, and another feature uses
  only names in it (``game.project.valid_id``), never the door or module whole, nor a module of ours it imports
  (``paths.safe_io``). A shared layer's ``__all__`` lists the modules features may import, used the same way, and
  its docstring says the same list ("Features may import ...").
- No name starting with an underscore is reached from another feature, and no ``__all__`` lists one.
- A name that stands for another feature's front door or module in a file is bound only by that import, so each
  use of it is that feature's.
- Halves: a feature the broker loads keeps what needs Hermes in ``gateway/``, a package with its own front door
  (``from ..library.gateway import JobError``). Its root half never imports a gateway, backend.hermes or the
  broker's client; its gateway imports its own root half freely.
- backend.system imports nothing of ours outside itself; only backend.hermes imports backend.features.
- A front door (``backend/<feature>/__init__.py``, ``backend/<feature>/gateway/__init__.py``) has a literal
  ``__all__`` of names it binds, never imports a private name, and exports a module only by ``from . import``.
- Events: each name is declared once, in its owner's front door ``EVENTS`` (``<owner>.<what happened>``),
  emitted only by the owner, listened to only from a feature's listeners.py, and always a literal.
- backend/features.py lists every feature folder once. Imports are acyclic over halves (each feature's root half
  and its gateway).
"""

import ast
import functools
import re
from graphlib import CycleError, TopologicalSorter
import shutil
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SHARED = ("system", "hermes")


def features(root: Path) -> list[str]:
    return sorted(p.name for p in (root / "backend").iterdir() if p.is_dir() and (p / "__init__.py").is_file())


def halves(root: Path, names: list[str]) -> list[str]:
    return names + [f"{name}.gateway" for name in names if (root / "backend" / name / "gateway").is_dir()]


def half(path_parts: tuple[str, ...], units) -> str:
    """The half a module of backend/ (its parts below backend/) or an import target (below backend.) is in."""
    gateway = ".".join(path_parts[:2])
    return gateway if gateway in units else path_parts[0]


def module_name(root: Path, path: Path) -> str:
    parts = list(path.relative_to(root).with_suffix("").parts)
    return ".".join(parts[:-1] if parts[-1] == "__init__" else parts)


def nodes_of(path: Path) -> list:
    """Every node of the file, walked once: each rule below reads this list."""
    return list(ast.walk(parsed(path)))


def imports(root: Path, path: Path, nodes: list):
    """(line, target module, imported names or None, alias) for every import in the file, relative ones resolved."""
    name = module_name(root, path)
    package = name if path.name == "__init__.py" else name.rpartition(".")[0]
    for node in nodes:
        if isinstance(node, ast.Import):
            for alias in node.names:
                yield node.lineno, alias.name, None, alias.asname
        elif isinstance(node, ast.ImportFrom):
            if node.level:
                parts = package.split(".") if package else []
                base = parts[: len(parts) - (node.level - 1)]
                source = ".".join(base + ([node.module] if node.module else []))
            else:
                source = node.module or ""
            yield node.lineno, source, [(a.name, a.asname) for a in node.names], None


def read_module(path: Path) -> dict:
    tree = parsed(path)
    found = {"__all__": None, "EVENTS": None, "bound": bound(tree.body), "tree": tree}
    for node in tree.body:
        targets = [node.target] if isinstance(node, ast.AnnAssign) else getattr(node, "targets", [])
        for target in targets:
            if isinstance(target, ast.Name) and target.id in ("__all__", "EVENTS"):
                try:
                    found[target.id] = ast.literal_eval(node.value)
                except ValueError:
                    found[target.id] = "not a literal"
    return found


def bound(body) -> set[str]:
    """The names a module's top level binds, inside its if and try blocks too."""
    names = set()
    for node in body:
        if isinstance(node, (ast.Import, ast.ImportFrom)):
            names |= {(a.asname or a.name).split(".")[0] for a in node.names}
        elif isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)):
            names.add(node.name)
        elif isinstance(node, (ast.Assign, ast.AnnAssign)):
            targets = [node.target] if isinstance(node, ast.AnnAssign) else node.targets
            names |= {n.id for target in targets for n in ast.walk(target) if isinstance(n, ast.Name)}
        elif isinstance(node, (ast.If, ast.Try)):
            handlers = [line for handler in getattr(node, "handlers", []) for line in handler.body]
            names |= bound(node.body + node.orelse + getattr(node, "finalbody", []) + handlers)
    return names


def front_door(root: Path, unit: str) -> dict:
    return read_module(root / "backend" / unit.replace(".", "/") / "__init__.py")


def module_file(folder: Path, name: str) -> Path | None:
    return next((p for p in (folder / f"{name}.py", folder / name / "__init__.py") if p.is_file()), None)


def exported_modules(root: Path, unit: str, door: dict) -> dict[str, dict]:
    """The modules a front door exports whole (``from . import name``, the name in its __all__), each declared."""
    folder = root / "backend" / unit.replace(".", "/")
    listed = door["__all__"] if isinstance(door["__all__"], list) else []
    found = {}
    for node in door["tree"].body:
        if isinstance(node, ast.ImportFrom) and node.level == 1 and not node.module:
            for alias in node.names:
                shown = alias.asname or alias.name
                if shown in listed and (path := module_file(folder, alias.name)):
                    found[shown] = read_module(path) | {"path": path}
    return found


def statements(body):
    """A module's top-level statements, those inside its if and try blocks too."""
    for node in body:
        yield node
        if isinstance(node, (ast.If, ast.Try)):
            handlers = [line for handler in getattr(node, "handlers", []) for line in handler.body]
            yield from statements(node.body + node.orelse + getattr(node, "finalbody", []) + handlers)


@functools.cache
def parsed(path: Path) -> ast.Module:
    return ast.parse(path.read_text(encoding="utf-8"))


@functools.cache
def stands_for(root: Path, path: Path, name: str) -> Path | None:
    return module_of(root, path, name)


def module_of(root: Path, path: Path, name: str, seen: frozenset = frozenset()) -> Path | None:
    """The file of our module that a top-level name of the module at path stands for, followed through imports and
    assignments (``from .x import name``, ``name = other``, ``name = package.module``); None when it is not one."""
    if (path, name) in seen or not path.is_file():
        return None
    seen |= {(path, name)}
    node, imported = top_bindings(path).get(name, (None, None))
    if isinstance(node, ast.Import):
        parts = imported.split(".")
        return module_file(root.joinpath(*parts[:-1]), parts[-1])
    if isinstance(node, ast.ImportFrom):
        return imported_module(root, path, node, imported, seen)
    if node is not None:
        return assigned_module(root, path, dotted(node.value), seen)
    return None


@functools.cache
def top_bindings(path: Path) -> dict[str, tuple]:
    """Each top-level name's first binding: (the import, the module or name it imports) or (the assignment, None)."""
    found = {}
    for node in statements(parsed(path).body):
        if isinstance(node, ast.Import):
            for alias in node.names:
                shown = alias.asname or alias.name.split(".")[0]
                found.setdefault(shown, (node, alias.name if alias.asname else shown))
        elif isinstance(node, ast.ImportFrom):
            for alias in node.names:
                found.setdefault(alias.asname or alias.name, (node, alias.name))
        elif isinstance(node, (ast.Assign, ast.AnnAssign)) and node.value is not None:
            targets = [node.target] if isinstance(node, ast.AnnAssign) else node.targets
            for target in targets:
                if isinstance(target, ast.Name):
                    found.setdefault(target.id, (node, None))
    return found


def imported_module(root: Path, path: Path, node: ast.ImportFrom, name: str, seen: frozenset) -> Path | None:
    folder = path.parents[node.level - 1] if node.level else root
    if node.module:
        folder = folder.joinpath(*node.module.split("."))
    if found := module_file(folder, name):
        return found
    source = module_file(folder.parent, folder.name) if node.module else None
    return module_of(root, source, name, seen) if source else None


def assigned_module(root: Path, path: Path, shown: str | None, seen: frozenset) -> Path | None:
    if shown is None:
        return None
    head, *rest = shown.split(".")
    found = module_of(root, path, head, seen)
    for part in rest:
        if found is None:
            return None
        found = (found.name == "__init__.py" and module_file(found.parent, part)) or module_of(root, found, part, seen)
    return found


def private(name: str) -> bool:
    return name.startswith("_") and not (name.startswith("__") and name.endswith("__"))


def may_import(tree) -> list[str]:
    """The modules a shared layer's docstring says features may import."""
    said = (ast.get_docstring(tree) or "").partition("Features may import")[2].partition("\n\n")[0]
    return sorted(re.findall(r"``(\w+)``", said))


def event_uses(nodes: list, rel: str):
    """(line, "emit" | "on", event name or None when not a literal) for every emit()/on() call."""
    for node in nodes:
        if isinstance(node, ast.Call):
            func = node.func
            called = func.id if isinstance(func, ast.Name) else func.attr if isinstance(func, ast.Attribute) else None
            # The SDK subscribes to typed Hermes hooks, separate from our feature events.
            if rel == "backend/hermes/sdk.py" and called == "on" and ast.unparse(func) == "plugin.on":
                continue
            if rel == "backend/hermes/api.py" and ast.unparse(func) == "_services.events.emit":
                continue
            if called in ("emit", "on"):
                first = node.args[0] if node.args else None
                literal = first.value if isinstance(first, ast.Constant) and isinstance(first.value, str) else None
                yield node.lineno, called, literal


def check(root: Path) -> list[tuple[str, str, int, str]]:
    """Every broken rule as (rule, file, line, message), each file parsed once in the pass."""
    try:
        return connections(root)
    finally:
        for cache in (parsed, top_bindings, stands_for):
            cache.cache_clear()


def connections(root: Path) -> list[tuple[str, str, int, str]]:
    problems = []
    names = features(root)
    units = halves(root, names)
    doors = {unit: front_door(root, unit) for unit in units}
    known = {
        "exported": {unit: set(door["__all__"] or []) for unit, door in doors.items()},
        "modules": {unit: exported_modules(root, unit, door) for unit, door in doors.items() if unit not in SHARED},
        "listed": {layer: set(doors[layer]["__all__"] or []) for layer in SHARED},
        "used": {},
        "root": root,
    }
    for unit, door in doors.items():
        problems += door_problems(root, unit, door, known)
    declared: dict[str, list[str]] = {}
    for feature in names:
        door = doors[feature]
        for event in door["EVENTS"] if isinstance(door["EVENTS"], dict) else {}:
            declared.setdefault(event, []).append(feature)
            if event.split(".")[0] != feature:
                problems.append(
                    (
                        "event",
                        f"backend/{feature}/__init__.py",
                        1,
                        f"declares {event!r}; a feature declares only its own events ({feature}.<what happened>)",
                    )
                )
    for event, owners in declared.items():
        if len(owners) > 1:
            problems.append(("event", f"backend/{owners[1]}/__init__.py", 1, f"{event!r} is declared by {owners}"))
    dependencies = {unit: set() for unit in units}
    emitted = set()
    paths_to_check = sorted((root / "backend").rglob("*.py"))
    if (root / "__init__.py").is_file():
        paths_to_check.append(root / "__init__.py")
    for path in paths_to_check:
        rel = str(path.relative_to(root))
        if rel == "__init__.py":
            feature = own = "__root__"
        else:
            parts = path.relative_to(root / "backend").parts
            feature = parts[0] if len(parts) > 1 else None
            own = half(parts, units) if feature else None
        root_half = feature is not None and f"{feature}.gateway" in units and own == feature
        nodes = nodes_of(path)
        found = list(imports(root, path, nodes))
        checked = []
        for line, target, imported, _asname in found:
            # `from .. import library` / `from . import gateway` import modules: judge each as
            # `import backend.<name>`, so the layer and halves rules apply to them too.
            modules = [name for name, _alias in imported or [] if module_import(target, name, units)]
            checked += [(line, f"{target}.{name}", None) for name in modules]
            names_only = [(name, alias) for name, alias in imported or [] if name not in modules]
            if imported is None or names_only:
                checked.append((line, target, names_only or None))
        for line, target, imported in checked:
            pieces = target.split(".")
            if pieces[0] != "backend":
                continue
            other = pieces[1] if len(pieces) > 1 else None
            if other == "features":
                if feature not in ("hermes", "__root__"):
                    problems.append(
                        ("layer", rel, line, "imports backend.features; only the Hermes layer registers features")
                    )
                continue
            if feature == "system" and other is not None and other != "system":
                problems.append(
                    ("layer", rel, line, f"backend.system imports backend.{other}; system is the bottom layer")
                )
                continue
            if other is None:  # `import backend`
                continue
            unit = half(tuple(pieces[1:]), units)
            if own in dependencies and unit in dependencies and unit != own:
                dependencies[own].add(unit)
            if root_half and (unit.endswith(".gateway") or other in ("hermes", "broker")):
                problems.append(
                    ("halves", rel, line, f"imports {target}, which needs Hermes, from {feature}'s root half")
                )
                continue
            if other == user(feature) or feature is None:
                continue
            if other in SHARED:
                problems += shared_imports(root, rel, line, pieces, imported, known["listed"][other])
                continue
            if len(pieces) > len(unit.split(".")) + 1:
                problems.append(("front-door", rel, line, f"imports {target}, inside the {unit} feature"))
            else:
                known["used"].setdefault((unit,), set()).update(name for name, _alias in imported or [])
            for name, _alias in imported or []:
                if private(name):
                    problems.append(("private", rel, line, f"imports the private {name!r} from backend.{unit}"))
                elif name not in known["exported"].get(unit, set()):
                    problems.append(
                        (
                            "front-door",
                            rel,
                            line,
                            f"imports {name!r} from backend.{unit}, which its front door does not export (__all__)",
                        )
                    )
        problems += attribute_uses(nodes, found, rel, user(feature), units, known)
        for line, kind, event in event_uses(nodes, rel):
            if event is None:
                problems.append(("event", rel, line, f"{kind}() with a name that is not a string literal"))
            elif event not in declared:
                problems.append(("event", rel, line, f"{kind}({event!r}): no front door declares it in EVENTS"))
            elif kind == "emit" and feature not in declared[event]:
                problems.append(
                    ("event", rel, line, f"emits {event!r}, owned by {declared[event][0]}; only the owner emits")
                )
            elif kind == "on" and path.name != "listeners.py":
                problems.append(("event", rel, line, f"listens to {event!r} outside a listeners.py"))
            if kind == "emit":
                emitted.add(event)
    problems += unused(root, doors, known)
    for event in sorted(set(declared) - emitted):
        problems.append(
            ("event", f"backend/{declared[event][0]}/__init__.py", 1, f"declares {event!r}, which nothing emits")
        )
    try:
        TopologicalSorter(dependencies).prepare()
    except CycleError as cycle:
        problems.append(("layer", "backend/features.py", 1, "import cycle over halves: " + " -> ".join(cycle.args[1])))
    listed = feature_list(root)
    expected = [name for name in names if name != "system"]
    if sorted(listed) != expected or len(listed) != len(set(listed)):
        problems.append(
            ("layer", "backend/features.py", 1, f"FEATURES lists {listed}; every feature folder once: {expected}")
        )
    return problems


def door_problems(root: Path, unit: str, door: dict, known: dict) -> list[tuple[str, str, int, str]]:
    where = f"backend/{unit.replace('.', '/')}/__init__.py"
    if not isinstance(door["__all__"], list):
        return [("front-door-export", where, 1, "has no literal __all__ list (what other features may use)")]
    problems = [
        ("private", where, 1, f"__all__ lists the private {name!r}") for name in door["__all__"] if private(name)
    ]
    if unit in SHARED:
        folder = root / "backend" / unit
        for name in sorted(door["__all__"]):
            if not private(name) and module_file(folder, name) is None:
                problems.append(
                    ("shared", where, 1, f"__all__ lists {name!r}, which is not a module of backend.{unit}")
                )
        if (said := may_import(door["tree"])) != sorted(door["__all__"]):
            problems.append(
                (
                    "shared",
                    where,
                    1,
                    f"its docstring says features may import {said}; __all__ lists {sorted(door['__all__'])}",
                )
            )
        return problems
    for missing in sorted(set(door["__all__"]) - door["bound"]):
        problems.append(("front-door-export", where, 1, f"__all__ names {missing!r}, which it does not define"))
    if "." not in unit and not isinstance(door["EVENTS"], dict):
        problems.append(("event", where, 1, "has no literal EVENTS dict (the events it emits; {} for none)"))
    for node in door["tree"].body:
        if isinstance(node, ast.ImportFrom):
            problems += [
                ("private", where, node.lineno, f"imports the private {alias.name!r}")
                for alias in node.names
                if private(alias.name)
            ]
    for name in sorted(set(door["__all__"]) - set(known["modules"][unit])):
        if module := stands_for(root, root / where, name):
            problems.append(
                (
                    "front-door-export",
                    where,
                    1,
                    f"exports {module.relative_to(root)} as {name!r} other than by `from . import`, so its __all__ "
                    "goes unchecked",
                )
            )
    for module in known["modules"][unit].values():
        shown = str(module["path"].relative_to(root))
        if not isinstance(module["__all__"], list):
            problems.append(
                ("front-door-export", shown, 1, f"{where} exports it whole, so it needs a literal __all__ list")
            )
            continue
        problems += [("private", shown, 1, f"__all__ lists the private {n!r}") for n in module["__all__"] if private(n)]
        for missing in sorted(set(module["__all__"]) - module["bound"]):
            problems.append(("front-door-export", shown, 1, f"__all__ names {missing!r}, which it does not define"))
    return problems


def module_import(target: str, name: str, units) -> bool:
    return target == "backend" or f"{target}.{name}".removeprefix("backend.") in units


def dotted(node) -> str | None:
    if isinstance(node, ast.Name):
        return node.id
    if isinstance(node, ast.Attribute) and (head := dotted(node.value)):
        return f"{head}.{node.attr}"
    return None


def user(feature: str | None) -> str | None:
    """The plugin's own __init__.py registers it with Hermes, so it counts as the Hermes layer."""
    return "hermes" if feature == "__root__" else feature


def shared_imports(root, rel, line, pieces, imported, listed) -> list[tuple[str, str, int, str]]:
    layer, module = pieces[1], pieces[2] if len(pieces) > 2 else None
    if module is None:
        return [
            ("private", rel, line, f"imports the private {name!r} from backend.{layer}")
            if private(name)
            else (
                "shared",
                rel,
                line,
                f"imports backend.{layer}.{name}, which backend.{layer} does not list in __all__",
            )
            for name, _alias in imported or []
            if name not in listed
        ]
    if module not in listed:
        return [("shared", rel, line, f"imports {'.'.join(pieces)}, which backend.{layer} does not list in __all__")]
    path = module_file(root / "backend" / layer, module)
    found = []
    for name, _alias in imported or []:
        if private(name):
            found.append(("private", rel, line, f"imports the private {name!r} from {'.'.join(pieces)}"))
        elif path and (passed := stands_for(root, path, name)):
            found.append(
                (
                    "shared",
                    rel,
                    line,
                    f"imports {name!r} from {'.'.join(pieces)}, the module {passed.relative_to(root)} it imports, "
                    "not where it is listed",
                )
            )
    return found


def aliases_in(found, units, known) -> tuple[dict, set, dict]:
    """What each name standing for another feature means in this file: ("door", unit), ("module", unit, name) or
    ("shared", layer, module); which of them the file names by its own import (not by `import backend.x`); and
    every import binding of each name, with its first line."""
    aliases, bindings = {}, {}
    qualified = False
    for line, target, imported, asname in found:
        for name, alias in imported or [(target, asname)]:
            bindings.setdefault((alias or name).split(".")[0], {}).setdefault((target, name), line)
        pieces = target.split(".")
        if pieces[0] != "backend":
            continue
        owner = target.removeprefix("backend.")
        for name, alias in imported or []:
            if (unit := f"{target}.{name}".removeprefix("backend.")) in units:
                aliases[alias or name] = ("door", unit)
            elif owner in SHARED:
                aliases[alias or name] = ("shared", owner, name)
            elif name in known["modules"].get(owner, {}):
                aliases[alias or name] = ("module", owner, name)
        if imported is None and asname:
            if owner in units:
                aliases[asname] = ("door", owner)
            elif len(pieces) == 3 and pieces[1] in SHARED:
                aliases[asname] = ("shared", pieces[1], pieces[2])
        if imported is None and not asname:
            qualified = True
            if owner in units:
                aliases[target] = ("door", owner)
    named = set(aliases)
    if qualified:
        aliases.update({f"backend.{unit}": ("door", unit) for unit in units if f"backend.{unit}" not in aliases})
    return aliases, named, bindings


def resolve(shown: str, aliases: dict, known: dict):
    """What a dotted name in the file is: through the longest alias it starts with, then a door's exported module or
    a shared layer's listed module. None for anything else (a name, or not another feature's)."""
    parts = shown.split(".")
    for cut in range(len(parts), 0, -1):
        if (target := aliases.get(".".join(parts[:cut]))) is None:
            continue
        for part in parts[cut:]:
            kind, owner = target[0], target[1]
            if kind == "door" and owner in SHARED:
                target = ("shared", owner, part)
            elif kind == "door" and part in known["modules"][owner]:
                target = ("module", owner, part)
            else:
                return None
        return target
    return None


def reach(shown: str, attr: str, target, known) -> tuple[str, str] | None:
    """The rule ``shown.attr`` breaks, with why, or None."""
    kind, owner = target[0], target[1]
    where = f"backend.{owner}" + (f".{target[2]}" if len(target) > 2 else "")
    if private(attr):
        return "private", f"uses {shown}.{attr}, a private name of {where}"
    if kind == "door" and owner in SHARED and attr not in known["listed"][owner]:
        return ("shared", f"uses {shown}.{attr}, a module {where} does not list in __all__")
    if kind == "door" and owner not in SHARED and attr not in known["exported"].get(owner, set()):
        return ("front-door", f"uses {shown}.{attr}, which {where}'s front door does not export (__all__)")
    if kind == "module" and attr not in listed_or_all(known["modules"][owner][target[2]]["__all__"]):
        return ("front-door", f"uses {shown}.{attr}, which {where} does not list in its __all__")
    return None


def passed_on(shown: str, attr: str, target, known) -> tuple[str, str] | None:
    """``paths.safe_io``: a module of ours that another feature's module or a shared module imports is reached from
    where it is listed, not through the module that imports it."""
    if len(target) < 3:
        return None
    kind, owner, name = target
    root = known["root"]
    path = module_file(root / "backend" / owner, name) if kind == "shared" else known["modules"][owner][name]["path"]
    if path and (module := stands_for(root, path, attr)):
        rule = "shared" if kind == "shared" else "front-door"
        return rule, f"uses {shown}.{attr}, the module {module.relative_to(root)} it imports, not where it is listed"
    return None


def listed_or_all(names):
    """A module's __all__, or everything when it has none (its door is reported for that instead)."""
    return names if isinstance(names, list) else Everything()


class Everything:
    def __contains__(self, name):
        return True


def attribute_uses(nodes, found_imports, rel, feature, units, known):
    """``alias.name`` (or ``backend.<feature>.name``) where alias is another feature's front door, a module it
    exports or a shared layer's module: the name must be exported there and public. Covers `from backend import
    library [as x]`, `from .. import library`, `from ..library import gateway`, `from ..game import project`,
    `from ..system import paths`, `import backend.library as x`, `import backend.system.paths as x` and plain
    `import backend.library` or `import backend.library.gateway`."""
    aliases, named, bindings = aliases_in(found_imports, units, known)
    aliases = {shown: target for shown, target in aliases.items() if target[1].split(".")[0] != feature}
    found = []
    if not aliases:
        return found
    for node in nodes:
        shown = dotted(node.value) if isinstance(node, ast.Attribute) else None
        if shown is None or f"{shown}.{node.attr}" in named or (target := resolve(shown, aliases, known)) is None:
            continue
        if target[1] not in SHARED:
            known["used"].setdefault(target[1:], set()).add(node.attr)
        if broken := reach(shown, node.attr, target, known) or passed_on(shown, node.attr, target, known):
            found.append((broken[0], rel, node.lineno, broken[1]))
    simple = {shown: target for shown, target in aliases.items() if shown in named and "." not in shown}
    return found + whole(nodes, rel, aliases, known) + rebound(nodes, rel, simple, bindings)


def whole(nodes, rel, aliases, known) -> list[tuple[str, str, int, str]]:
    """Another feature's door or module, and a shared layer or its module, is used by its names
    (``project.valid_id``, ``paths.runtime_dir``), never handed on whole, so the names it lists are all the names
    other features reach."""
    values = {id(node.value) for node in nodes if isinstance(node, ast.Attribute)}
    found = []
    for node in nodes:
        if not isinstance(node, (ast.Name, ast.Attribute)) or id(node) in values or isinstance(node.ctx, ast.Store):
            continue
        shown = dotted(node)
        if shown and (target := resolve(shown, aliases, known)):
            rule = "shared" if target[1] in SHARED else "front-door"
            found.append((rule, rel, node.lineno, f"uses {shown} ({full_name(target)}) whole, not by its names"))
    return found


def unused(root, doors, known) -> list[tuple[str, str, int, str]]:
    """A front door, and a module it exports whole, list only names another feature uses: a door does not grow."""
    found = []
    for unit, modules in known["modules"].items():
        listed = [(f"backend/{unit.replace('.', '/')}/__init__.py", (unit,), doors[unit]["__all__"])]
        listed += [(str(m["path"].relative_to(root)), (unit, name), m["__all__"]) for name, m in modules.items()]
        for where, key, names in listed:
            for name in sorted(set(names) - known["used"].get(key, set()) if isinstance(names, list) else ()):
                found.append(("unused", where, 1, f"__all__ lists {name!r}, which no other feature uses"))
    return found


def rebound(nodes, rel, aliases, bindings) -> list[tuple[str, str, int, str]]:
    """A name that stands for another feature's door or module is bound by nothing else in the file (no second
    import, local, parameter, function or class), so a use of it is always that feature's: the check reads names,
    not scopes."""
    found = []
    for name, target in aliases.items():
        lines = sorted(bindings.get(name, {}).values())
        if len(lines) > 1:
            found.append(("rebound", rel, lines[1], f"imports {name!r} again; it stands for {full_name(target)} here"))
    members = {id(node) for node in class_members(nodes)}
    for node in nodes:
        if id(node) in members:
            continue
        if isinstance(node, ast.Name) and isinstance(node.ctx, ast.Store):
            name = node.id
        elif isinstance(node, ast.arg):
            name = node.arg
        elif isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)):
            name = node.name
        else:
            continue
        if name in aliases:
            found.append(
                ("rebound", rel, node.lineno, f"binds {name!r}, which stands for {full_name(aliases[name])} here")
            )
    return found


def class_members(nodes):
    """What a class body binds (its methods and attributes): they live on the class, not in the file's names."""
    for body in (node.body for node in nodes if isinstance(node, ast.ClassDef)):
        for line in body:
            if isinstance(line, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)):
                yield line
            elif isinstance(line, (ast.Assign, ast.AnnAssign)):
                targets = [line.target] if isinstance(line, ast.AnnAssign) else line.targets
                yield from (n for target in targets for n in ast.walk(target) if isinstance(n, ast.Name))


def full_name(target) -> str:
    return "backend." + ".".join(target[1:])


def feature_list(root: Path) -> list[str]:
    tree = ast.parse((root / "backend" / "features.py").read_text(encoding="utf-8"))
    for node in tree.body:
        if isinstance(node, ast.Assign) and any(getattr(t, "id", None) == "FEATURES" for t in node.targets):
            return list(ast.literal_eval(node.value))
    return []


FIXES = {
    "front-door": "import the feature's front door (from .. import <feature>) and use only names in its __all__, or in "
    "the __all__ of a module it exports whole; if you need more, export it there (backend/<feature>/__init__.py, or "
    "that module's __all__) or connect through an event",
    "layer": "move the code to the layer that may know about it (backend/hermes registers features; backend/system "
    "receives what it needs, as system/hermes_home.py does)",
    "front-door-export": "list the public name in __all__; export a module whole only by `from . import <module>`, "
    "and that module declares its own __all__ after its imports: the names other features use",
    "private": "make the name public where it is defined (drop the underscore there and in its own feature) and list it "
    "in __all__: a name another feature needs is not private",
    "shared": "import only the modules backend/<layer>/__init__.py lists in __all__ and use them by their names, never "
    "handed on whole; a feature that needs another module adds it there and to that docstring's 'Features may import' "
    "list",
    "unused": "drop the name from __all__ (its own feature imports it from the module that defines it); a door lists "
    "only what other features use",
    "rebound": "rename the local, parameter or second import, so the name means that feature's door or module "
    "everywhere in the file",
    "halves": "keep the root half loadable by the broker: move the code that needs Hermes (backend.hermes, the "
    "broker's client, a gateway) into the feature's gateway/, or hand the value in from there",
    "event": "declare the event once in its owner's front door EVENTS ('<owner>.<what happened>': 'payload'), emit it "
    "only there, listen from backend/<feature>/listeners.py (in its gateway/ when it has one), and use string literals",
}


def report(problems) -> str:
    if not problems:
        return ""
    lines = [f"{file}:{line}: [{rule}] {message}" for rule, file, line, message in problems]
    rules = sorted({rule for rule, _, _, _ in problems})
    return (
        "\nBackend features connect only through what they expose, so changing one cannot quietly break another:\n  "
        + "\n  ".join(lines)
        + "\n"
        + "\n".join(f"FIX ({rule}): {FIXES[rule]}" for rule in rules)
    )


class Boundaries(unittest.TestCase):
    def test_backend_features_connect_only_through_front_doors_and_declared_events(self):
        message = report(check(ROOT))
        self.assertFalse(message, message)

    def test_the_check_bites(self):
        """Plant one break of each kind in a copy of backend/ and see each reported."""
        with tempfile.TemporaryDirectory() as tmp:
            copy = Path(tmp)
            shutil.copytree(ROOT / "backend", copy / "backend", ignore=shutil.ignore_patterns("__pycache__"))
            assets = copy / "backend" / "assets" / "planted.py"
            assets.write_text(
                "from ..game.project import json_object\n"
                "from .. import player\n"
                "from ..system.events import emit, on\n"
                "player.server\n"
                "emit('assets.not_declared')\n"
                "emit('library.build_reported')\n"
            )
            (copy / "backend" / "system" / "planted.py").write_text(
                "from ..hermes import api\nfrom .. import library\n"
            )
            (copy / "backend" / "library" / "planted_registry.py").write_text("from .. import features\n")
            (copy / "backend" / "setup" / "planted_alias.py").write_text(
                "import backend.library as lib\nimport backend.library\n\nlib.games\nbackend.library.games\n"
            )
            (copy / "__init__.py").write_text("from .backend.benchmark.rpcs import resume_deletions\n")
            (copy / "backend" / "game" / "planted.py").write_text("from ..library.gateway import jobs\n")
            (copy / "backend" / "install" / "planted.py").write_text(
                "from ..hermes import host\nfrom ..broker import try_connect\nfrom .gateway import installs\n"
            )
            (copy / "backend" / "install" / "gateway" / "planted.py").write_text(
                "from ...library.gateway.jobs import cancel\nfrom ...library.gateway import file_guard\n"
                "import backend.library.gateway\nfrom ...library import gateway\n\n"
                "backend.library.gateway.file_guard\ngateway.file_guard\nbackend.library.gateway.jobs.cancel\ngateway.jobs.status\n"
                "backend.library.observe\nbackend.library.EVENTS\n"
            )
            (copy / "backend" / "hermes" / "planted.py").write_text("from .. import features\n\nfeatures.rpc_files\n")
            (copy / "backend" / "publish" / "planted.py").write_text("from . import gateway\n")
            (copy / "backend" / "build" / "planted.py").write_text("from ..library import games\n")
            (copy / "backend" / "device" / "planted.py").write_text(
                "import backend.library\n\nbackend.library.gateway.JobError\n"
            )
            (copy / "backend" / "benchmark" / "planted_names.py").write_text(
                "from .. import game, runs\n"
                "from ..game import project\n"
                "from ..hermes import _api, prompt\n"
                "from ..hermes.tools import TOOLS\n"
                "from ..system import paths\n"
                "from ..system.paths import _x\n"
                "import backend.game\n"
                "import backend.hermes.contracts\n"
                "from . import driver as project\n"
                "project.not_listed\n"
                "game.project.GAME_FILES\n"
                "game.project.not_listed\n"
                "backend.game.project.not_listed\n"
                "paths._x\n"
                "runs.kinds._private\n"
                "print(game.project)\n"
                "def planted(paths):\n"
                "    runs = paths\n"
                "class Planted:\n"
                "    project = 1\n"
                "    def runs(self):\n"
                "        return 1\n"
                "from .. import hermes\n"
                "service = paths\n"
                "layer = hermes\n"
                "paths.safe_io.atomic_write_bytes\n"
                "game.project.shelf_reads.read\n"
                "from ..hermes.host import contracts as schemas\n"
            )
            edit(copy / "backend" / "game" / "project.py", r"^__all__ = \[", '__all__ = ["shelf_reads", ')
            (copy / "backend" / "device" / "planted_inner.py").write_text("__all__ = []\n")
            (copy / "backend" / "device" / "planted_via.py").write_text("from . import planted_inner\n")
            edit(copy / "backend" / "runs" / "kinds.py", r"^__all__ = \[[^]]*\]\n", "")
            edit(
                copy / "backend" / "runs" / "deletions.py",
                r"^__all__ = \[",
                '__all__ = ["_hidden", "missing", "planted_unused", ',
            )
            with (copy / "backend" / "runs" / "deletions.py").open("a") as planted:
                planted.write("def _hidden(): pass\ndef planted_unused(): pass\n")
            edit(
                copy / "backend" / "device" / "__init__.py",
                r"^__all__ = \[",
                '__all__ = ["_planted", "planted_inner", "planted_alias", ',
            )
            door = copy / "backend" / "device" / "__init__.py"
            private_import = len(door.read_text().splitlines()) + 1
            with door.open("a") as planted:
                planted.write(
                    "from .flash_rules import _x\nfrom .planted_via import planted_inner\nfrom . import planted_via\n"
                    "_planted = 1\nplanted_alias = planted_via\n"
                )
            edit(copy / "backend" / "hermes" / "__init__.py", r"^__all__ = \[", '__all__ = ["nothing_here", ')
            edit(
                copy / "backend" / "system" / "__init__.py", "Features may import ", "Features may import ``planted``, "
            )
            text = report(check(copy))
            for expected in (
                "import cycle over halves:",
                "backend/install/planted.py:1: [halves] imports backend.hermes, which needs Hermes, from install's root half",
                "backend/install/planted.py:2: [halves] imports backend.broker",
                "backend/install/planted.py:3: [halves] imports backend.install.gateway",
                "backend/install/gateway/planted.py:1: [front-door] imports backend.library.gateway.jobs, inside the "
                "library.gateway feature",
                "backend/install/gateway/planted.py:2: [front-door] imports 'file_guard' from backend.library.gateway",
                "backend/install/gateway/planted.py:6: [front-door] uses backend.library.gateway.file_guard,",
                "backend/install/gateway/planted.py:7: [front-door] uses gateway.file_guard,",
                "backend/install/gateway/planted.py:10: [front-door] uses backend.library.observe,",
                "backend/install/gateway/planted.py:11: [front-door] uses backend.library.EVENTS,",
                "backend/publish/planted.py:1: [halves] imports backend.publish.gateway",
                "backend/build/planted.py:1: [front-door] imports 'games' from backend.library",
                "backend/device/planted.py:3: [front-door] uses backend.library.gateway,",
                "__init__.py:1: [front-door] imports backend.benchmark.rpcs",
                "planted.py:1: [front-door] imports backend.game.project",
                "planted.py:4: [front-door] uses player.server",
                "planted.py:5: [event] emit('assets.not_declared')",
                "planted.py:6: [event] emits 'library.build_reported', owned by library",
                "backend/system/planted.py:1: [layer]",
                "backend/system/planted.py:2: [layer] backend.system imports backend.library",
                "backend/library/planted_registry.py:1: [layer] imports backend.features",
                "backend/setup/planted_alias.py:4: [front-door] uses lib.games",
                "backend/setup/planted_alias.py:5: [front-door] uses backend.library.games",
                "backend/runs/kinds.py:1: [front-door-export] backend/runs/__init__.py exports it whole, so it needs a "
                "literal __all__",
                "backend/runs/deletions.py:1: [private] __all__ lists the private '_hidden'",
                "backend/runs/deletions.py:1: [front-door-export] __all__ names 'missing', which it does not define",
                "backend/runs/deletions.py:1: [unused] __all__ lists 'planted_unused', which no other feature uses",
                "backend/device/__init__.py:1: [private] __all__ lists the private '_planted'",
                f"backend/device/__init__.py:{private_import}: [private] imports the private '_x'",
                "backend/device/__init__.py:1: [front-door-export] exports backend/device/planted_inner.py as "
                "'planted_inner' other than by `from . import`",
                "backend/device/__init__.py:1: [front-door-export] exports backend/device/planted_via.py as "
                "'planted_alias' other than by `from . import`",
                "backend/hermes/__init__.py:1: [shared] __all__ lists 'nothing_here', which is not a module",
                "backend/system/__init__.py:1: [shared] its docstring says features may import",
                "planted_names.py:3: [private] imports the private '_api' from backend.hermes",
                "planted_names.py:3: [shared] imports backend.hermes.prompt, which backend.hermes does not list",
                "planted_names.py:4: [shared] imports backend.hermes.tools, which backend.hermes does not list",
                "planted_names.py:6: [private] imports the private '_x' from backend.system.paths",
                "planted_names.py:8: [shared] imports backend.hermes.contracts, which backend.hermes does not list",
                "planted_names.py:9: [rebound] imports 'project' again; it stands for backend.game.project here",
                "planted_names.py:10: [front-door] uses project.not_listed, which backend.game.project does not list",
                "planted_names.py:12: [front-door] uses game.project.not_listed, which backend.game.project",
                "planted_names.py:13: [front-door] uses backend.game.project.not_listed, which backend.game.project",
                "planted_names.py:14: [private] uses paths._x, a private name of backend.system.paths",
                "planted_names.py:15: [private] uses runs.kinds._private, a private name of backend.runs.kinds",
                "planted_names.py:16: [front-door] uses game.project (backend.game.project) whole",
                "planted_names.py:17: [rebound] binds 'paths', which stands for backend.system.paths here",
                "planted_names.py:18: [rebound] binds 'runs', which stands for backend.runs here",
                "planted_names.py:24: [shared] uses paths (backend.system.paths) whole, not by its names",
                "planted_names.py:25: [shared] uses hermes (backend.hermes) whole, not by its names",
                "planted_names.py:26: [shared] uses paths.safe_io, the module backend/system/safe_io.py it imports",
                "planted_names.py:27: [front-door] uses game.project.shelf_reads, the module backend/game/shelf_reads.py",
                "planted_names.py:28: [shared] imports 'contracts' from backend.hermes.host, the module "
                "backend/hermes/contracts.py it imports",
            ):
                self.assertIn(expected, text)
            for exported in (
                "backend/install/gateway/planted.py:8:",
                "backend/install/gateway/planted.py:9:",
                "backend/hermes/planted.py",
                "planted_names.py:11:",
                "planted_names.py:20:",
                "planted_names.py:21:",
                "backend/runs/kinds.py:1: [unused]",
            ):
                self.assertNotIn(exported, text)


def edit(path: Path, pattern: str, new: str) -> None:
    text, count = re.subn(pattern, new, path.read_text(encoding="utf-8"), count=1, flags=re.MULTILINE)
    assert count, (path, pattern)
    path.write_text(text, encoding="utf-8")
