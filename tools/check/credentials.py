"""Catalog rule 11. Inspect shipped sources without importing them or printing matched text."""

from __future__ import annotations

import re
from functools import cache
from pathlib import Path

from check.common import ROOT, shipped_files

# New packages are checked by default. The development sandbox sets up its own scripted provider.
FIXTURES = {"tools/dev/studio/__init__.py", "tools/dev/studio/time_setup.mjs", "tools/check/credentials.py"}
# Exact statements, once each. Keep checking the rest of these files, including any new uses.
SAFE_LINES = {
    # Existence checks for older Hermes profiles, removal of inherited tokens and screening game exports.
    "backend/hermes/api.py": (
        b'markers = ("config.yaml", ".env", "SOUL.md", "profile.yaml", "auth.json", "state.db")\n'
        b'        return any((profile_home / name).is_file() or (profile_home / name).is_symlink() for name in markers)'
    ),
    "backend/publish/publish_github.py": b'TOKEN_VARIABLES = ("GH_TOKEN", "GITHUB_TOKEN", "GH_ENTERPRISE_TOKEN", "GITHUB_ENTERPRISE_TOKEN")',
    "backend/publish/gateway/publish_scan.py": b'SECRET_NAMES = ("apikey", "api_key", "api-key", "secret", "token", "credential", "private_key", "access_key")',
    # Git invokes its scoped helper. HermRetro never receives its output.
    "backend/publish/gateway/publish_git.py": b'f"credential.https://github.com.helper=!{shlex.quote(gh)} auth git-credential",',
    "tools/dev/studio/browser.mjs": b"const token = process.env.STUDIO_TOKEN",
}

# A literal path, a Path division, or adjacent arguments to a path join.
PATH_SEPARATOR = rb"""(?:[/\\]+|['"\x60]\s*[,/]\s*['"\x60])"""
STORE = re.compile(
    rb"\.(?:netrc|pgpass|git-credentials|npmrc|pypirc)|auth\.json|hosts\.ya?ml|"
    rb"\.aws" + PATH_SEPARATOR + rb"credentials|"
    rb"\.ssh" + PATH_SEPARATOR + rb"id_(?:rsa|ed25519|ecdsa|dsa)(?!\.pub)|"
    rb"credentials?\.(?:json|ya?ml)|tokens?\.(?:json|ya?ml)|login data\b|cookies\.sqlite|logins\.json|"
    rb"\.env(?!\w)(?<!\w\.env)"  # .env and .env.local, but not process.env
)
ENV_FILE = re.compile(rb"""(?:['"]|cat\s+)[\w./\\-]+\.env\b""")
CREDENTIAL_PATH = re.compile(rb"""(?:[/\\]|cat\s+|(?:open|path|readfile(?:sync)?)\s*\(\s*['"])credentials\b""")
# Fold snake_case, camelCase and kebab-case. Use fast literal searches even on minified JS.
# Each group has a common substring so most files skip the whole group.
MARKERS = {
    b"auth": b"loadauth saveauth readauth writeauth authstore refreshoauth rotateoauth shareauth",
    b"credential": (
        b"mirrorlaunchcredentials credentialpool credentialstore getcredential readcredential loadcredential copycredential "
        b"savecredential storecredential exportcredential importcredential synccredential writecredential"
    ),
    b"provider": b"importproviders syncproviders providersync copyproviders",
    b"key": b"apikey privatekey secretaccesskey keyring keychain",
    b"token": b"accesstoken refreshtoken oauthtoken authtoken ghtoken githubtoken showtoken withtoken printidentitytoken rotatetoken savetoken",
    b"secret": b"clientsecret getsecret( secrettool",
    b"password": b"findgenericpassword findinternetpassword",
}
RULES = [(needle, markers.split()) for needle, markers in MARKERS.items()]
DIRECT = (b"dotenv", b"setenvvalue", b"extraheader", b"bearer ")
AUTH_COMMAND = re.compile(rb"""auth[\s,'"\x60]+(?:token|git-credential|export)\b""")
GIT_COMMAND = re.compile(rb"""credential[\s,'"\x60]+(?:fill|approve|store)\b""")
HEADER = re.compile(rb"""(?:['"]authorization['"]\s*(?:[:,]|\]\s*=)|authorization\s*[:=])(?!\s*\[redacted\])""")
# The SDK takes the key first. HermRetro's remember/stored wrappers take the context first.
STORAGE_KEYS = (b"password", b"passwd", b"passphrase", b"secret", b"token", b"credential", b"credentials")
STORAGE = re.compile(
    rb"""\b(?:(?:local|session)storage\s*(?:\.\s*(?:get|set)item\s*\(\s*['"\x60]|\[\s*['"\x60]|\.\s*)"""
    rb"""|storage\s*\??\.\s*(?:get|set)\s*(?:\?\.\s*)?\(\s*['"\x60]"""
    rb"""|(?:remember|stored)\s*\(\s*[\w$.]+\s*,\s*['"\x60])"""
    rb"(?:[\w-]+[_-]|vendor|provider)?(?:" + b"|".join(STORAGE_KEYS) + rb")\b"
)
ENV = re.compile(
    rb"""env(?:iron)?(?:\.(?:get|pop|setdefault))?\s*[.\[(]\s*['"]?\w*(?:token|secret|password|passwd|_key)\b"""
)
SHELL = re.compile(rb"\$\{?[A-Z0-9_]*(?:TOKEN|SECRET|PASSWORD|PASSWD|_KEY)\b")


