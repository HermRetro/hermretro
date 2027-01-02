import json
import os
import unittest
from unittest.mock import patch

from backend.game import shelf_reads
from backend.library import access, bindings, games
from tests.support import isolated_home, make_c_game


class BindingReads(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.registry = games.Registry(self.home.base / "lib")
        self.root = make_c_game(self.home.base, "Test")
        self.game = self.registry.upsert(str(self.root), engine="hermretro_engine")["id"]
        self.registry.bind(self.game, "stored", "studio")

    def test_only_the_last_profile_and_id_set_reuse_the_scan_across_readers(self):
        other = games.Registry(self.registry.directory)
        clone = shelf_reads.clone_json

        def copy_record(value):
            if isinstance(value, dict):
                self.assertNotIn("games", value)
            return clone(value)

        with (
            patch.object(shelf_reads, "clone_json", copy_record),
            patch.object(bindings, "_binding_in", wraps=bindings._binding_in) as scan,
        ):
            answer = self.registry.binding_for("studio", ["stored", "alias"])
            answer[1]["session"]["storedId"] = "changed"
            self.assertEqual(
                other.binding_for("studio", ["alias", "stored", "alias", None, ""])[1]["session"]["storedId"], "stored"
            )
            self.assertEqual(scan.call_count, 1)
            self.assertEqual(other.binding_for("other", ["alias", "stored"]), (None, None))
            self.assertEqual(other.binding_for("other", ["alias", "stored"]), (None, None))
            self.assertEqual(scan.call_count, 2)
            self.assertEqual(other.binding_for("studio", ["alias", "stored"])[0], "game")
            self.assertEqual(other.binding_for("studio", ["alias"]), (None, None))
            self.assertEqual(scan.call_count, 4)

    def test_ordered_game_and_pending_matches_agree_with_an_explicit_snapshot(self):
        first, second = "f" * 12, "a" * 12
        session = {"profile": "studio", "storedId": "first", "aliases": [None, "shared"]}
        data = {
            "games": {
                "invalid": {"session": session},
                "0" * 12: {"session": {"storedId": [], "aliases": ["shared"]}},
                first: {"id": second, "session": session},
                second: {"session": {"storedId": "shared"}},
            },
            "pending": {"bad": None, "shared": {"storedId": "shared", "aliases": ["new"]}},
        }
        self.registry.path.write_text(json.dumps(data))
        snapshot = self.registry.load()
        for profile in (None, "studio", "other"):
            for ids in (["shared"], ["new", "first"], ["new"], ["missing"]):
                expected = self.registry.binding_for(profile, ids, snapshot=snapshot)
                with patch.object(self.registry, "load", side_effect=AssertionError("copied the registry")):
                    for _ in range(2):
                        result = self.registry.binding_for(profile, ids)
                        self.assertEqual(result, expected)
                        if result[0] == "pending":
                            result[1]["aliases"].clear()
        self.assertEqual(self.registry.binding_for("studio", ["shared"])[1]["id"], first)
        del snapshot["games"][first]
        self.assertEqual(self.registry.binding_for("studio", ["shared"], snapshot=snapshot)[1]["id"], second)
        self.assertEqual(self.registry.binding_for("studio", ["shared"])[1]["id"], first)

    def test_recheck_a_warm_binding_after_replacement_deletion_and_read_errors(self):
        path = self.registry.path
        with patch.object(bindings, "_binding_in", wraps=bindings._binding_in) as scan:
            for _ in range(2):
                self.assertEqual(self.registry.binding_for(None, ["stored"])[0], "game")
            self.assertEqual(scan.call_count, 1)
        info = path.stat()
        replacement = path.with_suffix(".tmp")
        replacement.write_bytes(path.read_bytes().replace(b'"stored"', b'"second"'))
        os.utime(replacement, ns=(info.st_atime_ns, info.st_mtime_ns))
        replacement.replace(path)
        self.assertEqual(self.registry.binding_for(None, ["stored"]), (None, None))
        self.assertEqual(self.registry.binding_for(None, ["second"])[0], "game")
        with patch.object(type(path), "lstat", side_effect=PermissionError("unavailable")):
            with self.assertRaisesRegex(games.RegistryError, "unavailable"):
                self.registry.binding_for(None, ["second"])
        path.write_text("{")
        with self.assertRaises(games.RegistryError):
            self.registry.binding_for(None, ["second"])
        self.assertEqual(self.registry.binding_for(None, [None, ""]), (None, None))
        path.unlink()
        self.assertEqual(self.registry.binding_for(None, ["second"]), (None, None))
        path.symlink_to(path.with_suffix(".missing"))
        with self.assertRaises(games.RegistryError):
            self.registry.binding_for(None, ["second"])

    def test_access_checks_the_live_project_even_when_the_binding_is_reused(self):
        with patch.object(bindings, "_binding_in", wraps=bindings._binding_in) as scan:
            self.assertEqual(access.resolve(self.registry, "studio", ["stored"]).root, self.root)
            (self.root / "gbdk.json").rename(self.root / "moved")
            self.assertIsNone(access.resolve(self.registry, "studio", ["stored"]).root)
            self.assertEqual(scan.call_count, 1)

    def test_access_reads_the_kept_kind_from_the_same_snapshot_as_the_miss(self):
        data = self.registry.load()
        record = {"storedId": "new", "kind": "gbdk", "engine": "hermretro_engine"}
        data["chatKinds"] = {"new": record}
        self.registry.save(data)
        match = bindings._binding_in

        def replace_after_match(*args):
            result = match(*args)
            self.registry.save({"games": {}})
            return result

        with (
            patch.object(bindings, "_binding_in", replace_after_match),
            patch.object(self.registry, "load", side_effect=AssertionError("copied the registry")),
        ):
            self.assertEqual(access.resolve(self.registry, "studio", ["new"]).engine, "hermretro_engine")
        self.assertIsNone(access.resolve(self.registry, "studio", ["new"]).engine)
