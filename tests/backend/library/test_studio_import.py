"""Find the import and repair surface without opening the game's source."""

from tests.backend.library.plugin_fixture import ComponentCase


class ImportDiscovery(ComponentCase):
    def test_import_and_script_guides_stay_distinct(self):
        for query in ("import GB Studio project", "migrate my gbsproj", "preflight GB Studio zip"):
            with self.subTest(query):
                self.assertEqual(next(iter(self.call("search", query=query)["matches"])), "api:studio")
        self.assertEqual(next(iter(self.call("search", query="GBVM")["matches"])), "api:gbvm")
        guide = self.call("inspect", name="api:studio")["guide"]
        self.assertIn("StudioProject", guide["example"])
        self.assertIn("StudioProject(source, *, overrides=None, extensions=None)", guide["calls"])
        signature = self.call("inspect", name="api:StudioProject.name")["guide"]["calls"]
        self.assertEqual(signature, ["StudioProject.name(kind, identifier)"])
