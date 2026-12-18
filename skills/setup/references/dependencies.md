# Install and verify the toolchain

## Install only missing dependencies

| User's task | What to request if missing |
| --- | --- |
| Edit source or inspect a project | No compiler or emulator |
| Build a ROM or supported web export | `["build"]` |
| Play an existing ROM locally | `["emulator"]` |
| Build and playtest | `["build","emulator"]` if both are missing |
| Find a device or flash an existing ROM | Only the device CLI below |

Setup assembles the GB Studio CLI from packaged sources and pinned downloads. A first install of both groups on Linux x64 downloads
about 64 MB and uses about 210 MB on disk when Hermes Python is compatible. With managed Python,
estimate 137 MB of downloads and 360 MB on disk. Other systems vary.

Use `chromatic_toolchain_prepare {"components":["build","emulator"]}` with just the missing components
or an affected managed group whose probe failed. Preparation reuses healthy components and can repair
its own installation. Never replace an unowned directory.
In a source-free install chat, report a failed probe and use the Settings repair option when offered.
A requested build or playtest includes its necessary dependencies. Give one progress update. Never start
a second installer while the first is running. Respect refusal or a separately configured root. Never
install through scripts, package managers or manual downloads.

After a build install check `chromatic_toolchain_doctor {"tasks":["projectBuild"],"probes":["cli-version","gbdk-version"]}`.
For C use `cBuild` with `gbdk-version`. For play use `play` with `emulator-import`.
For an existing ROM check the emulator probe itself. The combined `play` readiness also requires the CLI
and GBDK. If the probe passes, play the ROM without installing compilers just to change that flag.
Continue the requested build or emulator run and verify its real result. For setup alone report the probes.
