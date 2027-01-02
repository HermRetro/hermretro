# Setup and the studio profile

[Shared contract and reference index](contract.md)

## `engines`

The studio gateway accepts `list`, `select` with official `ids`, `player` for the pinned Game Boy
player, and `activate` or `remove` with a component `sha256`. Changes to defaults affect new games.
Saved pins remain authoritative. Removal checks the library and every installed dependency.

For each missing official worker, `download` accepts a catalog `id`, its archive `sha256` and
an optional resume token. The backend supplies the release URL and byte count. Continue until
`offset` equals `size`, then call `install` with the token and that same digest. Save the selection
only after all requested installations succeed. Failed transfers do not change defaults.

Use `begin` with a file name and size, then `append` with the returned token, byte offset and base64
data (192 KiB maximum per decoded chunk). In a development checkout, `github` takes a public release asset URL
and the expected SHA-256. Both paths yield a transfer token. `review` returns the digest, size,
source and either the components or the compatible players. `install` and `import` require the
token and the reviewed digest. An import also requires the exact player choice. `cancel` discards
the pending transfer. Files are limited to 32 MiB and abandoned transfers expire after a day.

## `first_run` — params `{ action?, snapshot?, session?, operation?, adoptable?, guided?, model_confirmed?, choose_engines?, ids? }`

`status` (default) reads local setup evidence and the download manifest. Its result includes
`state`, `snapshot`, `installation`, `studio_route`, `session`, `operation`, `provider_decision` and `image_decision`.
The response includes the enabled `flags` and `game_checked` for this studio and install operation.
The projection also includes `completed`, `admitted`, `profile_state`, `repair_paused` and `adoptable`: for a `conflict` whose marker and record were written for this profile before it was restored or copied to the same path, a proof fingerprint, otherwise null. `adopt` takes that `adoptable` with the displayed snapshot and session and rebinds the record, then the marker, keeping the record's settled state; any other proof answers `SETUP_CHANGED`. An adoption stopped between its two writes reads as an adoptable `conflict` again. So does a folder whose marker names the identity the record's last adoption began from (`adopted_from`): one replaced once more before that adoption ended, or one from before it. For a record that is not legacy, that marker must also carry the record's session. Explicit removal or a failed repair waits for a manual retry.
For a managed visit, `begin` with `choose_engines` defers compiler requirements and admission.
After publication, `engines` on the verified studio route saves the selected IDs for this operation.
Choosing a Game Boy engine rechecks the host, space and Node before downloading shared tools.
Portable-only authoring verifies package contents and the model. Play only skips providers and downloads.
Older pages keep the concurrent flow below and check the nullable `blocker` on welcome.
`welcome` requires an explicit `begin` with the displayed snapshot and session. `profile` publishes
the session's studio and returns its new snapshot without waiting for gateway discovery.
On a fresh, absent destination with no deletion marker, `prepare_tools` lets Desktop request
`install` and `profile` concurrently with the approved snapshot, session and operation. The broker
records its claim before starting the worker. Publication binds the new directory under the same lock
without changing the operation. If publication wins the race, read the record again after admission. Reopening attaches to the same download, including a paused run.
Restores and older gateways keep the publication-first order.
A setup read has a 35-second deadline. When a studio is still missing after a scan and the
download has finished, the page offers a connection check and profile repair while discovery continues. Models and verification require a confirmed studio route.
During initial discovery, one exact Studio route can take up to 12 seconds to answer. Installer
progress resumes after 500 ms. A late reply wakes discovery and must still match the current route,
visit, installation, session, operation and snapshot. Desktop can return `4001 profile_mismatch`
while an admitted local Studio is listed but not yet served. Keep showing progress in that case.
On cold reopen, a completed, owned installation can use a connection-scoped roster and a live
matching Studio reply. Missing, ambiguous or stale routes fall back to full discovery.
`install` and `retry_install` name both the session and operation. Inspect progress
and cancel a known run through `install`. Its `status` action accepts `progress_only: true` to omit
the manifest, root and free space. A supplied verification operation must match the recorded install.
The empty private staging directory starts with Hermes's documented bundled-skill opt-out marker.
Only commands in this unpublished directory defer automatic catalog downloads with
`HERMES_DISABLE_LAZY_INSTALLS=1`. The normal Hermes plugin enable command still performs admission.
The published profile inherits the user's normal catalog policy on its next launch.
Check it and the empty skills folder again after activation. A repeated begin can read the committed
operation for an unchanged absent destination while activation holds the profiles lock. Writes still
require both locks. A studio may skip a no-op repair only when its bound route, current code, marker,
linked package, SDK inventory, local settings, workspace and skill opt-out all agree. Other repairs
use the CLI.
When creating a fresh studio, Hermes activates the plugin and writes typed defaults to the unpublished
profile. Managed keys and older config backends use the usual CLI. Hermes owns approval settings.
Creation, repair and update leave them untouched. Profile commands target the requested Hermes home
and run without the calling chat's approval or session flags.
`verify` on the bound studio route probes project build and play before returning `ready`. A completed
studio on another route reports `connect`. A failed probe persists `repair` across reloads, including
for an incomplete studio. The caller can run `retry_install` after a finished install fails verification.
After admission the replacement reports `installing`. Reattach with `install` and verify after the
worker finishes. An owned studio with a missing plugin reports `repair_profile`: send the `repair_profile` action
with the displayed snapshot and session from the installing profile, then read status again. An owned
profile whose route is unavailable can use the same action to enable the plugin. Repair preserves the
studio’s provider configuration and its recorded source profile.
On fresh installations the compiler sources and hash-pinned dependencies assemble in their own stage while GBDK downloads. It waits
for verified GBDK before copying the SDK without its examples, probing the CLI or promoting it.
Source builds and existing installations keep their original order. Alongside uv setup, the broker's
Python minor version can select wheel URLs from `engine/scripts/emulator-wheels.tsv`. These must match
the hashes in `emulator-wheels.lock`. Keep both files together when updating the pins. The engine
retains compressed archives in `cache/wheels` for repair. uv checks compatibility and hashes in the
private environment and can fall back to its normal index and cache. On macOS, short-lived processes
load native extensions concurrently before the independent frame probe. Setup drains all work before
releasing its lock. An unconfirmed child exit prevents both release and interpreter fallback.

