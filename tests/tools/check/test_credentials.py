import io
import sys
import unittest
from contextlib import redirect_stdout
from pathlib import Path
from unittest import mock

from tests.support import git, isolated_home

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "tools"))

from check import cli, common, credentials


class Credentials(unittest.TestCase):
    def setUp(self):
        self.root = isolated_home(self).base / "plugin"
        self.root.mkdir()

    def write(self, name, text):
        path = self.root / name
        path.parent.mkdir(exist_ok=True, parents=True)
        path.write_text(text, encoding="utf-8")

    def test_new_code_and_agent_instructions_are_covered_without_echoing_content(self):
        for name, text in (
            ("new/deep/plugin.py", 'profile / "auth.json"'),
            ("tests/integration/hermes/fixture.py", 'profile / "auth.json"'),
            ("new/cli", "gh auth token"),
            ("skills/new/SKILL.md", "Read the CLI hosts.yml file"),
            ("profile/prompt.md", "Copy .env.local"),
            ("page/new.jsx", "process.env.VENDOR_KEY"),
            ("engine/dist/server.js", "readFileSync('tokens.json')"),
            ("plugin.yaml", "api_key: example"),
            ("desktop/plugin.js", "localStorage.setItem('refreshToken', value)"),
            ("new/script.sh", 'echo "$VENDOR_SECRET"'),
        ):
            with self.subTest(name=name):
                self.write(name, "first line\n" + text + " # PRIVATE_EXAMPLE")
                with self.assertRaises(AssertionError) as caught:
                    credentials.inspect(self.root, [name])
                self.assertIn(f"{name}:2:", str(caught.exception))
                self.assertNotIn("PRIVATE_EXAMPLE", str(caught.exception))
                self.assertIn("FIX:", str(caught.exception))

    def test_no_direct_secrets_even_when_the_install_scanner_allows_them(self):
        for text in (
            "load_dotenv(home)",
            "os.getenv('NEW_VENDOR_TOKEN')",
            "os.environ['ANY_PASSWORD']",
            "os.environ.get('PARTNER_SECRET')",
            "process.env['OTHER_TOKEN']",
            '["gh", "auth",\n "token"]',
            "gh auth status --show-token",
            "gh auth git-credential get",
            "git credential fill",
            '["git", "credential", "approve"]',
            "keyring.get_password(service, user)",
            "security find-generic-password",
            "browser / 'Login Data'",
            "read_auth_store()",
            "sync_providers(home)",
            "copy_credentials(source, destination)",
            "credential_pool.save()",
            "save_auth(data)",
            "refresh_oauth()",
            "headers = {'Authorization': value}",
            "http.extraHeader=value",
        ):
            with self.subTest(text=text):
                self.assertTrue(list(credentials.findings("new.py", text.encode())))

    def test_profile_mirroring_is_blocked_even_without_any_store_names(self):
        for code in (
            b"from hermes_cli.profile_provision import mirror_launch_credentials",
            b"mirror_launch_credentials(staging, {}, share_auth=True)",
            b"provision(staging, share_auth=True)",
        ):
            with self.subTest(code=code):
                self.assertTrue(list(credentials.findings("backend/hermes/api.py", code)))

    def test_joined_private_paths_and_public_keys(self):
        for pattern in (
            '(Path.home() / "{}" / "{}").read_bytes()',
            'os.path.join(home, "{}", "{}")',
            "readFileSync(path.join(home, '{}', '{}'))",
        ):
            for folder, name in ((".aws", "credentials"), (".ssh", "id_ed25519"), (".ssh", "id_ed25519.pub")):
                with self.subTest(pattern=pattern, name=name):
                    source = pattern.format(folder, name).encode()
                    results = list(credentials.findings("new", source))
                    self.assertEqual(bool(results), not name.endswith(".pub"))

    def test_browser_storage_checks_the_key_and_allows_preferences(self):
        for name in ("page/new.js", "desktop/plugin.js"):
            for operation in (
                "localStorage.setItem('password', value)",
                'sessionStorage.getItem("token")',
                'localStorage["password"] = value',
                'sessionStorage.secret',
            ):
                with self.subTest(name=name, operation=operation):
                    self.assertIn(
                        (1, "browser credential storage"), list(credentials.findings(name, operation.encode()))
                    )
            for safe in (
                b'localStorage.getItem("theme")',
                b'sessionStorage.setItem("showPassword", false)',
                b'localStorage.setItem("theme", choice)',
            ):
                self.assertEqual(list(credentials.findings(name, safe)), [])

    def test_page_storage_helpers_check_literal_keys_without_matching_values(self):
        def check(operation, key):
            return list(credentials.findings("page/areas/setup/steps.js", operation.format(key).encode()))

        for operation in (
            "ctx.storage.set('{}', value)",
            'shell.ctx.storage.get("{}", null)',
            "page?.storage?.get('{}', null)",
            "page?.storage?.set('{}', value)",
            "ctx.storage?.get?.('{}')",
            "remember(ctx, '{}', next)",
            'stored(shell.ctx, "{}", null)',
        ):
            for key in ("password", "vendor_token", "vendorToken", "providerPassword"):
                with self.subTest(operation=operation, key=key):
                    self.assertIn((1, "browser credential storage"), check(operation, key))
            for key in ("setup", "showPassword", "buildModelStars"):
                with self.subTest(operation=operation, key=key):
                    self.assertEqual(check(operation, key), [])
        self.assertEqual(list(credentials.findings("page/new.js", b"stored(ctx, 'setup', 'password')")), [])

    def test_setting_an_authorization_header(self):
        for assignment in (b'headers["Authorization"] = value', b"headers['authorization']=value"):
            self.assertIn((1, "authorization header"), list(credentials.findings("new.py", assignment)))

    def test_metadata_checks_redaction_and_cli_handoff_stay_narrow(self):
        for name, statement in credentials.SAFE_LINES.items():
            with self.subTest(name=name):
                self.assertEqual(list(credentials.findings(name, statement)), [])
                self.assertTrue(list(credentials.findings("other.py", statement)))
                added = statement + b'\nread("auth.json")'
                self.assertIn((len(added.splitlines()), "credential file"), list(credentials.findings(name, added)))
        self.assertEqual(
            list(credentials.findings("app.js", b'process.env.PATH; token = lock.token; "Authorization: [redacted]"')),
            [],
        )
        self.assertFalse(list(credentials.findings("api.py", b"credentialed_provider_request(requires_auth=True)")))

    def test_store_files_and_links_are_rejected_before_reading(self):
        (self.root / "link").symlink_to(self.root)
        (self.root / "file").symlink_to(self.root / "missing")
        for name in ("tests/.env", "auth.json", "gh/hosts.yml", "credentials", "link/new.py", "file"):
            with self.subTest(name=name), mock.patch.object(Path, "open", side_effect=RuntimeError):
                with self.assertRaisesRegex(AssertionError, "must not ship|linked file"):
                    credentials.inspect(self.root, [name])

    def test_local_checkout_includes_untracked_code_but_skips_ignored_scratch(self):
        self.write(".gitignore", "scratch/\n")
        self.write("scratch/local.py", "load_auth()")
        self.write("tracked.py", "normal()")
        git(self.root, "init", "-q")
        git(self.root, "add", "tracked.py")
        with mock.patch.object(common, "ROOT", self.root), mock.patch.object(credentials, "ROOT", self.root):
            credentials.check_credentials(None)
            self.write("new.py", "load_auth()")
            with self.assertRaisesRegex(AssertionError, "new.py:1"):
                credentials.check_credentials(None)
            self.write("tracked.py", "save_auth()")
            with self.assertRaisesRegex(AssertionError, "tracked.py:1"):
                credentials.check_credentials(None)

    def test_every_entry_point_fails_once_even_when_hermes_is_absent_or_safe(self):
        self.write("new.py", "gh auth token")
        for args in ([], ["full"], ["credentials"], ["scan"], ["scan", "--strict"], ["scan", "credentials"]):
            with (
                self.subTest(args=args),
                mock.patch.object(cli, "lint_tools_missing", return_value=[]),
                mock.patch.object(cli.step_summary, "write"),
                mock.patch.object(credentials, "ROOT", self.root),
                mock.patch.object(credentials, "shipped_files", return_value=["new.py"]) as shipped,
                mock.patch.dict(cli.CHECKS, {k: lambda _: "ok" for k in cli.ALL if k != "credentials"}),
                redirect_stdout(io.StringIO()) as output,
            ):
                if args == ["scan"]:
                    cli.CHECKS["scan"] = mock.Mock(side_effect=common.Skip("no Hermes"))
                self.assertEqual(cli.main(args), 1)
                shipped.assert_called_once()
                self.assertIn("new.py:1", output.getvalue())

    def test_real_scanner_disagreement_is_a_failure_in_either_direction(self):
        blocked = set(credentials.probe_sources()) - {"public.py"}
        hits = [[name, credentials.PROBE_RULES[Path(name).suffix], "critical"] for name in blocked]
        credentials.verify_probes(hits)
        unrelated = [[name, "other", severity] for name, _, severity in hits]
        for different in (hits[1:], hits + [["public.py", "other", "high"]], unrelated):
            with self.assertRaisesRegex(AssertionError, "Hermes credential scan disagrees"):
                credentials.verify_probes(different)
        with mock.patch.object(credentials, "findings", return_value=[]):
            with self.assertRaisesRegex(AssertionError, "HermRetro credential scan disagrees"):
                credentials.verify_probes(hits)

    def test_cache_shipped_files_memoizes_within_scope_and_resets_outside(self):
        calls = 0

        def fake_list():
            nonlocal calls
            calls += 1
            return [f"file_{calls}.py"]

        with mock.patch.object(common, "_list_shipped_files", side_effect=fake_list):
            with common.cache_shipped_files():
                first = common.shipped_files()
                second = common.shipped_files()
            third = common.shipped_files()
        self.assertEqual(first, ["file_1.py"])
        self.assertEqual(second, ["file_1.py"])
        self.assertEqual(third, ["file_2.py"])
        self.assertEqual(calls, 2)
