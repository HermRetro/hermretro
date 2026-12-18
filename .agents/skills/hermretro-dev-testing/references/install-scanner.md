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
