# Check a toolchain installation

Use the [setup workflow](../SKILL.md) for the smallest supported installation. The editor is separate.

## Bundled compiler

The plugin includes the GB Studio 4.3.2 compiler sources and GBVM. Setup checks their hashes,
assembles the CLI with six verified dependencies and checks its version. `BUILD.json` records the
source revisions, patches and lock digest. Setup downloads native GBDK tools and PyBoy 2.7.0 as needed.
It reuses a working CLI and leaves source-build caches and separate roots intact.

For missing or corrupt downloads, retry setup. It reuses verified cache entries and replaces damaged
ones. Damage to packaged sources requires plugin repair through Hermes. Report it and stop. Never
fall back to a source build or reinstall the plugin as ordinary dependency setup.

## First-run installation

Desktop prepares GBDK and GB Studio alongside uv and the playtesting environment. After the provider
choices and compiler checks, users can send a game request, build a ROM and open its browser preview.
Playtesting calls that need Python wait up to 90 seconds for setup. If setup pauses or fails, use
the install menu to resume it. A retry keeps a verified compiler and prepares only playtesting while
the compiler files still match. The final check covers both building and playtesting.
Paused archive downloads keep their partial bytes separately from verified files. Where the source
supports ranges, setup requests only the remainder and checks the complete archive before use.
Setup can use the CPython 3.13 or 3.14 interpreter running Hermes on Linux and macOS. It installs
the playtesting packages in a private environment with system packages disabled. It checks the
interpreter, pinned wheels and a headless frame before accepting the environment. An incompatible
or unavailable interpreter falls back to managed Python 3.13.12. A changed interpreter can trigger
repair. Setup keeps working installations and trims development and test files only in new ones.
Setup can fetch compressed wheels while installing uv and retain them for offline repair. If the wheel
set is unavailable or incompatible, uv selects packages from its own cache or PyPI. Both paths require
the versions and hashes in `scripts/emulator-wheels.lock`. A manual pause always waits for Resume.

After successful setup on Linux and macOS, the installer removes verified staging copies and
unpacked uv tools when their checked archive is available for repair. A missing uv executable
is normal when play works. Setup retains managed Python, the wheel cache, current archives and
quarantine. It can reclaim verified obsolete native archives and identifiable failed downloads
of superseded versions after 30 days without another attempt. Paused downloads are preserved.

## Read doctor results correctly

Setup planning and MCP `chromatic_toolchain_doctor` use the
same dependency definitions. Default detection reads bounded files and version metadata; it
does not run compilers, import Python packages, load a ROM, or install anything.

Each component reports `ready`, `missing`, `broken`, `incompatible`, or
`unsupported`, its required and detected version, selected path, provenance,
evidence, and next steps. `ready` means **compatible metadata**, not executable
health or a successful game build. Missing version evidence is not silently
treated as readiness; the bundled engine alone has no version, and is ready
when its files are there.

Check only the task in question. The doctor's `roots.setupRoot` identifies the selected installation.
The default is the toolchain inside hermretro's cache. A configured root can differ. Do not switch it,
overwrite unowned folders, edit receipts or change the active toolchain to work around an error.

## Failure, retry, and cancellation

In a chat for a game installed without source, the doctor can run but preparation is refused
(`INSTALLED_WITHOUT_SOURCE`). Report the failed probe and point to **Repair game tools** in Settings
when offered. Do not try to repair it from that chat.

For a broken or incompatible component, check the path and run the relevant probe. If the managed
component fails, prepare only its group and probe again. Keep an external installation intact.
For an emulator alone, judge `emulator-import` separately from the combined `play` readiness.

- `ready` after preparation means run the named probes and then the original task.
- `incomplete` preserves components that finished. Read the first failure and check the remaining
  component. Retry it only once the cause is resolved.
- `blocked` can mean a separately configured installation or an inapplicable plan. Report which and stop.
- `OPERATION_IN_PROGRESS` means another operation owns the computer. Let it finish.
  `WORKER_STILL_RUNNING` means the previous installer could not confirm closure. Follow the tool's
  recovery instructions before starting any replacement. Do not clear a lock by hand.
- After cancellation, verify what finished with the doctor. Keep the original failure and distinguish
  an unsupported target or a missing dependency from a game build error.

See the [tool cards](../../game-development/references/tools/toolchain.md) for arguments and refusals.

## Preparation is not activation or gameplay acceptance

Building and playing locally require no hardware CLI. Its passive status returns the relevant location.
Installation needs separate agreement to ModRetro's terms. Driver setup, activation in ModRetro Updater,
USB capture, streaming and writes each have their own [device workflow](../../deployment/SKILL.md).
A successful setup does not verify any of those operations or the game's behaviour.
