import json
import re
import unittest
from unittest.mock import patch
from pathlib import Path

from backend.features import FEATURES
from backend.game import layout
from backend.hermes import authoring, declare, guides, scope
from backend.system import engines
from tests.acceptance.studio import schema_problem

ROOT = Path(__file__).resolve().parents[3]
SKILLS = ROOT / "skills"

# Mentions of Codex that deliberately name ModRetro's Codex product or keep a real path/URL.
CODEX_ALLOWED = (
    re.compile(r"https://github\.com/OpenAI-Partners/ModRetro-Chromatic-Plugin-for-Codex/\S*"),
    re.compile(r"ModRetro's Codex plugin"),
    re.compile(r"~/\.codex-gb-studio/chromatic"),
)

# Entry pages read whole, in one call. The others stay at 300 words.
WORDS = {"game-development": 900, "hermretro-game-uploading": 480}


def markdown_files():
    return sorted(SKILLS.rglob("*.md"))


def plugin_tools() -> set[str]:
    text = (ROOT / "skills/plugin.yaml").read_text()
    block = text.split("provides_tools:", 1)[1]
    return set(re.findall(r"^\s+-\s+(chromatic_\w+)\s*$", block, re.M))


def engine_tools(plugin: set[str]) -> set[str]:
    own = {"chromatic_studio_device_cli", "chromatic_present_game", "chromatic_game_info", "chromatic_build_report"}
    return {name[len("chromatic_") :] for name in plugin - own}


def fenced(lines):
    inside = False
    for line in lines:
        if line.lstrip().startswith("```"):
            inside = not inside
            yield line, True
        else:
            yield line, inside


def slug(heading: str) -> str:
    text = re.sub(r"[`*_]|\[([^\]]*)\]\([^)]*\)", lambda m: m.group(1) or "", heading.strip().lower())
    return re.sub(r"[^\w\- ]", "", text).replace(" ", "-")


def anchors(path: Path) -> set[str]:
    found, counts = set(), {}
    for line, inside in fenced(path.read_text().splitlines()):
        m = None if inside else re.match(r"#{1,6} (.+)$", line)
        if m:
            base = slug(m.group(1))
            n = counts.get(base, 0)
            counts[base] = n + 1
            found.add(base if n == 0 else f"{base}-{n}")
    return found


