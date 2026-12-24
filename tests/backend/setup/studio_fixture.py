import json
import unittest
import unittest.mock

from backend.setup.profile import studio_profile as sp
from tests.support import fake_install, fake_profile_config, isolated_home


class StudioFixture(unittest.TestCase):
    """A profile the plugin was installed into, a studio profile to finish, and Hermes's commands played on it."""

    def setUp(self):
        root = self.base = isolated_home(self).base
        self.home = root / "profiles" / "work"  # where the user installed the plugin
        self.target = root / "profiles" / sp.STUDIO_PROFILE
        (self.home / "plugins" / "my-provider").mkdir(parents=True)
        (self.home / "plugins" / "my-provider" / "plugin.yaml").write_text("name: my-provider\nkind: model-provider\n")
        (self.home / "plugins" / "other").mkdir()
        (self.home / "plugins" / "other" / "plugin.yaml").write_text("name: other\nkind: tool\n")
        self.commands = []
        fake_install(self, root / "install")
        self.profile_command = self.enterContext(
            unittest.mock.patch.object(sp.hermes_api, "run_profile_command", wraps=sp.hermes_api.run_profile_command)
        )
        self.written = fake_profile_config(self, sp.hermes_api)
        self.enterContext(unittest.mock.patch.object(sp.hermes_api, "prepare_profile", self.prepare_profile))

    @staticmethod
    def prepare_profile(staging, *, description, soul):
        (staging / "skills").mkdir()
        (staging / ".no-bundled-skills").touch()
        (staging / "profile.yaml").write_text(f"description: '{description}'\n")
        (staging / "SOUL.md").write_text(soul)
        (staging / "config.yaml").write_text('{"model": {"provider": "example"}}')

    def created(self, description=sp.DESCRIPTION):
        """An existing profile created before setup staged its preferences."""
        self.target.mkdir(parents=True)
        (self.target / "profile.yaml").write_text(f"description: '{description}'\n")
        (self.target / "SOUL.md").write_text("default soul")
        (self.target / "config.yaml").write_text("{}")

    @staticmethod
    def read_config(target):
        return json.loads((target / "config.yaml").read_text())

    # The settings a repair decides from the profile's config: `config set` is played on the file for these.
    KEPT_SETTINGS = {
        "agent.max_turns": int,
        "compression.threshold_tokens": int,
        "agent.disabled_toolsets": str,  # Hermes keeps the JSON text it was given
        "terminal.cwd": str,
        "auxiliary.background_review.enabled": json.loads,
        "curator.enabled": json.loads,
        "memory.memory_enabled": json.loads,
        "memory.user_profile_enabled": json.loads,
    }

    def run_command(self, target, *args):
        self.commands.append((target, args))
        if args[:2] == ("config", "set") and args[2] in self.KEPT_SETTINGS:
            config = self.read_config(target)
            section = config
            *parts, key = args[2].split(".")
            for part in parts:
                section = section.setdefault(part, {})
            section[key] = self.KEPT_SETTINGS[args[2]](args[3])
            (target / "config.yaml").write_text(json.dumps(config))

    def finish(self, *, create=False, run=None):
        return sp.finish(
            self.home,
            target=self.target,
            run=run or self.run_command,
            create=create,
        )