For new setups, `begin` sets `guided: true`. After install, `check_game` on the bound studio route probes
the tools, compiles the pinned demo in a temporary folder and tests input with the managed headless emulator.
The model choice can still be pending. A successful check records the tool identity, snapshot and operation.
The page checks its chosen model against a fresh Hermes catalog before calling `verify` with
`model_confirmed: true`. It must supply the same session, snapshot and operation. Verification rechecks
the evidence before saving the provider decision and completion together. The version 1 record keeps
`provider_decision` as `skipped` for running release gateways and records `guided_model_selected` separately.
The current reader reports the combined decision as `selected`. No credentials reach the plugin.

Older clients can use `verify_build` after settling provider and image decisions. Its compiler probes can
share the matching Desktop install reservation. The guide waits for full verification even if `build_ready`
is true. A refused retry preserves the previous admission.
Changes to managed tool receipts or required files invalidate the corresponding readiness.
Full verification also tracks the target of the playtesting interpreter link. The broker supplies
its base CPython executable to setup on supported hosts. The engine checks that candidate before
creating a private environment and falls back to managed Python when necessary. Build evidence
is independent of the interpreter. The manifest estimates the compatible host path when available.
Disk admission still reserves room for the managed fallback. Both checks reserve
the toolchain throughout the probe. Full verification waits for all Desktop and chat installs. A conflicting
install returns `INSTALL_IN_PROGRESS`. An unavailable broker result returns `VERIFY_UNAVAILABLE`. Both preserve
the last known health. Replay `profile` for a session whose publication reports `recover`. A stale snapshot
or operation requires another read.

After profile publication, query `model.options` only on the session's studio route. Refresh requests
a fresh catalog from Hermes. A return from provider settings does the same on the corresponding
connection, including when Desktop remounts the page. All authenticated providers with models are eligible. The local new-game
preference contains the provider, model and optional reasoning level. An unavailable selection or
ambiguous endpoint requires a new choice before sending. Hermes handles accounts and image settings.

For older sessions only, `finish_models` takes the displayed session, operation and snapshot. It settles the choice even
when no models are available. Older pending image steps settle on read. An interrupted import is never
resumed. The legacy ownership marker remains part of adoption and repair checks.
## `status` — params `{ sync?: boolean, restart_only?: boolean, catalog_only?: boolean, activation_only?: boolean }`

With `activation_only: true` the response contains `ok`, `plugin`, `restart_needed`, the server's process ID
(`process`) and the installed page's `desktop_build` (esbuild version and source hash, null if unavailable).
The full response includes these too. Compare both profiles and the executing bundle before announcing completion.

With `restart_only: true` the response contains just `ok` and `restart_needed`. Both the loaded
fingerprint and engine identity are checked. Older gateways receive `sync: false` alongside it.


```json
{
  "ok": true,
  "plugin": { "id": "hermretro", "version": "<plugin.yaml version>",
              "installed_in": { "profile": "default", "linked": false }, "root": "/abs/path",
              "home": "/abs/path" },
  "platform": { "system": "linux | darwin", "machine": "x64 | arm64", "rosetta": false, "supported": true,
                "qualified": true },
  "node": { "found": true, "version": "26.13.0", "required": "22" },
  "engine": { "present": true, "identity": "0123456789ab", "verified": true, "detail": "" },
  "hardware_enabled": false,
  "live_player": true,
  "image_generation": true,
  "default_engine": "gbstudio",
  "flags": []
}
```

On macOS, the machine is always `arm64`, including when Hermes runs under Rosetta. Node.js must run natively.
Linux supports both `x64` and `arm64`. The broker checks the Node path passed by an older gateway and
looks for a native replacement when necessary. On repair, setup moves a previous Rosetta install's owned
`uv.json` to quarantine under the setup lock. The previous receipt cannot authorize replacing native uv.

