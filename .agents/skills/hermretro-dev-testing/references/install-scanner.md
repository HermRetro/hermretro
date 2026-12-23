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

## Python SDK admission

Run `tests/integration/hermes/sdk_admission.py` with the SDK runtime and `-I`.
It validates the shipped tree and its studio package separately in a disposable home.
The studio manifest must pass strict validation. The root must pass ordinary validation.
Strict validation also scans the shared backend in the root. The only remaining findings
allowed there are the individual host imports in `api.USED`, one occurrence per name in
its adapter. The check reports them and fails on new findings or a stale inventory.
The root has seven reviewed imports. Three use public Hermes surfaces outside the SDK.
The config module exposes `ConfigStore` for homes and settings and `get_config_backend` for
file support and locks. The persistence reader supplies complete deletion footprints and costs.
The four private imports below cover installer readiness, update provenance, profile discovery
and benchmark aliases.
A passing inventory check does not confer full SDK admission.

## Marketplace rule 9

[Hermes catalog rule 9](https://github.com/NousResearch/hermes-agent/blob/main/plugin-catalog/README.md)
forbids runtime overrides of Hermes core. Hermes also reports private imports and private method access for
human review. Passing this check does not imply Marketplace approval.

On Linux, `python tools/check.py scan` runs all three Hermes checks on the shipped tree. An override always
fails. Each private finding needs its own matching file, kind and symbol in `tools/check/rule9.py`. Moving a
line is fine. A duplicate, a different target or a move across files needs review. The summary separates runtime, manual tooling and integration tests.
Hermes excludes tests when it validates plugin imports. We also run its private import and attribute
checks on the integration suite itself. The credential check includes these fixtures. Keep failures in
any group visible even when the official plugin report omits that group. Run `hermes plugins validate` for the upstream report.

Before adding a dependency, check the [public API](https://hermesagent.com/docs/developer-guide/plugins/public-api)
and Desktop SDK on the oldest supported Hermes and current main. Prefer a public equivalent that preserves the
behavior below. Keep host imports lazy and record runtime names in `backend/hermes/api.py` under `USED`.
Review any remaining private site explicitly in the pull request, explain its failure behavior here and test it.
Remove its inventory entry when the dependency goes away or both versions expose it publicly. A newer host
can stop reporting a site while the minimum version still reports it.

The scan asks Hermes's own classifier about each reviewed import, including module moves known to Hermes.
It also checks the published registry for new exports in the same modules or matching names elsewhere.
Review these candidates before recording unrelated neighbors in `_REVIEWED_EXPORTS`. Neither a match nor
an unavailable comparison can waive a finding. Check the guide for alternatives that change both names. Before switching, run the isolated
studio check and the relevant failure tests on both versions. Confirm the same ownership, behavior and
latency. Keep the current adapter until the replacement passes.

### Runtime dependencies

The private inventory covers 4 runtime imports in `backend/hermes/api.py` and three manual Mac imports.
The integration checks account for 24 more imports and one attribute in a separate report.

| Capability | Why the private access remains and what a replacement must preserve |
|---|---|
| Profile visibility | `notify_multiplexer_profiles_changed` makes a published studio discoverable. A retry can notify again without creating a second studio. If delivery fails the gateway discovers the studio on its periodic rescan. A replacement must work after atomic publication. |
| Build | `wait_out_other_pass` checks the installer before creating or resuming a chat. A tool listing can be transient during activation. Require an explicit readiness signal or leave the conversation available for retry. |
| Updates | `catalog_install_record` distinguishes a reviewed catalog pin from a manual ref. The public list alone cannot do this. An unknown pin suppresses the offer while retaining the installed row for recovery. |
| Benchmark routing | `get_fallback_chain` merges current and legacy routes. A provider switch can precede the first SDK model request or survive a restart. Compare the two provider/model pairs using Hermes's fallback deduplication. The SDK picker treats some aliases differently, including Kimi. A root configuration can describe a different route. Missing helpers block new launches while existing receipts remain accessible. |

### Public Hermes surfaces outside the SDK

- `ConfigStore.active().home` follows serving-profile overrides during declaration. The root store
  preserves the installation root even when a shared gateway switches profiles. Keep the SDK
  activation cross-check and the distinction between an absent host and an invalid profile.
- Read saved choices with `read_unbuffered` and benchmark routes with the studio's effective
  layer in strict mode. Check file support, SDK policy and target locks before grouped setup.
  `patch_keys` writes typed defaults together, preserves comments and distinguishes unsets
  from empty mappings. Refresh checks the saved choices and the local version under the host's
  write lock. Leave concurrent edits for the next registration. Only staging can use the CLI
  when the writer is unavailable, before any attempted write. Verify the result before publication.
- The SDK exposes per-session usage and deletion. The persistence reader supplies the full
  compression chain, pending ledgers and deletion targets. A replacement must cover shared
  continuations, busy rows and unpriced costs. Reject linked or changing databases during review.

### Public benchmark transport

Use the serving runtime's [gateway attach](https://github.com/NousResearch/hermes-agent/blob/main/apps/docs/content/en/developer-guide/gateway-internals.md#hermes-gateway-attach)
in the studio profile. Keep its one-use ticket in memory and off logs. Check loopback, protocol,
owner and profile before issuing calls. After creation or resume,
use `session.detach` with the viewer’s subscription ID before closing. Hermes may interrupt
a one-shot turn if its last viewer simply disconnects.
The benchmark worker reuses a connection for receipt reads.
A failed read drops it. The next read attaches again. Only confirmed pre-commit refusals establish
that no prompt was written. Reconcile lost replies with the original submission ID.
Keep the host client in the isolated integration test as an independent comparison.

### Public profile lookup

Hermes inspects SDK declarations without calling setup. Keep the profile decision before
registration so a studio linked to the full package still has its tools and the installer does not.
Construct paths from the host root and a single validated disk ID. Match the SDK home for the serving
profile. Check IDs, named homes and the profile scratch location against Hermes in the isolated
compatibility test. Retain the lexical path for commands even when the shared profiles directory
is a link. A linked studio leaf or a mismatched root must not redirect work. Check the physical
installation against the home before attributing it to a named or default profile. Benchmark must
not send work to a missing or deleted studio.

### Tooling dependencies

These files ship with the repository. They run separately from plugin registration.

| File | What the integration must still exercise after replacement |
|---|---|
| `tests/integration/hermes/compatibility_check.py` | Seed call counts and cost in a disposable compressed chat with `UsageDelta`. Check total usage, shared conversation protection and the actual SDK deletion loop. |
| `tests/integration/hermes/build_session_check.py` | Gateway endpoint discovery, real client connections, RPC errors and session recovery. |
| `tests/integration/hermes/desktop_agent.py` | The Desktop Git installer in a temporary home. |
| `tests/integration/hermes/discovery_check.py` | Hermes YAML, tool schemas, dispatch, RPC handling and discovery through the request and tool execution middleware for all three engines. The isolated test temporarily observes the manager’s `_discover_and_load_inner` between unload and reload. A replacement needs to exercise dispatch in that window. |
| `tests/integration/hermes/sdk_admission.py` | Hermes's strict validator compares both real manifests and reports the remaining compatibility imports. |
| `tests/integration/hermes/installed_game.py` | The Desktop install check exercises a scripted game through the actual Hermes tool dispatcher. |
| `tests/integration/hermes/sdk_check.py` | The SDK check drives real RPCs, request middleware and tool dispatch and forces a reload during simulated approval. The isolated worker fails if those host operations are missing. Only the test driver needs them. Both disposable packages must pass strict SDK validation. |
| `tests/integration/hermes/update_inside.py` | RPC dispatch and the default installer during a live update. |
| `tests/integration/hermes/capture_approval.py` | The manual Mac comparison creates a temporary plugin manager and manifest to request native approval. Never run hardware actions in CI. |

The Mac comparison is an interactive developer command, separate from the integration suite.
Missing approval support must stop the comparison. Exercise the gate with simulated decisions only. Packaging it separately
would need a versioned source for the matching hardware rules and protocols. Keep it reviewed with
the engine until that compatibility is guaranteed.

### Before a catalog submission

Run the same checks against the minimum Hermes release and current main. Verify registration in a
disposable studio as well as the default probe. Include the remaining private uses, their purpose,
the profile boundary and fallback behavior in the entry review. A clean override verdict does not
resolve an undocumented import. Recheck the exact release pin, UI screenshots and README disclosures.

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
