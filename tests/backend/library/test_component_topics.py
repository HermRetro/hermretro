"""Check short natural-language lookups through the V3 project selected by Hermes."""

import json

from backend.library.components import discovery, topics
from backend.library.components.packages import Packages
from backend.system import paths

from .plugin_fixture import ComponentCase


class ComponentTopics(ComponentCase):
    def test_lookup_cues_use_tokens_reachable_by_their_own_query(self):
        for item in (*topics.FOCUS, *topics.ACTIONS):
            for cue in item.cues:
                with self.subTest(cue=cue):
                    self.assertEqual(set(cue.split()), discovery.terms(cue))

    def test_shared_choices_resolve_once_from_the_selected_game(self):
        guidance = Packages(self.one, None).guidance
        for pair, key, choice in [
            (("world", "bodies"), "material", "wall_left"),
            (("actors", "encounters"), "behavior", "patrol"),
        ]:
            first, second = [guidance.topic(name) for name in pair]
            self.assertEqual(first[key], second[key])
            self.assertIn(choice, first[key])
            self.assertNotIn("shared", second)
        entry = {"calls": ["g.test(name)"]}
        guidance.manual = {
            "old": {**entry, "material": ["floor"]},
            "one": {**entry, "shared": {"material": "old"}},
            "two": {**entry, "shared": {"material": "one"}},
            "self": {**entry, "shared": {"material": "self"}},
            "override": {**entry, "shared": {"calls": "old"}},
            "invalid": {**entry, "shared": {"material": []}},
        }
        self.assertEqual(guidance.topic("one")["material"], ["floor"])
        for key in ("two", "self", "override", "invalid"):
            self.assertEqual(guidance.topic(key), {})

    def test_exact_methods_return_one_signature_including_mixed_case_and_do_not_run_code(self):
        # The api:game guide is distinct from the Game constructor.
        self.assertEqual(next(iter(self.call("search", query="api:game")["matches"])), "api:game")
        for query, method in [
            ("g.player()", "g.player"),
            ("api:actor.origin", "actor.origin"),
            ("studioproject.report", "StudioProject.report"),
            ("api:encode_tiles", "encode_tiles"),
        ]:
            name = "api:" + method
            signature = self.call("inspect", name=name)["guide"]["calls"][0]
            self.assertEqual(self.call("search", query=query)["matches"], {name: signature})
            self.assertEqual(self.call("search", query=query, namesOnly=True)["names"], [name])
            self.assertEqual(self.call("search", query=query, offset=1)["matches"], {})

    def test_background_script_keeps_the_task_recipe_with_cancellation(self):
        result = self.call("search", query="cancel a background script")
        self.assertEqual(result["inspect"], ["recipe:tasks"])
        self.assertIn("hr_task_stop", self.call("inspect", name="recipe:tasks")["example"])

    def test_platform_alone_keeps_both_surfaces_and_player_movement_visible(self):
        result = self.call("search", query="platform")
        self.assertIn("motion", result["matches"])
        self.assertIn("bodies", result["matches"])

    def test_similar_words_do_not_override_specific_mechanics(self):
        for query, first in [
            ("control a cursor with the D-pad", "drift"),
            ("the guard notices noise and investigates", "encounters"),
            ("a timed notice without locking game input", "interface"),
            ("migrate a gbsproj", "api:studio"),
        ]:
            with self.subTest(query=query):
                self.assertEqual(first, next(iter(self.call("search", query=query)["matches"])))

    def test_shortcuts_reference_real_calls_in_the_right_guide(self):
        guidance = Packages(self.one, None).guidance
        cues = set()
        for tip in (*topics.FOCUS, *topics.ACTIONS):
            with self.subTest(topic=tip.topic, method=tip.method):
                self.assertTrue(tip.supported(guidance))
                if tip.page:
                    path = paths.PLUGIN_ROOT / "skills/engine-v3/references" / (tip.page + ".md")
                    self.assertTrue(path.is_file(), path)
                for cue in tip.cues:
                    local = tip.topic if tip in topics.ACTIONS else None
                    key = (local, frozenset(cue.split()))
                    self.assertNotIn(key, cues)
                    cues.add(key)

    def test_first_page_supplies_an_action_and_only_short_signatures(self):
        for query, first, call in [
            ("pin the score bug to the screen", "actors", "g.actor"),
            ("select a costume for my NPC", "actors", "actor.pose"),
            ("Tiled map JSON", "api:maps", "g.world.load"),
            ("compare screen pixels", "api:checks", "scenario.same_as"),
            ("custom event with two arguments", "api:events", "g.event"),
            ("make a reusable script", "api:events", "g.event"),
            ("cancel a script", "tasks", "g.task"),
            ("check the destination before a teleport", "world", "g.world.clear"),
            ("find a safe teleport into a different room", "world", "g.world.clear"),
            ("mute music channel 3", "audio", "g.audio.intensity"),
            ("move the cursor over an icon", "pointer", "g.hotspot"),
            ("sliding window panel", "overlay", "g.ui.overlay"),
            ("parallel cutscene", "tasks", "g.sequence"),
            ("ride a moving platform", "bodies", "g.platform"),
            ("change the DMG palette", "api:device", "g.shades"),
            ("monochrome shades", "api:device", "g.shades"),
            ("read the second controller", "api:device", "g.sgb.pad"),
            ("two players using separate gamepads", "api:device", "g.sgb.pad"),
            ("read four joypads", "api:device", "g.sgb.pad"),
            ("4 controllers", "api:device", "g.sgb.pad"),
            ("keep my enemies always awake", "actors", "g.actor"),
            ("import VM_MEMCPY", "api:gbvm", "g.gbvm"),
            ("mark tagged tiles", "world", "g.terrain"),
            ("import FX Hammer sound effects", "audio", "g.audio.load_effect"),
            ("Give me separate run and walk clips", "animation", "actor.animation"),
            ("add a Super Game Boy border", "api:device", "g.sgb.border"),
            ("combo multiplier", "scoring", "g.scoring"),
            ("print the current screen", "printer", "g.printer.capture"),
            ("ease a number over eight frames", "timers", "g.tween"),
            ("schedule an NPC by time of day", "town", "g.town.schedule"),
            ("recover a save after power loss", "save", "g.save.enable"),
            ("measure the difficulty of a jump", "api:checks", "g.timing"),
            ("movement callback", "api:controller", "g.motion.on"),
            ("lock the camera during a boss fight", "camera", "g.camera.limit"),
            ("frame a camera rectangle", "camera", "g.camera.window"),
            ("set the camera anchor", "camera", "g.camera.anchor"),
            ("enter or leave a zone", "contact", "g.zone"),
            ("large trigger", "contact", "g.zone"),
            ("reset camera limits", "camera", "g.camera.reset_bounds"),
            ("restore the camera bounds", "camera", "g.camera.reset_bounds"),
            ("limit the camera to a room", "camera", "g.camera.bounds"),
        ]:
            with self.subTest(query=query):
                found = self.call("search", query=query)
                target = "api:" + call
                self.assertEqual(first, next(iter(found["matches"])))
                self.assertEqual([target], found["inspect"])
                signature = self.call("inspect", name=target)["guide"]["calls"][0]
                self.assertEqual(found.get("calls"), [signature] if len(signature) <= 136 else None)
                self.assertLess(len(json.dumps(found)), 760)
                self.assertNotIn("inspect", self.call("search", query=query, offset=1))
                self.assertNotIn("calls", self.call("search", query=query, namesOnly=True))
        self.assertEqual(self.call("search", query="pin icon to screen")["use"], "pinned=True")
        native = self.call("search", query="typed plugin events")
        self.assertEqual(native["reference"], "references/plugin-api.md")
        self.assertEqual(native["inspect"], ["api:g.call"])

    def test_actions_refine_only_the_leading_topic_and_preserve_recipes(self):
        query = "print a postcard of the current screen"
        found = self.call("search", query=query)
        self.assertEqual(found["inspect"], ["api:g.printer.capture"])
        names = self.call("search", query=query, namesOnly=True)
        self.assertEqual(names["names"][0], "printer")
        self.assertNotIn("calls", names)
        self.assertNotIn("calls", self.call("search", query="no combo multiplier"))
        self.assertEqual(self.call("search", query="restore a backup save slot")["inspect"], ["recipe:bookmark"])
        guidance = Packages(self.one, None).guidance
        self.assertIsNone(topics.action("link", {"screen"}, guidance))
        self.assertIsNone(topics.action("interface", {"capture"}, guidance))

    def test_action_uses_only_methods_exported_by_the_selected_game(self):
        path = self.one / "src/baked/index.json"
        path.parent.mkdir(parents=True, exist_ok=True)
        manual = {
            "printer": {"calls": ["g.printer.image(file)"]},
            "weather": {"calls": ["g.use(name)"]},
            "world": {"calls": ["g.room(name)"]},
        }
        path.write_text(json.dumps({"version": 3, "manual": manual}))
        guidance = Packages(self.one, None).guidance
        self.assertIsNone(topics.action("printer", {"capture"}, guidance))
        self.assertIsNone(topics.action("weather", {"rain"}, guidance))
        self.assertIsNone(topics.focus({"safe", "teleport"}, guidance))
        tip = topics.action("printer", {"photo"}, guidance)
        self.assertEqual(tip.hint(guidance)["calls"], ["g.printer.image(file)"])

    def test_single_requests_keep_alternatives_and_compound_requests_keep_both_topics(self):
        query = "select a costume for my NPC"
        first = self.call("search", query=query)
        self.assertEqual(list(first["matches"]), ["actors"])
        self.assertEqual(first["next"], 1)
        rest = self.call("search", query=query, offset=first["next"])
        names = self.call("search", query=query, namesOnly=True)["names"]
        self.assertEqual(list(rest["matches"]), names[1:4])
        both = self.call("search", query="pinned actor and branching dialogue")
        self.assertTrue({"actors", "interface"} <= set(both["matches"]), both)

    def test_no_help_for_an_unavailable_keyword_or_excluded_action(self):
        index = self.one / "src/baked/index.json"
        index.parent.mkdir(parents=True, exist_ok=True)
        manual = dict(actors=dict(calls=["g.actor(name,**options)"]))
        for options in (None, ["room"], "pinned", {"pinned": True}):
            data = dict(version=3, manual=manual, callOptions={"g.actor": options})
            index.write_text(json.dumps(data))
            found = self.call("search", query="a pinned badge")
            self.assertNotIn("use", found)
            self.assertNotIn("inspect", found)
        self.assertNotIn("use", self.call("search", chat="two", query="no pinned icon"))
        query = "without pinned icons, compare screens"
        self.assertEqual(self.call("search", chat="two", query=query)["inspect"], ["api:scenario.same_as"])
