"""Multiple releases coexist across cleanups. Games can request only a host-verified release."""

from dataclasses import replace
import hashlib
import os
import unittest
from unittest.mock import patch

from backend.game import game_card
from backend.hermes import host
from backend.system import engine_api as api, engine_check, engine_tree, engines, paths
from backend.toolchain import copy_lease, prepared_copies, provision
from tests.support import isolated_home, make_c_game


class Retention(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)

    def older(self, payload):
        entries = [{"path": "dist/server.js", "sha256": hashlib.sha256(payload).hexdigest()}]
        digest = engine_tree.manifest_digest(entries)
        release = replace(api.HERMRETRO, sha256=digest, version=f"0.0.{int(digest[:5], 16) + 2}")
        root = api.runtime(release)
        (root / "dist").mkdir(parents=True)
        (root / "dist/server.js").write_bytes(payload)
        with (
            patch.object(api, "HERMRETRO", release),
            patch.object(engine_check, "loaded_entries", return_value=entries),
        ):
            api.retain(root)
        return release

    def test_both_old_versions_survive_pruning_and_reopen(self):
        a, b = self.older(b"one"), self.older(b"two")
        paths.PREPARED_ENGINE.mkdir(parents=True)
        disposable = paths.deps_root() / "engine-runtime-000000000000"
        disposable.mkdir()
        for root in (disposable, api.runtime(a), api.runtime(b)):
            copy_lease.create(root)
        with (
            patch.object(provision, "require_loaded_engine"),
            patch.object(engine_check, "verify_prepared_engine", return_value={"verified": True}),
        ):
            self.assertEqual(prepared_copies.prune_prepared_copies(), 1)
        self.assertFalse(disposable.exists())
        for release in (a, b):
            selection, leases = prepared_copies.retained_engine(release)
            self.addCleanup(os.close, leases[0])
            self.assertEqual(selection["root"], api.runtime(release))
            record = {**engines.snapshot(engines.HERMRETRO), "engineRelease": release.pin()}
            self.assertEqual(engines.recorded(record), engines.HERMRETRO)
            self.assertEqual(engines.release_for(record), release)
            self.assertEqual(engines.snapshot(engines.HERMRETRO, record), record)
        self.assertEqual(engines.snapshot(engines.HERMRETRO)["engineRelease"], api.HERMRETRO.pin())

    def test_changed_pin_inventory_or_worker_fail_closed(self):
        release = self.older(b"game")
        root = api.runtime(release)
        for changes in ({"contract": "0" * 64}, {"version": "3+other"}, {"api": True}, {"path": "/tmp"}):
            self.assertIsNone(api.resolve({**release.pin(), **changes}))
        (root / "dist/server.js").write_text("changed")
        with self.assertRaises(ValueError):
            prepared_copies.retained_engine(release)
        api.receipt(root).write_text("{}")
        self.assertIsNone(api.resolve(release.pin()))

    def test_source_card_requests_release_and_never_overrides_existing_binding(self):
        release = self.older(b"shared")
        root = make_c_game(self.home.base)
        game_card.set_fields(root, {"engineRelease": release.pin()})
        registry = host.registry()
        entry = registry.upsert(str(root))
        self.assertEqual(engines.recorded(entry), engines.HERMRETRO)
        self.assertEqual(engines.release_for(entry), release)
        bound = registry.bind(entry["id"], "reopen", host.profile_identity())
        self.assertEqual(bound["engineRelease"], release.pin())
        game_card.set_fields(root, {"engineRelease": api.HERMRETRO.pin()})
        self.assertEqual(registry.upsert(str(root))["engineRelease"], release.pin())
        other = make_c_game(self.home.base, "Untrusted")
        game_card.set_fields(other, {"engineRelease": {**release.pin(), "launcher": "file"}})
        blocked = registry.upsert(str(other))
        self.assertIsNone(engines.recorded(blocked))
        self.assertIsNone(engines.release_for(blocked))
