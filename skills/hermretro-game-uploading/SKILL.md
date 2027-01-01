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

Use `chromatic_game_publish` in the game's main conversation or Share in Games or Build. Never run a repository command, sign in for the user, ask for credentials or create a repository yourself.

## Steps

1. **Choose destination and contents.** Export a folder or ZIP offline. Local `mode: "web"` embeds the ROM
   in `index.html`. Unzip before playing. Saves need browser storage.
   GitHub uploads are public. Default `mode: "source"` includes the project
   and any verified current ROM. On request, `mode: "game"` omits source. Updates retain their mode. Warn that
   switching to Source publishes the project permanently. Remix installed games first.
2. **GitHub setup.** If tools or sign-in are missing, direct the user to Share → GitHub.
3. **Prepare the project.** Keep one project per root, and records, captures, saves and scratch work local.
   A public README opens with the `cover.png` image and a Download link to `build/game.gbc` (or `build/game.gb`), each
   only if it goes out, then how to play. It links and names only published files, never `docs/`. Never change, rebuild
   or reorganize files without the user's agreement. Once they agree, fix every blocking finding and check again.
4. **Check.** For local files call `chromatic_game_publish {"action":"preview","format":"folder"}` or choose `zip`,
   optionally specifying `destination` (absolute folder) and `name`. Large previews group `paths` by folder and
   total `bytes`. For GitHub draft a one-line changelog of actual changes (300 characters maximum).
   Include it in the first check with any chosen `mode`, `account`, `repo`
   (owner/name), `license`, `copyright` or `bump` (patch, minor or major):
   `chromatic_game_publish {"action":"check","changes":"Added a night level and a save slot."}`.
   Omit changes only when unknown. Updates keep their recorded repository.
5. **Review.** Show the destination, exact contents, ROM, warnings and removals. An omitted ROM means the download
   cannot be played yet. For GitHub include account, repository (a new one's `repo.description` too), creation or
   update, visibility, version, license, copyright, changelog and `MEDIA:<card.coverPath>`. Name the files in
   `repo.replaced`: they changed on GitHub and this upload replaces them. Earlier source stays in public Git history.
   Ask the user to confirm. Review again after changes or expiry.
6. **Creation.** The approved push creates a missing repository.
7. **Confirm once.** Only after the user explicitly agrees, call `chromatic_game_publish` with just `action`
   (`export` or `push`) and the returned `review` key. Check again after an uncertain outcome.
   An answer with `settled` describes the previous push. Report it and stop.
8. **Hand over.** Give the local path, or the public link and version. Report any failure accurately. Leave any
   marketplace submission to the user.
