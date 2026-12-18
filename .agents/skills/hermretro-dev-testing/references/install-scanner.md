# Hermes's install scanner

Every `hermes plugins install` and `update` scans every file the plugin ships. One finding rated **critical**
blocks the install for everyone and cannot be overridden; one rated **high** makes every install ask for
confirmation. `python tools/check.py scan` runs the same scanner on what a commit would ship and fails unless the
verdict is `safe`; CI runs it on every pull request, and nightly against the newest Hermes. Against an installed
Hermes (the default, `~/.hermes/hermes-agent`) it runs in the Python of the package environment that Hermes recorded,
which it only reads: it never starts Hermes, so it repairs and installs nothing.

## Desktop SDK check

The Linux scan treats both Desktop admission failures and reviewer warnings from Hermes as errors.
Use SDK actions and components with HermRetro's own class names. The Desktop copy is refreshed by Hermes.
For a pending page update the user can select **Reload desktop plugins** from the command palette.

## Marketplace rule 9

[Hermes catalog rule 9](https://github.com/NousResearch/hermes-agent/blob/main/plugin-catalog/README.md)
forbids runtime overrides of Hermes core. Hermes also reports private imports and private method access for
human review. Passing this check does not imply Marketplace approval.

On Linux, `python tools/check.py scan` runs all three Hermes checks on the shipped tree. An override always
fails. Each private finding needs its own matching file, kind and symbol in `tools/check/rule9.py`. Moving a
line is fine. A duplicate, a different target or a move across files needs review. The summary counts runtime
and tooling separately. Run `hermes plugins validate` for the upstream report.

Before adding a dependency, check the [public API](https://hermesagent.com/docs/developer-guide/plugins/public-api)
and Desktop SDK on the oldest supported Hermes and current main. Prefer a public equivalent that preserves the
behavior below. Keep host imports lazy and record runtime names in `backend/hermes/api.py` under `USED`.
Review any remaining private site explicitly in the pull request, explain its failure behavior here and test it.
Remove its inventory entry when the dependency goes away or both versions expose it publicly. A newer host
can stop reporting a site while the minimum version still reports it.

### Runtime dependencies

All runtime findings are in `backend/hermes/api.py`. The inventory lists each qualified name.

| Capability | Why the private access remains and what a replacement must preserve |
|---|---|
| Profile lookup | `get_profile_dir` validates and resolves the selected profile, including the default. Never guess a path after failure. |
| Studio creation | `_bootstrap_profile_dir`, `finish_profile_layout`, `NO_BUNDLED_SKILLS_MARKER` and `seed_profile_skills` prepare a private directory without copying credentials or a model. Verify the skill policy and initial settings before publication. Desktop profile creation publishes the named profile too early for this sequence. |
| Profile visibility | `notify_multiplexer_profiles_changed` makes a published studio discoverable. A retry can notify again without creating a second studio. |
| Settings | `managed_scope` checks administrator policy. `write_config_keys` groups initial defaults and `write_config_key` updates individual owned keys. The CLI handles managed defaults or unavailable grouped writes. Never retry a failed write blindly. Plugin settings alone cannot configure another profile. |
| Build | `wait_out_other_pass` checks the installer before creating or resuming a chat. Without confirmation, leave the conversation available for retry. |
| Updates | `catalog_install_record` distinguishes a reviewed catalog pin from a manual ref. The public list alone cannot do this. An unknown pin suppresses the offer while retaining the installed row for recovery. |
| Vision | `_should_use_native_vision_fast_path` checks whether the active route accepts tool images. Otherwise the files stay available without inline images. |
| Benchmark routing | `load_user_config_effective`, `get_fallback_chain` and `normalize_provider` identify the studio's actual fallback providers. A root configuration can describe a different route. Missing helpers block new launches while existing receipts remain accessible. |
| Benchmark transport | `connect_gateway`, `GatewayClientError` and `GatewayRPCError` support finite turns on the studio gateway even after the page closes. Preserve admission identity and the distinction between a refusal and a lost reply. |

### Tooling dependencies

These files ship with the repository. They run separately from plugin registration.

| File | What the integration must still exercise after replacement |
|---|---|
| `tools/ci/build_session_check.py` | Gateway endpoint discovery, real client connections, RPC errors and session recovery. |
| `tools/ci/desktop_agent.py` | The Desktop Git installer in a temporary home. |
| `tools/ci/discovery_check.py` | Hermes YAML, tool schemas, dispatch, RPC handling and discovery. The isolated test temporarily observes the manager’s `_discover_and_load_inner` between unload and reload. A replacement needs to exercise dispatch in that window. |
| `tools/ci/update_inside.py` | RPC dispatch and the default installer during a live update. |
| `tools/engine/capture_approval.py` | The manual Mac comparison creates a temporary plugin manager and manifest to request native approval. Never run hardware actions in CI. |

## Marketplace executable payload check

On Linux the scan also runs Hermes's rule 17 scanner on the complete staged file set. Keep the
compiler source package readable. Setup downloads runtime dependencies from pinned upstream URLs.
The compiler tests check source hashes and reject embedded WebAssembly in generated JavaScript.

## Marketplace self-updater check

On Linux, `python tools/check.py scan` also runs the Hermes catalog's rule 3 check against the same shipped
tree. The check uses GNU grep and xargs. A separate sample must trip the check before a clean result counts.
If it flags a file, review the source and destination of each download. Hermes manages plugin updates.
For setup dependencies, `engine/scripts/dependency-catalog.mjs` authorizes sources and redirects and
`setup-download.mjs` verifies the digest before moving an archive into the setup cache.

## Credential checks

`python tools/check.py credentials` checks for regressions against [catalog rule 11](https://hermesagent.com/docs/developer-guide/plugins/catalog-submission).
It reads tracked and unignored new text files, including generated bundles and the skills and profile shipped to the
agent. It skips test and sandbox fixtures, contributor guides, workflow files and the checker itself. A credential
file name fails even in those locations. Diagnostics give paths and line numbers without quoting the source.

`python tools/check.py scan` also runs this check. In a separate temporary directory, Hermes's actual plugin
scanner and our checker must both flag sample Python, JavaScript and shell reads of credential files and allow a
public key. Those samples are never run. The required install scan uses the oldest supported Hermes and the
nightly checks the newest. Without Hermes the local credential check still runs.

The plugin scanner allows some access that hermretro avoids, including direct reads of secret environment
variables. Our check also flags raw CLI token requests and common credential copying or storage patterns.
These are text matches. Review indirect access and dynamically assembled names by hand. For a false positive,
test the safe case and the forbidden case together and keep any exception specific to the reviewed use.

## What trips it

- A download piped straight into a shell (download to a file, then run it).
- A line in a guide or contributor doc that opens with a modify verb and names an agent configuration file
  (inside such a guide, say "this guide" or "this file" instead of its name).
- Running a command as the superuser, binding to every network address, or reading environment variables inside
  inline workflow scripts (put scripts in `tools/` and call them).
- Asking to switch on a model's developer mode, or to keep something from the user (phrased either way).
- A per-process path under the proc filesystem written out literally.
- Zero-width or other invisible characters.
- Binaries (compiled executables, wasm), symlinks that leave the repository, a `package.json` at the root
  (development tools live in `tools/npm/package.json`).

The scanner rules live in Hermes (`tools/skills_guard.py`, `tools/plugin_guard.py`). When `check.py scan` fails it
prints each high or critical finding with its file and line. Medium and low findings are notes and are fine.

## Writing about a trigger

Docs that warn about a trigger phrase trip the scanner if they quote it. Describe it instead, as this page does.