Every bool in `plugin.yaml`'s `config_schema` is answered by its key, as this profile's Hermes reads it.
`flags` lists enabled experiments, sorted. `default_engine` is the engine for new games.
Both are read-only and default to an empty list and `gbstudio` outside private development workspaces.
`plugin.installed_in` names the profile Hermes installed this copy into (the studio profile only links it), where the
page runs Hermes's `plugins.manage update`; it is `{ "profile": null, "linked": true }` for a checkout linked in from
elsewhere, which Hermes does not update.
`plugin.root` is the folder the running code was loaded from and `restart_needed` says its files changed since:
together, whether the gateway runs what a profile loads now (`python tools/dev bench run` checks both).
`plugin.home` is the hermretro home as this process names it (`paths.hermretro_home()`), where `bench run` holds its
lock.
Status never starts a broker, worker or provider sync.

## `plugin_setting` — params `{ key, value }`

Sets one of hermretro's own settings in Hermes, as Hermes's Settings → Plugins → hermretro does:
`plugins.entries.hermretro.settings.<key>` in this profile's `config.yaml`, through the plugin context's `set_config`,
the writer Hermes's own settings page uses (its lock, and its refusals of a managed install and of a key an
administrator manages). Each `key` is a bool in `plugin.yaml`'s `config_schema` (`backend/setup/rpcs.py`),
`value` true or false. Only in the profile named `hermretro`, `HERMRETRO_EVERY_PROFILE` or not: the studio profile's
settings are the ones its tools read. Called with `callStudioOnly`.

```
{ ok: true, settings: { hardware_enabled, live_player, image_generation } }
{ ok: false, code: "NOT_STUDIO" | "UNKNOWN_SETTING" | "BAD_VALUE", error }
{ ok: false, code: "MANAGED", error }     // Hermes refused it: a managed install or an administrator's key
{ ok: false, code: "DENIED", error }      // the system refused it: no write permission on the profile's files
{ ok: false, error }                      // the write failed
```

`settings` is read back through Hermes as the next `status` reads it. Turning `hardware_enabled` on is the user's own
gate, as in Hermes; each hardware action still asks ([Hardware](installed-games.md#hardware)).

## `doctor` — params `{ probe?: boolean }`

```json
{
  "ok": true,
  "ready": { "authoring": true, "projectBuild": true, "cBuild": true, "play": true, "desktop": false },
  "components": [
    { "id": "cli", "label": "GB Studio CLI", "status": "ready", "required": "4.3.2",
      "detected": "4.3.2", "optional": false, "detail": "" }
  ],
  "missing_required": [],
  "setup_root": "/abs/path"
}
```

`status` is `ready`, `missing`, `incompatible`, `broken` or `unknown`. `optional: true` marks the GB Studio
desktop editor and the uv installer. Neither appears in `missing_required`. Setup needs uv only to install
or repair the playtesting environment. On failure both methods return `{ "ok": false, "error": "message" }`
instead of throwing.

## `studio_profile` — params `{ create? }`

Finishes an existing `hermretro` profile, or with `create: true` prepares a new one and publishes it after its
initial preferences and finish marker have been written. Both creation paths group permitted defaults
only in staging. Publication does not imply the gateway is serving the studio yet. If a deleted profile left a directory with no identity
and no gateway owner, creation keeps that directory under a hidden sibling in `profiles/` and publishes the new
profile under the studio name. Returns
`{ ok, profile, plugin, disabled_toolsets[], soul_written, workspace }` or
`{ ok: false, code, error }` with `code` one of `SETUP_CHANGED`, `NOT_CREATED`, `NAME_TAKEN`, `LINK_BLOCKED`, `LINK_FAILED`,
`HERMES_COMMAND_FAILED`. Repairs leave provider settings and accounts in place. Concurrent calls in the same
process share the result. A profile created outside setup without ownership evidence returns `NAME_TAKEN`.

## recorder

Studio profile only. `status`, `verify` and `prepare` return the local plan with state and installed and
preferred release pins where available. `install` (also update or repair) and `remove` take the exact
`reviewed` plan. They reject a changed offer or an in-use copy and leave hardware settings alone.
The conditional tool uses Hermes's `check_fn`. The broker and engine enforce availability independently.

## device_software

Desktop, studio profile only. `{ action: "prepare" }` returns `{ ok, hardware_enabled, download }`.
A verified CLI gives `download: null`. Otherwise the offer is `{ name, version, bytes, sha256, terms }`.
`{ action: "install", reviewed: download, acceptVendorTerms: true }` verifies that offer against the
current package before downloading. Success gives `{ ok: true, installed: true }`. Errors include
`UNSUPPORTED_HOST`, `TERMS_NOT_ACCEPTED` and `DOWNLOAD_CHANGED`. This RPC never changes hardware settings
or touches USB. Games calls `plugin_setting` separately for an explicit opt-in and waits for the saved value.
The agent tool retains its own Hermes approval hook.