class SkillsTest(unittest.TestCase):
    def test_discovery_and_entry_pages(self):
        # Keep detail in references, loaded by job. Registration checks the indexed descriptions.
        entries = {p.parent.name: p for p in SKILLS.glob("*/SKILL.md")}
        self.assertTrue(entries)
        names = {f"hermretro:{key}" for key in entries}
        for name, path in entries.items():
            with self.subTest(skill=name):
                text = path.read_text()
                head, end, _ = text.partition("\n---\n")
                self.assertTrue(head.startswith("---\n") and end)
                self.assertIn(f"\nname: {name}\n", head + "\n")
                # Keep Chromatic's native authoring sequence and tool-selection rules together
                # in the ModRetro entry. Other skills still load their details on demand.
                self.assertLessEqual(len(text.split()), WORDS.get(name, 300))
                related = re.search(r"^ +related_skills: \[([^\]]+)\]$", head, re.M)
                self.assertIsNotNone(related)
                for skill in related[1].split(","):
                    self.assertIn(skill.strip(), names)

    def test_v3_common_workflows_stay_short(self):
        # Cover the pages repeatedly requested in maker trials. Bytes also count
        # dense code and links that the entry page's word limit misses.
        guide = SKILLS / "engine-v3"
        for topics, budget in (
            (("art", "controls", "interface", "play"), 7600),
            (("bare", "replay", "verification", "delivery"), 12_800),
        ):
            with self.subTest(topics=topics):
                pages = [guide / "SKILL.md", *(guide / "references" / f"{topic}.md" for topic in topics)]
                self.assertLessEqual(sum(len(page.read_bytes()) for page in pages), budget)

    def test_every_chromatic_tool_named_exists(self):
        tools = plugin_tools()
        self.assertTrue(tools)  # the full set is checked against registration by test_lockstep
        for path in markdown_files():
            for name in re.findall(r"\bchromatic_[a-z0-9_]*[a-z0-9]\b", path.read_text()):
                if name == "chromatic_emulator":  # the `chromatic_emulator_*` family
                    continue
                self.assertIn(name, tools, f"{path.relative_to(ROOT)} names unknown tool {name}")

    def test_recovery_guidance_matches_the_selected_engine(self):
        pages = SKILLS / "game-development/references"
        for name in ("project-authoring", "extensions-and-build", "tools/handing-over"):
            text = (pages / f"{name}.md").read_text()
            self.assertIn(".gbsproj", text, name)
            self.assertNotIn("gbdk.json", text, name)
        for guide in ("from-scratch", "c-game-development"):
            self.assertIn("gbdk.json", (SKILLS / guide / "SKILL.md").read_text())
        for path in markdown_files():
            text = " ".join(path.read_text().split())
            self.assertNotIn("only template", text, path)
            self.assertNotIn("GB_STUDIO_WORKSPACE_ROOT", text, path)

    def test_c_project_build_and_large_reviews_match_tool_contracts(self):
        schemas = {tool.name: tool.schema for tool in declare.collect("backend", FEATURES).tools}
        build = schemas["chromatic_rom_build"]["description"]
        self.assertIn("omit sourcePath", build)
        self.assertIn("single C file", build)
        self.assertIn("chromatic_rom_build {}", (SKILLS / "c-game-development/SKILL.md").read_text())
        review = schemas["chromatic_plan_review"]["parameters"]["properties"]
        tasks = schemas["chromatic_plan_progress"]["parameters"]["properties"]["tasks"]
        guide = (SKILLS / "game-planning/references/review.md").read_text()
        for key, field in (
            ("brief details", review["brief"]["properties"]["details"]),
            ("progress tasks", tasks),
            ("images", review["options"]),
        ):
            self.assertIn(f"{field['maxItems']} {key}", guide)
        self.assertIn("group maps", guide)

    def test_no_bare_engine_tool_calls(self):
        names = engine_tools(plugin_tools())
        multi = {n for n in names if "_" in n}
        single = names - multi
        problems = []
        for path in markdown_files():
            for number, (line, inside) in enumerate(fenced(path.read_text().splitlines()), 1):
                where = f"{path.relative_to(ROOT)}:{number}"
                if inside:
                    m = re.match(r"\s*([a-z][a-z0-9_]*)( \{|$)", line)
                    if m and m.group(1) in names:
                        problems.append(where)
                    continue
                for span in re.findall(r"`([^`]+)`", line):
                    m = re.match(r"([a-z][a-z0-9_]*)(.*)$", span)
                    if not m:
                        continue
                    name, rest = m.groups()
                    if (
                        (name in multi and (rest == "" or rest[0] in " .'"))
                        or (name in single and rest.startswith(" {"))
                        or (name.endswith("_") and rest == "*" and not name.startswith("chromatic_"))
                    ):
                        problems.append(f"{where} `{span}`")
        self.assertEqual(problems, [])

    def test_no_codex_host_wording(self):
        problems = []
        for path in SKILLS.rglob("*"):
            if not path.is_file() or path.suffix not in (".md", ".mjs"):
                continue
            for number, line in enumerate(path.read_text().splitlines(), 1):
                for allowed in CODEX_ALLOWED:
                    line = allowed.sub("", line)
                if re.search(r"codex", line, re.I) and not (path.suffix == ".mjs" and "imagegen" in line):
                    problems.append(f"{path.relative_to(ROOT)}:{number}: {line.strip()[:80]}")
        self.assertEqual(problems, [])
        for path in markdown_files():
            self.assertNotIn("built-in browser", path.read_text(), path)
            self.assertNotIn("modretro-chromatic-", path.read_text(), path)

    def test_recording_is_asked_only_for_the_runs_that_need_it(self):
        # recording:{} always boots fresh and every attempt counts against the recordings folder's quota.
        for path in markdown_files():
            self.assertNotRegex(path.read_text(), r"(?i)\b(start|record|play) every run\b", path)
        page = (SKILLS / "rom-debugging/references/stepped-playtesting.md").read_text()
        self.assertIn("Recording is opt-in", page)
        self.assertIn("checkpoint", page)

    @patch("backend.hermes.guides.recorder.available", return_value=True)
    def test_relative_links_resolve_and_every_page_is_reachable(self, _available):
        problems = []
        links = {path: set() for path in markdown_files()}

        def relative_links(text):
            for line, inside in fenced(text.splitlines()):
                if not inside:
                    for target in re.findall(r"\]\(([^)\s]+)\)", line):
                        if not re.match(r"[a-z][a-z0-9+.-]*:", target):
                            yield target

        for path in links:
            for target in relative_links(path.read_text()):
                file_part, _, anchor = target.partition("#")
                resolved = (path.parent / file_part).resolve() if file_part else path
                where = f"{path.relative_to(ROOT)} -> {target}"
                if not resolved.is_file() or SKILLS.resolve() not in resolved.parents:
                    problems.append(where)
                elif resolved.suffix == ".md":
                    links[path].add(resolved)
                    if anchor and anchor not in anchors(resolved):
                        problems.append(where + " (anchor)")
        self.assertEqual(problems, [])

        def available(engine, page, mode):
            skill, *path = page.relative_to(SKILLS).parts
            return scope.skill_allowed(engine, {"name": f"hermretro:{skill}", "file_path": "/".join(path)}, mode=mode)

        for engine in engines.PROFILES:
            for page in links:
                for mode in ("build_it", "guided"):
                    if available(engine, page, mode):
                        if page.name == "SKILL.md" and page.parent.name in authoring.of(engine).entry_pages:
                            # Native entry content and its links are checked on the source page below.
                            continue
                        # Check the links the agent actually receives after the guide is scoped.
                        skill, *parts = page.relative_to(SKILLS).parts
                        args = {"name": f"hermretro:{skill}", "file_path": "/".join(parts)}
                        view = guides.filter_view({"content": page.read_text()}, args, engine, True, mode)
                        for link in relative_links(view["content"]):
                            target = (page.parent / link.partition("#")[0]).resolve()
                            if target.suffix != ".md":
                                continue
                            self.assertTrue(
                                available(engine, target, mode), f"{engine}: {page} links to blocked {target}"
                            )

        # Even a pair of pages linking to one another needs a route from an entry page.
        pending = list(SKILLS.glob("*/SKILL.md"))
        for engine, chosen in authoring.PROFILES.items():
            pending.extend(SKILLS / skill / page for skill, page in chosen.entry_pages.items())
            for (skill, entry), page in chosen.local_pages.items():
                self.assertIn(SKILLS / skill / entry, links)
                local = SKILLS / engines.of(engine).guide / page
                self.assertTrue(available(engine, local, "guided"))
                pending.append(local)
        for page in (
            "game-development/references/tools/handing-over.md",
            "game-planning/references/gb-studio-routes.md",
            "game-planning/references/gb-studio-sound.md",
        ):
            pending.append(SKILLS / page)
        seen = set()
        while pending:
            page = pending.pop()
            if page not in seen:
                seen.add(page)
                pending.extend(links[page])
        self.assertEqual(sorted(path.relative_to(SKILLS) for path in links.keys() - seen), [])


