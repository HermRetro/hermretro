"""chromatic_game_publish check result shape and refusal codes stay well-formed."""

import json
import re
from unittest import mock

from backend.game import release
from backend.publish import publish_github
from backend.publish.gateway import publish_game, publish_tools
from tests.backend.publish.publish_fakes import REPO, PublishBase, listed

CODE_RE = re.compile(r"^[A-Z][A-Z0-9_]+$")
EXPECTED_CODES = {
    "ATOMIC_UNSUPPORTED",
    "BRANCH_CHANGED",
    "GAME_BUSY",
    "REVIEW_CHANGED",
    "REVIEW_REQUIRED",
    "BAD_RECORD",
    "GAME_CHAT_ONLY",
    "GH_INACTIVE",
    "GH_MISSING",
    "GH_SIGNED_OUT",
    "GIT",
    "GITHUB_UNAVAILABLE",
    "INVALID_ARGUMENTS",
    "LICENSE_CONFLICT",
    "NOT_PARENT",
    "NOT_YOURS",
    "NO_ACCESS",
    "NO_CHANGES",
    "NO_GIT",
    "OTHER_ACCOUNT",
    "OTHER_REPO",
    "PUBLISHED_MEANWHILE",
    "PUBLISH_UNCONFIRMED",
    "PUSH_FAILED",
    "REMOTE_MOVED",
    "REPO_GONE",
    "CREATE_UNKNOWN",
    "REPO_NOT_EMPTY",
    "REPO_PRIVATE",
    "REPO_RENAMED",
    "REPO_UNKNOWN",
    "TAG_EXISTS",
    "TIMEOUT",
    "TREE",
}
FIRST_CHECK_KEYS = {
    "ok",
    "github",
    "files",
    "fileCount",
    "card",
    "version",
    "repo",
    "licence",
    "copyright",
    "licenceKept",
    "nextStep",
    "mode",
    "rom",
    "changes",
    "review",
}


def empties(value) -> bool:
    if isinstance(value, dict | list):
        return not value or any(map(empties, value.values() if isinstance(value, dict) else value))
    return value is None or value == ""


