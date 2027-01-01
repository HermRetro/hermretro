"""A studio engine is described in two places: ``backend/system/engines.py`` (what its chats may call) and
``backend/hermes/authoring.py`` (what their agent reads). Code elsewhere asks for a property of the chat's engine.
A check of which engine it is, or a table with a row per engine, scatters one engine over the backend again, and a
change made for one then reaches another."""

import ast
import unittest
from pathlib import Path

from backend.hermes import authoring
from backend.system import engines

ROOT = Path(__file__).resolve().parents[2]
DEFINITIONS = {"backend/system/engines.py", "backend/hermes/authoring.py"}
NAMES = {"ORIGINAL", "MODRETRO", "MODRETRO_C", "HERMRETRO", "HERMRETRO_V2", "HERMRETRO_V3", "SCRATCH"}
# No file format is called this, so a string key can only be the engine.
ONLY_AN_ENGINE = engines.HERMRETRO


def names_engine(node) -> bool:
    return any(
        isinstance(part, ast.Attribute)
        and part.attr in NAMES
        and isinstance(part.value, ast.Name)
        and part.value.id == "engines"
        for part in ast.walk(node)
    )


def reads_engine(node) -> bool:
    """``engine``, ``access.engine``, ``record["engine"]`` or ``record.get("engine")``."""
    if isinstance(node, ast.Subscript):
        keys = [node.slice]
    elif isinstance(node, ast.Call):
        keys = node.args
    else:
        return getattr(node, "attr", getattr(node, "id", None)) == "engine"
    return any(isinstance(key, ast.Constant) and key.value == "engine" for key in keys)


def compares_engine(node) -> bool:
    sides = [node.left, *node.comparators]
    literal = {part.value for side in sides for part in ast.walk(side) if isinstance(part, ast.Constant)}
    return names_engine(node) or (any(map(reads_engine, sides)) and not literal.isdisjoint(engines.PROFILES))


def scattered(source: str) -> list[int]:
    lines = []
    for node in ast.walk(ast.parse(source)):
        if isinstance(node, ast.Compare) and compares_engine(node):
            lines.append(node.lineno)
        if isinstance(node, ast.Dict):
            keys = [key for key in node.keys if key is not None]
            literal = {key.value for key in keys if isinstance(key, ast.Constant)}
            if any(map(names_engine, keys)) or {ONLY_AN_ENGINE, engines.SCRATCH} <= literal:
                lines.append(node.lineno)
    return lines


class EngineChoice(unittest.TestCase):
    def test_only_the_definitions_tell_engines_apart(self):
        for path in sorted((ROOT / "backend").rglob("*.py")):
            rel = path.relative_to(ROOT).as_posix()
            if rel not in DEFINITIONS:
                with self.subTest(rel):
                    self.assertEqual(
                        scattered(path.read_text(encoding="utf-8")),
                        [],
                        f"FIX: give the engine a property in {' or '.join(sorted(DEFINITIONS))} and ask for that.",
                    )

    def test_the_check_sees_each_form(self):
        for source in (
            "if access.engine == engines.MODRETRO: pass",
            "if access.engine == engines.HERMRETRO_V2: pass",
            "ok = engine in (engines.HERMRETRO, engines.SCRATCH)",
            "if access.engine == 'hermretro': pass",
            "ok = record.get('engine') in ('hermretro', 'gbdk')",
            "ok = record['engine'] != 'gbstudio'",
            "TEXT = {engines.MODRETRO: 'a'}",
            "TEXT = {'gbstudio': 'a', 'hermretro': 'b', 'gbdk': 'c'}",
        ):
            self.assertEqual(scattered(source), [1], source)
        for source in (
            "engine = engines.MODRETRO",
            "NAMES = {'gbstudio': 'GB Studio', 'gbdk': 'GBDK'}",
            "ok = engines.of(access.engine).format == 'gbstudio'",
        ):
            self.assertEqual(scattered(source), [], source)

    def test_every_engine_is_described_in_both(self):
        self.assertEqual(engines.ENGINES.keys(), authoring.AUTHORING.keys())
        self.assertEqual(engines.PROFILES.keys(), authoring.PROFILES.keys())
        for engine, chosen in engines.PROFILES.items():
            with self.subTest(engine):
                self.assertTrue((ROOT / "skills" / chosen.guide / "SKILL.md").is_file())
                text = authoring.of(engine)
                self.assertTrue(text.rules.startswith(chosen.name + ". "))
                self.assertIn(f"hermretro:{chosen.guide}", text.rules)
                listed = [*text.pages.items(), *text.planned_pages.items()]
                listed += [(skill, [page]) for skill, page in text.entry_pages.items()]
                for skill, pages in listed:
                    for page in pages:
                        self.assertTrue((ROOT / "skills" / skill / page).is_file(), f"{skill}/{page}")


if __name__ == "__main__":
    unittest.main()
