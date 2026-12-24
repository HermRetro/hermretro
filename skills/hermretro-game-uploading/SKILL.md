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

Use `chromatic_game_publish` in the game's own main conversation. The Games and Build pages offer the same choices
under Share. Never run a repository command, sign in for the user, ask for credentials or create a repository yourself.

## Steps

1. **Choose the destination and contents.** Export saves a folder or ZIP on this computer without an account.
   GitHub publishes public files. A first release defaults to `mode: "source"`, which includes a verified current ROM
   when available. Use `mode: "game"` only on request, for the ROM and public game files without the project. An
   update keeps the last mode. Going from Game only to Source publishes the project for good: say so. An
   installed game needs a remix first.
2. **GitHub setup.** If tools or sign-in are missing, direct the user to Share → GitHub.
3. **Prepare the project.** Keep one project per root, and records, captures, saves and scratch work local.
   A public README opens with the `cover.png` image, then a Download link to `build/game.gbc` (or `build/game.gb`),
   then how to play. It links and names only published files, never `docs/`. Fix every blocking finding of step 4, then
   check again. Never rebuild or reorganize files without the user's agreement.
4. **Check.** For local files call `chromatic_game_publish {"action":"preview","format":"folder"}` or choose `zip`,
   with optional `destination` (absolute folder) and `name`. For GitHub first draft a one-line changelog, up to 300
   characters, from what really changed. Pass it in the first check with any chosen `mode`, `account`, `repo`
   (owner/name), `license`, `copyright` or `bump` (patch, minor or major):
   `chromatic_game_publish {"action":"check","changes":"Added a night level and a save slot."}`.
   Only if you do not know what changed, check without it first. A first release uses the card's version. An update
   stays with its recorded repository.
5. **Review.** Show the destination, exact contents, ROM, warnings and removals. An omitted ROM means the download
   cannot be played yet. For GitHub include account, repository, creation or update, visibility, version, license,
   copyright, changelog and `MEDIA:<card.coverPath>`. Name the files in `repo.replaced`: they changed on GitHub and
   this upload replaces them. Earlier source stays in public Git history. Ask the user to confirm: "ready to upload,
   or change something?" A changed choice or expired review needs a fresh preview or check.
6. **Creation.** A missing repository is created by the approved push itself.
7. **Confirm once.** Only after the user explicitly agrees, call `chromatic_game_publish` with just `action`
   (`export` or `push`) and the returned `review` key. Never retry blindly: after an uncertain outcome, check again.
   An answer with `settled` describes the previous push. Report it and stop.
8. **Hand over.** Give the local path, or the public link and version. Report any failure accurately. Leave any
   marketplace submission to the user.
