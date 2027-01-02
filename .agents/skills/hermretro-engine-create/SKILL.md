---
name: hermretro-engine-create
description: Build and test a local HermRetro engine, player or combined package from a fork using the integrated SDK.
---

Read the [SDK guide](../../../sdk/README.md) and the starter manifests. Establish the project format, target file format and whether an installed player already accepts it. Use the combined starter for a new format.

1. Run `python tools/dev engine create NAME` from the fork root. Use `--player-only` or `--use-player SHA256` when appropriate. Work in the new folder. Keep host code and shared templates unchanged for a new engine.
2. Give each component a stable namespaced ID. Declare only implemented operations and formats. Keep operation descriptions short and factual. A project should survive a fresh worker on every call.
3. Run `python tools/dev engine validate NAME` and `python tools/dev engine test NAME`. Test an independent player with a compatible engine. Use the SDK guide for the bounded Linux invocation and optional browser check.
4. Run `python tools/dev engine package NAME`. Use `--json` for release metadata. Report the archive path, archive SHA-256, release identities, external player requirements, tested controls and any unavailable checks. Installation targets a specific workspace and is separate from testing.
5. For a Desktop trial use a development checkout linked to the studio. Installed releases require reviewed components. Open Settings → Studio → Engines → Add package or game. Verify the selected release in New Game, reopen a build, and try the compiled file in a player-only studio. Preserve the older package. Run `python tools/dev engine test first.hre --upgrade second.hre --browser` to verify both pins and reopen the older game.
