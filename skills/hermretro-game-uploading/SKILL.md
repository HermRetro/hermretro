---
name: hermretro-game-uploading
description: "Export locally or publish a game to GitHub."
version: 0.1.0
license: MIT
metadata:
  hermes:
    tags: [chromatic, modretro, github, publish, upload, export, share]
    related_skills: [hermretro:game-delivery]
---

# Share a game

Use `chromatic_game_publish` in the game's main conversation. Never run a repository command,
sign in, request credentials or create a repository yourself.

## Steps

1. **Choose contents.** Export saves locally. GitHub publishes publicly. Default `mode: "source"`
   includes the project and any verified current ROM. Use `mode: "game"` on request for the ROM
   and public game files. Updates keep the prior mode. Warn before making source public permanently.
   Remix installed games first.

   V3 local exports also offer `mode: "web"` for standalone `index.html` (unzip first, saves need
   browser storage) and `mode: "pocket"` for Analogue Pocket. For Pocket build with
   `chromatic_rom_build {"pocket":true}`. Check `pocket.success`. Gameplay checks cover the main ROM.
   Never send a .pocket file to a Chromatic.
2. **GitHub setup.** For missing tools or sign-in, direct the user to Share → GitHub.
3. **Prepare.** Keep one project per root. Exclude records, captures, saves and scratch work.
   Open the public README with `cover.png` and a Download link to `build/game.gbc` (or `build/game.gb`)
   when included, then how to play. Link only published files, never `docs/`.
   Never change, rebuild or reorganize files without the user's agreement. Once agreed, fix blockers and recheck.
4. **Check.** Locally use `chromatic_game_publish {"action":"preview","format":"folder"}` or `zip`.
   Optional `destination` is an absolute folder. Set `name` if needed. For GitHub draft a one-line changelog
   (300 characters max) of actual changes. Include it in the first check unless unknown.
   `chromatic_game_publish {"action":"check","changes":"Added a night level and a save slot."}`.
   Options include `mode`, `account`, `repo` (owner/name), `license`, `copyright` and `bump`
   (patch, minor or major). Updates stay with the recorded repository.
5. **Review.** Show destination, exact files, ROM, warnings and removals. Explain if unplayable.
   For GitHub include account, repository, creation or update, visibility, version, license, copyright,
   changelog, `MEDIA:<card.coverPath>` and a new repository's `repo.description`. Name files in
   `repo.replaced` that overwrite remote changes. Earlier source remains public in Git history.
   Ask the user to confirm. Recheck changed choices or expired reviews.
6. **Creation.** The approved push creates a missing repository.
7. **Confirm once.** Only after the user explicitly agrees, call `chromatic_game_publish` with
   `action` (`export` or `push`) and the returned `review` key alone. Recheck uncertain outcomes before retrying.
   Report a `settled` previous push and stop.
8. **Hand over.** Give the local path or public link and version. Report failures accurately.
   Leave marketplace submission to the user.
