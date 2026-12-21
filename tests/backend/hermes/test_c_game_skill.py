"""The C game skill without a toolchain: what it names exists, its C is the pieces' own text, every tool call it
shows is one the tool's schema accepts, and no command it shows runs a path through a shell.
tests/engine/c-real/c-*-real.test.mjs build and play the pieces themselves."""

import json
import re
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

from backend.features import FEATURES
from backend.hermes import catalog, declare
from backend.library.components.shipped import SHIPPED
from tests.acceptance.studio import schema_problem
from tests.backend.hermes.test_skills import ROOT, SKILLS, fenced

SKILL = SKILLS / "c-game-development"
TEMPLATES = SKILL / "templates"
PAGES = [SKILL / "SKILL.md", *sorted((SKILL / "references").glob("*.md"))]
SHELL = re.compile(r"\s*(?:\$\s*)?(?:cp|mv|rm|ln|cat|ls|cd|mkdir|rsync|tar|find|chmod|sh|bash|python3?|node|git)\s")


def text(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def c_blocks(path: Path) -> list[str]:
    blocks, current = [], None
    for line, inside in fenced(text(path).splitlines()):
        if line.lstrip().startswith("```"):
            if line.strip() == "```c":
                current = []
            elif current is not None:
                blocks.append("\n".join(current) + "\n")
                current = None
        elif inside and current is not None:
            current.append(line)
    return blocks


def section(path: Path, heading: str) -> str:
    return text(path).split(f"## {heading}\n", 1)[1].split("\n## ", 1)[0]


class CGameSkillTest(unittest.TestCase):
    def test_quick_reference_indexes_each_helper_and_keeps_source_on_demand(self):
        def read(request, response, components):
            access = SimpleNamespace(engine="hermretro", components=components)
            with patch.object(catalog.scope, "current", return_value=access):
                return catalog.discovery("skill_view", request, response)

        content = text(SKILL / "SKILL.md")
        groups = re.findall(r"^- [\w ]+ — ([a-z_ ]+)$", content, re.M)
        self.assertCountEqual(" ".join(groups).split(), SHIPPED.keys())
        args = {"name": "hermretro:c-game-development"}
        links = {
            "references": [f"references/{p.name}" for p in PAGES[1:]],
            "templates": [str(p.relative_to(SKILL)) for p in TEMPLATES.rglob("*") if p.is_file()],
        }
        raw = json.dumps({"content": "[Bundle context: Sibling skills]\n\n" + content, "linked_files": links})
        full = read(args, lambda _: raw, True)
        self.assertLess(len(full), 3000)
        body = content.split("---\n", 2)[-1].lstrip()
        self.assertEqual(json.loads(full), {"content": body, "linked_files": {"references": links["references"]}})
        control = read(args, lambda _: raw, False)
        self.assertIn("chromatic_rom_build", control)
        for hint in ("component", "jump_window", "templates", "starting.md", "pieces.md"):
            self.assertNotIn(hint, control)
        for path in (
            "references/components.md",
            "templates/pieces/motion.h",
            "templates/art/gbart.py",
            "references/pixel-art.md",
        ):
            page = json.dumps({"content": text(SKILL / path)})
            request = {**args, "file_path": path}
            self.assertEqual(json.loads(read(request, lambda _, result=page: result, True)), json.loads(page))
            self.assertIn("error", json.loads(read(request, self.fail, False)))

    def test_every_piece_is_in_the_table_and_every_file_it_names_exists(self):
        table = section(SKILL / "references" / "starting.md", "Pieces of C")
        named = set(re.findall(r"`(\w+\.[ch])`", table))
        files = {path.name for path in (TEMPLATES / "pieces").iterdir()}
        self.assertEqual(named, files)

    def test_every_piece_has_its_section_and_the_sample_game_names_its_files(self):
        pieces = text(SKILL / "references" / "pieces.md")
        for path in (TEMPLATES / "pieces").iterdir():
            self.assertIn(f"`{path.name}`", pieces, path.name)
        game = section(SKILL / "references" / "pieces.md", "The sample game")
        for name in re.findall(r"`((?:src/)?[\w.]+\.(?:c|h|json))`", game):
            self.assertTrue((TEMPLATES / "game" / name).is_file(), name)
        used = re.findall(r"`(\w+)`", game.split("It uses the pieces", 1)[1].split(":", 1)[0])
        runner = text(ROOT / "tests" / "engine" / "c-real" / "c-sample-game-real.test.mjs")
        listed = json.loads(re.search(r"GAME_PIECES = (\[.*?\]);", runner).group(1))
        self.assertEqual(used, listed)
        self.assertIn(", ".join(listed[:-1]) + " and " + listed[-1], text(TEMPLATES / "game" / "src" / "main.c"))

    def test_every_page_is_linked_from_the_skill(self):
        skill = text(SKILL / "SKILL.md")
        for page in PAGES[1:]:
            self.assertIn(f"](references/{page.name})", skill, page.name)

    def test_every_c_block_is_the_text_of_a_piece_or_the_sample_game(self):
        sources = [text(path) for path in sorted(TEMPLATES.rglob("*.[ch]"))]
        blocks = [(page.name, block) for page in PAGES for block in c_blocks(page)]
        self.assertGreater(len(blocks), 10)
        for page, block in blocks:
            self.assertTrue(any(block in source for source in sources), f"{page}:\n{block}")

    def test_every_tool_call_shown_is_one_its_schema_accepts(self):
        schemas = {tool.name: tool.schema["parameters"] for tool in declare.collect("backend", FEATURES).tools}
        calls = [
            (page.name, name, arguments)
            for page in PAGES
            for name, arguments in re.findall(r"`(chromatic_\w+)\s+(\{[^`]*\})`", text(page))
        ]
        self.assertGreater(len(calls), 10)
        self.assertIn("chromatic_rom_inspect", {name for _page, name, _arguments in calls})
        for page, name, arguments in calls:
            where = f"{page}: {name} {arguments}"
            self.assertIn(name, schemas, where)
            schema = {**schemas[name], "additionalProperties": False}
            self.assertIsNone(schema_problem(schema, json.loads(arguments), name), where)

    def test_a_tool_call_whose_string_the_schema_pattern_refuses_is_a_problem(self):
        schema = {tool.name: tool.schema for tool in declare.collect("backend", FEATURES).tools}[
            "chromatic_emulator_inspect"
        ]["parameters"]
        self.assertIsNone(schema_problem(schema, {"view": "memory", "symbol": "score"}, "arguments"))
        self.assertEqual(
            schema_problem(schema, {"view": "memory", "symbol": "player.score"}, "arguments"),
            "arguments.symbol does not match ^[A-Za-z_][A-Za-z0-9_]{0,99}$",
        )

    def test_no_shell_command_shown_takes_a_path_placeholder(self):
        for page in PAGES:
            lines = list(fenced(text(page).splitlines()))
            shown = [line for line, inside in lines if inside]
            shown += re.findall(r"`([^`]+)`", "\n".join(line for line, inside in lines if not inside))
            commands = [code for code in shown if SHELL.match(code) and re.search(r"<[^<>\s]+>", code)]
            self.assertEqual(commands, [], page.name)

    def test_each_engine_guide_stays_in_its_own_workflow(self):
        for skill in ("game-development", "from-scratch"):
            guide = text(SKILLS / skill / "SKILL.md")
            self.assertNotIn("c-game-development", guide)
            self.assertNotIn("templates/pieces", guide)
        guide = text(SKILLS / "c-game-development" / "SKILL.md")
        self.assertIn("references/pieces.md", guide)
        self.assertIn("chromatic_graphics_to_c", guide)


if __name__ == "__main__":
    unittest.main()