def findings(name: str, source: bytes):
    if statement := SAFE_LINES.get(name):
        source = re.sub(
            rb"(?m)^[ \t]*" + re.escape(statement) + rb"\r?$", b"\n" * statement.count(b"\n"), source, count=1
        )
    if name == "engine/package.json":
        source = source.replace(b'"!**/.env"', b'""').replace(b'"!**/.env.*"', b'""')
    raw = source.lower()
    folded = raw.translate(None, b"_-")
    for needle, markers in RULES:
        if needle in folded:
            for marker in markers:
                if (pos := folded.find(marker)) >= 0:
                    yield folded.count(b"\n", 0, pos) + 1, "credential handling"
                    break
    for marker in DIRECT:
        if (pos := folded.find(marker)) >= 0:
            yield folded.count(b"\n", 0, pos) + 1, "credential handling"
    if match := AUTH_COMMAND.search(raw) or GIT_COMMAND.search(raw):
        yield raw.count(b"\n", 0, match.start()) + 1, "command requesting credentials"
    if b"authorization" in raw and (match := HEADER.search(raw)):
        yield raw.count(b"\n", 0, match.start()) + 1, "authorization header"
    if (
        (b"storage" in raw or b"remember" in raw or b"stored" in raw)
        and any(key in raw for key in STORAGE_KEYS)
        and (match := STORAGE.search(raw))
    ):
        yield raw.count(b"\n", 0, match.start()) + 1, "browser credential storage"
    if match := ENV.search(raw) or SHELL.search(source):
        yield raw.count(b"\n", 0, match.start()) + 1, "secret from the environment"
    if match := (
        STORE.search(raw)
        or (b"credentials" in raw and CREDENTIAL_PATH.search(raw))
        or (b".env" in raw and ENV_FILE.search(raw))
    ):
        yield raw.count(b"\n", 0, match.start()) + 1, "credential file"


def inspect(root: Path, names: list[str]) -> str:
    issues = []
    checked = 0

    @cache
    def linked(directory: Path) -> bool:
        return directory != root and (linked(directory.parent) or directory.is_symlink())

    for name in names:
        path = root / name
        if path.name.lower() == "credentials" or path.suffix.lower() == ".env" or STORE.search(name.lower().encode()):
            issues.append(f"{name}: credential file must not ship")
            continue
        if name.startswith("tests/") and not name.startswith("tests/integration/"):
            continue
        if name.startswith((".github/", ".agents/")) or name in FIXTURES:
            continue
        if path.suffix.lower() == ".md" and not name.startswith(("skills/", "profile/")):
            continue
        # A tracked directory can have been replaced locally with a link outside the checkout.
        if linked(path.parent) or path.is_symlink():
            issues.append(f"{name}: cannot check a linked file")
            continue
        try:
            with path.open("rb") as handle:
                prefix = handle.read(8192)
                if b"\0" in prefix:
                    continue
                source = prefix + handle.read()
        except OSError:
            issues.append(f"{name}: could not read file")
            continue
        checked += 1
        for line, rule in findings(name, source):
            issues.append(f"{name}:{line}: {rule}")
    if issues:
        raise AssertionError(
            f"{len(issues)} credential policy violations\n"
            + "\n".join(issues[:20])
            + "\nFIX: leave secrets with Hermes or the owning CLI. See AGENTS.md, rule 3."
        )
    return f"no credential violations in {checked} files"


def check_credentials(_args) -> str:
    return inspect(ROOT, shipped_files())


# The same inert snippets go through Hermes's real plugin scanner in the scan job.
# One temporary plugin, one scanner import, no plugin code executed.
def probe_sources() -> dict[str, bytes]:
    readers = {
        "read.py": 'open("{}").read()',
        "path.py": 'Path("{}").read_bytes()',
        "sync.js": 'readFileSync("{}")',
        "async.js": 'readFile("{}")',
        "read.sh": "cat {}",
    }
    stores = (".env", "local.env", ".netrc", ".pgpass", ".npmrc", ".pypirc", "credentials")
    sources = {
        f"{index}-{name}": (reader.format(store) + "\n").encode()
        for index, store in enumerate(stores)
        for name, reader in readers.items()
    }
    for name, path in (("private.py", ".ssh/id_ed25519"), ("public.py", ".ssh/id_ed25519.pub")):
        sources[name] = readers["path.py"].format(path).encode()
    return sources


PROBE_RULES = {".py": "py_read_secrets_file", ".js": "js_read_secrets_file", ".sh": "read_secrets_file"}


def verify_probes(flagged: list[list[str]]) -> None:
    sources = probe_sources()
    expected = set(sources) - {"public.py"}
    local = {name for name, source in sources.items() if any(findings(name, source))}
    # A warning about something else in the same file must never stand in for the credential finding.
    wanted = {(name, PROBE_RULES[Path(name).suffix], "critical") for name in expected}
    drift = {name for name, _, _ in wanted ^ {tuple(hit) for hit in flagged}}
    for scanner, differences in (("Hermes", drift), ("HermRetro", expected ^ local)):
        if differences:
            raise AssertionError(
                f"{scanner} credential scan disagrees on {', '.join(sorted(differences))}"
                "\nFIX: compare the credential probes with this Hermes version's plugin scanner."
            )