class ReplayGuideTest(unittest.TestCase):
    def test_unfinished_reports_and_previews_have_distinct_reasons(self):
        guide = (SKILLS / "rom-debugging/references/plan-replay.md").read_text().replace("\n", " ")
        self.assertIn("`chromatic_present_game` only for early previews allowed by the current mode", guide)
        self.assertIn("a failure you cannot fix or a turn that built nothing", guide)
        self.assertIn("use `unfinished` only on `chromatic_build_report`", guide)


class UploadingSkillTest(unittest.TestCase):
    """The publishing skill keeps its name and the owner's steps in their order."""

    SKILL = SKILLS / "hermretro-game-uploading" / "SKILL.md"

    def test_its_description_distinguishes_local_export_and_github(self):
        head = self.SKILL.read_text().split("\n---\n", 1)[0]
        self.assertIn("\nname: hermretro-game-uploading\n", head)
        self.assertIn('description: "Export locally or publish a game to GitHub."', head.splitlines())

    def test_its_steps_go_in_order_and_never_push_by_hand(self):
        text = self.SKILL.read_text()
        self.assertEqual([path.name for path in self.SKILL.parent.iterdir()], ["SKILL.md"], "one page, one call")
        steps = re.findall(r"^(\d)\. \*\*(.+?)\*\*", text, re.M)
        self.assertEqual([number for number, _ in steps], [str(n) for n in range(1, 9)])
        order = ["Share → GitHub", '{"action":"preview"', "draft a one-line changelog", '{"action":"check","changes":',
                 "MEDIA:<card.coverPath>", "Ask the user to confirm", "The approved push creates",
                 "Only after the user explicitly agrees", "returned `review` key", "public link"]  # fmt: skip
        found = [text.index(part) for part in order]
        self.assertEqual(found, sorted(found))
        for command in ("git push", "gh repo create", "gh auth login"):
            self.assertNotIn(command, text)
        flat = " ".join(text.split())
        self.assertIn("Never run a repository command", flat)
        self.assertIn("Never change, rebuild or reorganize files without the user's agreement.", flat)
        self.assertNotIn('{"action":"check"}', text, "the first check carries the changelog line")

    def test_the_readme_it_asks_for_names_only_published_files(self):
        for page in (self.SKILL, SKILLS / "game-delivery" / "SKILL.md"):
            text = " ".join(page.read_text().split())
            for name in ("cover.png", *layout.GAME_ROMS):
                self.assertIn(f"`{name}`", text, page)
            self.assertLess(text.index("`cover.png`"), text.index("`build/game.gbc`"), page)
            self.assertRegex(text, r"never `docs/`|Never link or name `docs/`", page)


