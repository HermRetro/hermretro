"""API v1 registration, immutable release pins and build artifacts."""

from dataclasses import replace
import unittest

from backend.system import engine_api as api
from backend.system import engines, modretro


class Releases(unittest.TestCase):
    def test_multiple_releases_are_distinct_and_no_version_is_implicit(self):
        newer = replace(api.ORIGINAL, version="1.0.36", sha256="2" * 64)
        registry = api.Registry(api.ORIGINAL, api.V3, newer)
        for release in (api.ORIGINAL, newer, api.V3):
            self.assertIs(registry.resolve(release.pin()), release)
            for key in release.pin():
                pin = release.pin()
                pin.pop(key)
                self.assertIsNone(registry.resolve(pin))
        with self.assertRaises(ValueError):
            api.Registry(newer, replace(newer, sha256="3" * 64))
        self.assertEqual(api.contract_digest(modretro.published()), api.ORIGINAL.contract)

    def test_invalid_manifest_and_untrusted_resolution(self):
        for changes in (
            {"id": "../engine"},
            {"api": 2},
            {"version": "latest"},
            {"sha256": "bad"},
            {"contract": ""},
            {"adapter": "sh"},
            {"project": ""},
            {"targets": ()},
            {"targets": api.GAME_BOY * 2},
        ):
            with self.subTest(changes=changes), self.assertRaises(ValueError):
                replace(api.ORIGINAL, **changes)
        for change in ({"api": True}, {"version": []}, {"id": {}}, {"launcher": "/tmp"}, {"sha256": "0" * 64}):
            self.assertIsNone(api.CATALOG.resolve({**api.ORIGINAL.pin(), **change}))

    def test_profile_format_and_release_must_all_match(self):
        for key, release, other in (
            (engines.HERMRETRO_V3, api.V3, api.ORIGINAL),
            (engines.ORIGINAL, api.ORIGINAL, api.V3),
        ):
            record = engines.snapshot(key)
            self.assertEqual(record["engineRelease"], release.pin())
            self.assertEqual(engines.recorded(record), key)
            for changed in (
                {"kind": other.project},
                {"engineRelease": other.pin()},
                {"engineRelease": None},
                {"engine": release.project},
            ):
                self.assertIsNone(engines.recorded({**record, **changed}))
        self.assertEqual(engines.recorded({"kind": "gbstudio"}), engines.MODRETRO)
        self.assertEqual(engines.recorded({"kind": "gbdk"}), engines.SCRATCH)

    def test_artifacts_are_relative_and_declared_by_the_release(self):
        digest = "f" * 64
        result = api.V3.artifact("build/game.pocket", digest, 32768)
        self.assertEqual(result["platform"], "analogue-pocket")
        for path in ("../game.gb", "/tmp/game.gb", "build//game.gb", "build/game.pocket", "game.exe", "C:\\game.gb"):
            with self.subTest(path=path), self.assertRaises(ValueError):
                api.ORIGINAL.artifact(path, digest, 32768)
        with self.assertRaises(ValueError):
            api.ORIGINAL.artifact("build/game.gb", "not-a-digest", 1)
