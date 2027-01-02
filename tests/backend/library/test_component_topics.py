"""Check short natural-language lookups through the V3 project selected by Hermes."""

import json

from backend.library.components import discovery, topics
from backend.library.components.packages import Packages
from backend.system import paths

from .plugin_fixture import ComponentCase


class ComponentTopics(ComponentCase):
    def test_small_pages_preserve_rank_and_never_repeat_or_drop_a_match(self):
        options = {"query": "pinned actor and branching dialogue"}
        ranked = self.call("search", **options, namesOnly=True)["names"]
        self.assertGreater(len(ranked), 1)
        for names_only in (False, True):
            found = []
            for offset in range(0, len(ranked), 2):
                page = self.call("search", **options, offset=offset, namesOnly=names_only, limit=2)
                found.extend(page["names" if names_only else "matches"])
                if len(found) < len(ranked):
                    self.assertEqual(page["next"], offset + 2)
                else:
                    self.assertNotIn("next", page)
            self.assertEqual(found, ranked)
        top = self.call("search", **options, limit=1)
        self.assertEqual(list(top["matches"]), ranked[:1])
        self.assertEqual(top["next"], 1)
        for limit in (0, 65, -1, True, None, "2", 1.5):
            self.call("search", query="g.player", limit=limit, ok=False)

    def test_specific_custom_mechanic_remains_visible_alongside_a_stock_shortcut(self):
        self.call("add", names=["new:meter:local.fuel"])
        results = self.call("search", query="capped fuel resource meter")
        self.assertEqual(next(iter(results["matches"])), "local.fuel")
        self.assertIn("interface", results["matches"])
        self.assertNotIn("calls", results)
        self.assertEqual(self.call("search", query="a HUD meter")["inspect"], ["api:g.ui.meter"])

    def test_lookup_cues_use_tokens_reachable_by_their_own_query(self):
        for item in (*topics.FOCUS, *topics.ACTIONS):
            for cue in item.cues:
                with self.subTest(cue=cue):
                    self.assertEqual(set(cue.split()), discovery.terms(cue))

    def test_singular_terms_keep_sibilants_and_sprite_atlases_searchable(self):
        for plural, single in (
            ("bosses", "boss"),
            ("presses", "press"),
            ("passes", "pass"),
            ("buzzes", "buzz"),
            ("atlases", "atlas"),
        ):
            self.assertEqual(discovery.terms(f"{plural} {single}"), {single})

    def test_packed_movement_defaults_round_trip_without_changing_older_games(self):
        guidance = Packages(self.one, None).guidance
        options = {"directions": 8}
        bounds = {"gravity": [0, 64, 0], "grid": [1, 32, 8]}
        info = {"calls": ["g.player(**values)"], "ranges": bounds, "defaults": options}
        guidance.manual = {"motion": info}
        packed = guidance.topic("motion")
        self.assertEqual(packed["defaults"], {"directions": 8, "gravity": 0, "grid": 8})
        self.assertEqual(packed["ranges"], {"gravity": [0, 64], "grid": [1, 32]})
        self.assertEqual(bounds["grid"], [1, 32, 8])
        self.assertEqual(options, {"directions": 8})
        guidance.manual = {"motion": packed}
        self.assertEqual(guidance.topic("motion"), packed)
        for invalid in ({"gravity": [0]}, {"gravity": [0, 64, True]}, {"directions": [4, 8, 4]}):
            guidance.manual = {"motion": {**info, "ranges": invalid}}
            self.assertEqual(guidance.topic("motion"), {})

    def test_index_expands_only_real_forwarded_choices(self):
        guidance = Packages(self.one, None).guidance
        for topic, key, method in (("actors", "options", "g.actor"), ("api:controller", "tuning", "g.motion.tune")):
            self.assertEqual(guidance.topic(topic)[key], guidance.call_options[method])
        guidance.manual = {"one": {"calls": ["g.one()"], "shared": {"options": "call:g.one"}}}
        self.assertEqual(guidance.topic("one"), {})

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
                    path = paths.PLUGIN_ROOT / "skills/engine-authoring/references" / (tip.page + ".md")
                    self.assertTrue(path.is_file(), path)
                for cue in tip.cues:
                    local = tip.topic if tip in topics.ACTIONS else None
                    key = (local, frozenset(cue.split()))
                    self.assertNotIn(key, cues)
                    cues.add(key)

    def test_first_page_supplies_an_action_and_only_short_signatures(self):
        for query, first, call in [
            ("pin the score bug to the screen", "actors", "g.actor"),
            ("keep an icon fixed to the camera", "actors", "g.actor"),
            ("a new walk cycle", "actors", "actor.animation"),
            ("I want a fuel gauge at the top of the screen", "interface", "g.ui.meter"),
            ("block a hit with a precise parry", "combat", "g.combat.block"),
            ("cycle the waterfall tiles", "animation", "g.animated_tile"),
            ("wind the game backward in time", "rewind", "g.rewind"),
            ("daylight tint over the map", "lighting", "g.lighting.tint"),
            ("two layers scroll at different speeds", "raster", "g.band"),
            ("display the movement costs", "tactics", "g.tactics.reach"),
            ("shoot through several enemies", "projectiles", "g.shots.define"),
            ("test until the right door opens", "api:checks", "scenario.until"),
            ("route waits for the next page", "api:checks", "scenario.until"),
            ("show the health hearts", "interface", "g.ui.hearts"),
            ("take time backwards in gameplay", "rewind", "g.rewind"),
            ("upgrade an older save", "save", "g.save.migrate"),
            ("test the order of pulses", "api:checks", "g.milestones"),
            ("a packed atlas from Aseprite", "api:art", "g.art.aseprite"),
            ("seeded maze", "api:maps", "g.world.maze"),
            ("which sound was cut", "audio", "g.audio.diagnostics"),
            ("add a guard alarm", "encounters", "actor.react"),
            ("give a sound variant another pitch", "audio", "g.audio.vary"),
            ("send one byte over a cable", "cable", "g.link.transfer"),
            ("show Super Game Boy colours", "api:device", "g.sgb.style"),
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

    def test_boolean_hints_follow_current_signatures_and_never_a_negated_option(self):
        for query, key in (("piercing bullets", "pierce"), ("verify the sound", "audio")):
            self.assertEqual(self.call("search", query=query)["use"], key + "=True")
        for query in (
            "a fixed camera in a puzzle",
            "a spear that pierces an enemy",
            "fire arrows without piercing shots",
            "do not verify the sound",
        ):
            self.assertNotIn("use", self.call("search", query=query))
        index = self.one / "src/baked/index.json"
        index.parent.mkdir(parents=True, exist_ok=True)
        for signature in ("g.shots.define(name)", "g.shots.define(name,old_pierce=False)"):
            content = {"version": 3, "manual": {"projectiles": {"calls": [signature]}}}
            index.write_text(json.dumps(content))
            self.assertNotIn("use", self.call("search", query="piercing arrows"))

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