class ToolGuideTest(unittest.TestCase):
    """Every registered tool has an example in the worker fixtures or a live guide."""

    GUIDE = SKILLS / "game-development"

    def permanent_tools(self):
        # The optional guide follows the same availability check as its tool.
        conditional = {t.name for t in declare.collect("backend", FEATURES).tools if t.check_fn}
        self.assertEqual(conditional, {"chromatic_device_capture"})
        for page in markdown_files():
            if page == SKILLS / "deployment/references/chromatic-capture.md":
                self.assertIn("chromatic_device_capture", page.read_text())
                continue
            self.assertNotRegex(
                page.read_text(), r"(?i)chromatic_device_capture|emulation / device|device capture|USB audio", str(page)
            )
        return plugin_tools() - conditional

    def examples(self):
        fixture = ROOT / "tests/engine/fixtures/authoring/worker-examples.json"
        found = {name: (fixture.name, calls) for name, calls in json.loads(fixture.read_text()).items()}
        studio = sorted((self.GUIDE / "references" / "tools").glob("*.md"))
        for page in [
            *studio,
            SKILLS / "game-planning/references/gb-studio-routes.md",
            SKILLS / "game-planning/references/review-tools.md",
            SKILLS / "pixel-art/references/c-graphics.md",
            SKILLS / "c-game-development/references/components.md",
            SKILLS / "c-game-development/references/building.md",
            SKILLS / "c-game-development/references/playing-and-faults.md",
        ]:
            for name, body in re.findall(r"^## `(chromatic_\w+)`$\n(.*?)(?=^#|\Z)", page.read_text(), re.M | re.S):
                self.assertNotIn(name, found, "duplicate example source")
                calls = re.findall(rf"^- \*\*Example:\*\* `{name} (.+?)`", body, re.M)
                found[name] = (page.name, [json.loads(args) for args in calls])
        return found

    def test_every_tool_has_examples(self):
        examples = self.examples()
        self.assertEqual(self.permanent_tools(), set(examples))
        for name, (_, calls) in examples.items():
            self.assertTrue(calls, name)

    def test_authoring_entry_calls_match_the_registered_parameters(self):
        schemas = {tool.name: tool.schema["parameters"] for tool in declare.collect("backend", FEATURES).tools}
        calls = re.findall(r"`(chromatic_\w+) (\{[^`]*\})`", (self.GUIDE / "SKILL.md").read_text())
        self.assertIn("chromatic_project_create", [name for name, _ in calls])
        for name, example in calls:
            self.assertIsNone(schema_problem(schemas[name], json.loads(example), name))

    def test_example_validation_checks_lengths_counts_and_values_in_maps(self):
        for schema, bad in (
            ({"minLength": 1}, ""),
            ({"maxLength": 1}, "ab"),
            ({"minItems": 3}, ["red", "blue"]),
            ({"maxItems": 1}, [1, 2]),
            ({"additionalProperties": {"type": "string"}}, {"A": 2}),
            ({"maxProperties": 8}, {str(i): i for i in range(9)}),
            ({"propertyNames": {"pattern": "^[A-Z]+$"}}, {"topdown": "hero"}),
        ):
            with self.subTest(schema=schema):
                self.assertIsNotNone(schema_problem(schema, bad, "example"))

    def test_each_example_matches_its_schema(self):
        schemas = {tool.name: tool.schema["parameters"] for tool in declare.collect("backend", FEATURES).tools}
        for name, (page, calls) in self.examples().items():
            for args in calls:
                with self.subTest(page=page, tool=name, example=args):
                    schema = {**schemas[name], "additionalProperties": False}
                    for field, length in (("expectedRevision", 64), ("expectedSha256", 64), ("sessionId", 32)):
                        if re.fullmatch(r"<[^>]+>", str(args.get(field))):
                            args[field] = "a" * length
                    self.assertIsNone(schema_problem(schema, args, name))

    def test_the_other_engines_link_to_their_own_examples(self):
        listed = []
        for skill in ("from-scratch", "c-game-development"):
            self.assertIn("](../pixel-art/references/c-graphics.md)", (SKILLS / skill / "SKILL.md").read_text())
        listed.append(("chromatic_graphics_to_c", "c-graphics.md"))
        guide = (SKILLS / "c-game-development/SKILL.md").read_text()
        for tool, page in (
            ("chromatic_c_check", "building.md"),
            ("chromatic_emulator_input_test", "playing-and-faults.md"),
            ("chromatic_emulator_trials", "playing-and-faults.md"),
        ):
            self.assertIn(f"](references/{page})", guide)
            self.assertIn(tool, guide)
            listed.append((tool, page))
        self.assertIn("](references/components.md)", (SKILLS / "c-game-development/SKILL.md").read_text())
        listed.extend(
            (name, "components.md") for name in self.permanent_tools() if name.startswith("chromatic_component_")
        )
        planning = (SKILLS / "game-planning/SKILL.md").read_text()
        self.assertIn("](references/review-tools.md)", planning)
        for name in self.permanent_tools():
            if name.startswith("chromatic_plan_"):
                self.assertIn(name, planning)
                listed.append((name, "review-tools.md"))
        examples = self.examples()
        for name, page in listed:
            self.assertEqual(examples[name][0], page, name)