class Contract(PublishBase):
    def test_a_first_check_states_what_the_user_is_shown_and_nothing_twice(self):
        self.github_repo()
        whole = {}
        real = publish_game.check

        def check(*args, **options):
            whole.update(real(*args, **options))
            return whole

        with mock.patch.object(publish_game, "check", check):
            result = self.call(action="check", changes="Meteors that split.")
        self.assertEqual(set(result), FIRST_CHECK_KEYS)
        self.assertFalse(empties(result), result)
        self.assertEqual(listed(result["files"]), sorted(whole["files"]), "the exact files")
        self.assertEqual(result["fileCount"], len(whole["files"]))
        self.assertEqual(result["github"], {"installed": True, "signedIn": True, "login": "pixel-maker"})
        self.assertEqual(result["repo"]["visibility"], "public")
        self.assertEqual(result["card"]["coverPath"], str(self.root / "cover.png"))
        self.assertEqual((result["rom"], result["changes"]), ("build/game.gbc", "Meteors that split."))
        self.assertEqual({"path", "size", "sha256"}, set(whole["manifest"][0]), "the page keeps its manifest")
        for item in whole["manifest"]:
            self.assertNotIn(item["sha256"], json.dumps(result))

    def test_an_update_lists_what_changed_and_what_goes(self):
        self.github_repo()
        (self.root / "assets" / "sprites").mkdir(parents=True)
        (self.root / "assets" / "sprites" / "ship.png").write_bytes(b"ship")
        self.rebuild()
        self.publish()
        (self.root / "assets" / "sprites" / "ship.png").unlink()
        (self.root / "README.md").write_text("# Space Game\n\nNow with comets.\n")
        self.rebuild()
        result = self.call(action="check", changes="Comets.")
        self.assertIn("review", result, result)
        self.assertEqual(result["published"], {"repo": REPO, "version": "0.0.1", "source": True})
        self.assertIn("README.md", result["changed"]["."])
        self.assertEqual(result["removed"], {"assets/sprites": ["ship.png"]})
        self.assertFalse(empties(result), result)

    def test_an_update_of_a_game_only_release_keeps_the_project_private_unless_asked(self):
        self.github_repo()
        self.publish(mode="game")
        (self.root / "README.md").write_text("# Space Game\n\nNow with comets.\n")
        kept = self.call(action="check", changes="Comets.")
        self.assertIn("review", kept, kept)
        self.assertEqual((kept["mode"], kept["published"]["source"]), ("game", False))
        self.assertNotIn("project", kept["files"])
        asked = self.call(action="check", changes="Comets.", mode="source")
        self.assertEqual((asked["mode"], asked["published"]["source"]), ("source", False))
        self.assertIn("project", asked["files"])
        release.forget_publish(self.root)
        self.assertEqual(self.call(action="check", changes="Comets.")["mode"], "game", "unlinked since")

    def test_a_game_only_release_made_while_a_check_starts_keeps_the_project_private(self):
        self.github_repo()
        identity = publish_github.identity

        def released_meanwhile(*args):
            with mock.patch.object(publish_github, "identity", identity):
                self.publish(mode="game")
            (self.root / "README.md").write_text("# Space Game\n\nNow with comets.\n")
            return identity(*args)

        with mock.patch.object(publish_github, "identity", released_meanwhile):
            checked = self.call(action="check", changes="Comets.")
        self.assertEqual((checked["mode"], checked["published"]["source"]), ("game", False))
        self.assertNotIn("project", checked["files"])
        self.assertEqual(self.call(action="push", review=checked["review"])["mode"], "game")

    def test_a_push_that_settles_an_earlier_one_answers_as_a_check_does(self):
        self.github_repo()
        self.publish()
        (self.root / "README.md").write_text("# Space Game\n\nNow with comets.\n")
        checked = self.call(action="check", changes="Comets.")
        record = release.published(self.root)
        pending = {**record, "old": record["commit"], "commit": "c" * 40, "version": "0.0.2", "tag": "v0.0.2"}
        release.record_pending(self.root, pending)
        pushed = self.call(action="push", review=checked["review"])
        self.assertEqual(pushed["settled"]["result"], "dropped")
        self.assertEqual(pushed["published"], {"repo": REPO, "version": "0.0.1", "source": True})
        release.record_pending(self.root, pending)
        self.assertEqual(self.call(action="check", changes="Comets."), pushed)

    def test_an_update_names_the_files_it_replaces_on_github(self):
        self.github_repo()
        self.publish()
        self.edit_on_github({"README.md": "# Edited on GitHub\n"})
        (self.root / "README.md").write_text("# Space Game\n\nNow with comets.\n")
        result = self.call(action="check", changes="Comets.")
        self.assertIn("review", result, result)
        self.assertEqual(result["repo"]["replaced"], ["README.md"])

    def test_a_long_file_list_is_never_cut(self):
        self.github_repo()
        folder = self.root / "project" / "scenes"
        folder.mkdir(parents=True)
        for number in range(400):
            (folder / f"scene_{number}.gbsres").write_text("{}")
        self.rebuild()
        result = self.call(action="check", changes="Four hundred rooms.")
        self.assertEqual(listed(result["files"]), release.files(self.root, source=True))
        self.assertEqual(len(result["files"]["project/scenes"]), 400)

    def test_every_refusal_code_is_upper_snake_with_guidance(self):
        codes = set(publish_tools.NEXT_STEPS) | publish_tools._PUSH_CODES
        self.assertEqual(codes, EXPECTED_CODES)
        for code in sorted(codes):
            self.assertRegex(code, CODE_RE)
        for code, step in publish_tools.NEXT_STEPS.items():
            self.assertIsInstance(step, str, code)
            self.assertTrue(step.strip(), code)

    def test_review_refusals_guide_the_user_to_a_fresh_confirmation(self):
        preview = self.call(action="preview", destination=str(self.home.base))
        (self.root / "README.md").write_text("# Edited since preview")
        for code in ("REVIEW_CHANGED", "REVIEW_REQUIRED"):
            answer = self.call(action="export", review=preview["review"])
            self.assertEqual(answer["code"], code)
            self.assertIn("fresh confirmation", answer["nextStep"])
