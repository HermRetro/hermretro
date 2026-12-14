"""How backend features connect, checked from the source alone (AST, no imports, fast).

A feature lives in backend/<feature>/ and connects to others only through what they expose, so a change
inside one feature cannot quietly break another:

- A module may import the standard library, its own feature, backend.system and backend.hermes (the shared
  layers), and another feature only through its front door: ``from .. import catalog`` or
  ``from ..library import Registry``, using names in that front door's ``__all__``.
- Halves: a feature the broker loads keeps what needs Hermes in ``gateway/``, a package with its own front door
  (``from ..library.gateway import JobError``). Its root half never imports a gateway, backend.hermes or the
  broker's client; its gateway imports its own root half freely.
- backend.system imports nothing of ours outside itself; only backend.hermes imports backend.features.
- A front door (``backend/<feature>/__init__.py``, ``backend/<feature>/gateway/__init__.py``) has a literal
  ``__all__`` of names it binds, and never imports a private name except under a public alias listed in ``__all__``.
- Events: each name is declared once, in its owner's front door ``EVENTS`` (``<owner>.<what happened>``),
  emitted only by the owner, listened to only from a feature's listeners.py, and always a literal.
- backend/features.py lists every feature folder once. Imports are acyclic over halves (each feature's root half
  and its gateway).
"""

import ast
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


def imports(root: Path, path: Path):
    """(line, target module, imported names or None) for every import in the file, relative ones resolved."""
    name = module_name(root, path)
    package = name if path.name == "__init__.py" else name.rpartition(".")[0]
    for node in ast.walk(ast.parse(path.read_text(encoding="utf-8"))):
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


def front_door(root: Path, unit: str) -> dict:
    tree = ast.parse((root / "backend" / unit.replace(".", "/") / "__init__.py").read_text(encoding="utf-8"))
    found = {"__all__": None, "EVENTS": None, "bound": set(), "tree": tree}
    for node in tree.body:
        targets = [node.target] if isinstance(node, ast.AnnAssign) else getattr(node, "targets", [])
        for target in targets:
            if isinstance(target, ast.Name) and target.id in ("__all__", "EVENTS"):
                try:
                    found[target.id] = ast.literal_eval(node.value)
                except ValueError:
                    found[target.id] = "not a literal"
        if isinstance(node, (ast.Import, ast.ImportFrom)):
            found["bound"] |= {(a.asname or a.name).split(".")[0] for a in node.names}
        elif isinstance(node, (ast.FunctionDef, ast.ClassDef)):
            found["bound"].add(node.name)
        elif isinstance(node, (ast.Assign, ast.AnnAssign)):
            found["bound"] |= {t.id for t in targets if isinstance(t, ast.Name)}
    return found


def event_uses(path: Path):
    """(line, "emit" | "on", event name or None when not a literal) for every emit()/on() call."""
    for node in ast.walk(ast.parse(path.read_text(encoding="utf-8"))):
        if isinstance(node, ast.Call):
            func = node.func
            called = func.id if isinstance(func, ast.Name) else func.attr if isinstance(func, ast.Attribute) else None
            if called in ("emit", "on"):
                first = node.args[0] if node.args else None
                literal = first.value if isinstance(first, ast.Constant) and isinstance(first.value, str) else None
                yield node.lineno, called, literal


def check(root: Path) -> list[tuple[str, str, int, str]]:
    """Every broken rule as (rule, file, line, message)."""
    problems = []
    names = features(root)
    units = halves(root, names)
    doors = {unit: front_door(root, unit) for unit in units}
    exported = {unit: set(door["__all__"] or []) for unit, door in doors.items()}
    for unit, door in doors.items():
        where = f"backend/{unit.replace('.', '/')}/__init__.py"
        if not isinstance(door["__all__"], list):
            problems.append(
                ("front-door-export", where, 1, "has no literal __all__ list (what other features may use)")
            )
            continue
        for missing in sorted(set(door["__all__"]) - door["bound"]):
            problems.append(("front-door-export", where, 1, f"__all__ names {missing!r}, which it does not define"))
        if unit in names and unit not in SHARED and not isinstance(door["EVENTS"], dict):
            problems.append(("event", where, 1, "has no literal EVENTS dict (the events it emits; {} for none)"))
        for node in door["tree"].body:
            if isinstance(node, ast.ImportFrom):
                for alias in node.names:
                    if (
                        alias.name.startswith("_")
                        and (alias.asname or alias.name) not in door["__all__"]
                        and not (alias.asname or "").startswith("_")
                    ):
                        problems.append(
                            (
                                "front-door-export",
                                where,
                                node.lineno,
                                f"re-exports the private {alias.name!r} without listing a public alias in __all__",
                            )
                        )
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
        checked = []
        for line, target, imported, _asname in imports(root, path):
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
            if other == feature or other in SHARED or feature is None:
                continue
            if len(pieces) > len(unit.split(".")) + 1:
                problems.append(("front-door", rel, line, f"imports {target}, inside the {unit} feature"))
            for name, _alias in imported or []:
                if name not in exported.get(unit, set()):
                    problems.append(
                        (
                            "front-door",
                            rel,
                            line,
                            f"imports {name!r} from backend.{unit}, which its front door does not export (__all__)",
                        )
                    )
        problems += attribute_uses(root, path, rel, feature, units, exported)
        for line, kind, event in event_uses(path):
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


def module_import(target: str, name: str, units) -> bool:
    return target == "backend" or f"{target}.{name}".removeprefix("backend.") in units


def dotted(node) -> str | None:
    if isinstance(node, ast.Name):
        return node.id
    if isinstance(node, ast.Attribute) and (head := dotted(node.value)):
        return f"{head}.{node.attr}"
    return None


def attribute_uses(root, path, rel, feature, units, exported):
    """``alias.name`` (or ``backend.<feature>.name``) where alias is another feature's front door: the name must
    be exported. Covers `from backend import library [as x]`, `from .. import library`, `from ..library import
    gateway`, `import backend.library as x`, `import backend.library.gateway as x` and plain `import backend.library`
    or `import backend.library.gateway`."""
    aliases = {}
    qualified = False
    for _line, target, imported, asname in imports(root, path):
        if target.split(".")[0] != "backend":
            continue
        for name, alias in imported or []:
            if (unit := f"{target}.{name}".removeprefix("backend.")) in units:
                aliases[alias or name] = unit
        if imported is None and (unit := target.removeprefix("backend.")) in units:
            aliases[asname or target] = unit
        qualified = qualified or (imported is None and not asname)
    named = set(aliases)
    if qualified:
        aliases.update({f"backend.{unit}": unit for unit in units})
    aliases = {shown: unit for shown, unit in aliases.items() if unit.split(".")[0] not in (*SHARED, feature)}
    found = []
    if not aliases:
        return found
    for node in ast.walk(ast.parse(path.read_text(encoding="utf-8"))):
        shown = dotted(node.value) if isinstance(node, ast.Attribute) else None
        if shown not in aliases or f"{shown}.{node.attr}" in named:
            continue
        other = aliases[shown]
        if node.attr not in exported.get(other, set()):
            found.append(
                (
                    "front-door",
                    rel,
                    node.lineno,
                    f"uses {shown}.{node.attr}, which backend.{other}'s front door does not export (__all__)",
                )
            )
    return found


def feature_list(root: Path) -> list[str]:
    tree = ast.parse((root / "backend" / "features.py").read_text(encoding="utf-8"))
    for node in tree.body:
        if isinstance(node, ast.Assign) and any(getattr(t, "id", None) == "FEATURES" for t in node.targets):
            return list(ast.literal_eval(node.value))
    return []


FIXES = {
    "front-door": "import the feature's front door (from .. import <feature>) and use only names in its __all__; if "
    "you need more, export it there (backend/<feature>/__init__.py) or connect through an event",
    "layer": "move the code to the layer that may know about it (backend/hermes registers features; backend/system "
    "receives what it needs, as system/hermes_home.py does)",
    "front-door-export": "list the public name in __all__ (import a private one under a public alias)",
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
                "from ..catalog.project import json_object\n"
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
            (copy / "backend" / "catalog" / "planted.py").write_text("from ..library.gateway import jobs\n")
            (copy / "backend" / "install" / "planted.py").write_text(
                "from ..hermes import host\nfrom ..broker import try_connect\nfrom .gateway import installs\n"
            )
            (copy / "backend" / "install" / "gateway" / "planted.py").write_text(
                "from ...library.gateway.jobs import cancel\nfrom ...library.gateway import file_guard\n"
                "import backend.library.gateway\nfrom ...library import gateway\n\n"
                "backend.library.gateway.file_guard\ngateway.file_guard\nbackend.library.gateway.jobs\ngateway.jobs\n"
                "backend.library.observe\nbackend.library.EVENTS\n"
            )
            (copy / "backend" / "hermes" / "planted.py").write_text("from .. import features\n\nfeatures.rpc_files\n")
            (copy / "backend" / "publish" / "planted.py").write_text("from . import gateway\n")
            (copy / "backend" / "build" / "planted.py").write_text("from ..library import games\n")
            (copy / "backend" / "device" / "planted.py").write_text(
                "import backend.library\n\nbackend.library.gateway.JobError\n"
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
                "planted.py:1: [front-door] imports backend.catalog.project",
                "planted.py:4: [front-door] uses player.server",
                "planted.py:5: [event] emit('assets.not_declared')",
                "planted.py:6: [event] emits 'library.build_reported', owned by library",
                "backend/system/planted.py:1: [layer]",
                "backend/system/planted.py:2: [layer] backend.system imports backend.library",
                "backend/library/planted_registry.py:1: [layer] imports backend.features",
                "backend/setup/planted_alias.py:4: [front-door] uses lib.games",
                "backend/setup/planted_alias.py:5: [front-door] uses backend.library.games",
            ):
                self.assertIn(expected, text)
            for exported in (
                "backend/install/gateway/planted.py:8:",
                "backend/install/gateway/planted.py:9:",
                "backend/hermes/planted.py",
            ):
                self.assertNotIn(exported, text)
