# Start and select the intended project

## Select an existing project

Open a library game in its own Build chat. HermRetro selects it automatically. If unsure, check
`chromatic_session_status {}`. For `PROJECT_SELECTION_REQUIRED` use the absolute path of the
intended project file. Select only the current game and preserve its kind.

- Standard uses `chromatic_project_select {"projectPath":"/absolute/path/to/MyGame/project.gbsproj"}`.
  Inspect resources with `chromatic_project_inspect {}` and focused inventory tools.
- Full Custom uses `chromatic_project_select {"projectPath":"/absolute/path/to/MyGame/gbdk.json"}`.
  Follow [C development](../../c-game-development/SKILL.md) and read the source directly.
- An installation without source plays its verified ROM. Leave its workspace and files intact.

## Create a project

Wait for approval in interactive chats. Create exactly one project with `select:true`.
Omit `destinationPath` unless the user requested a specific new folder. Its parent must exist.
Creation never overwrites an existing folder or authorizes sibling folders.

- **Standard** uses `chromatic_project_create` with `template:"starter"` or
  `chromatic_project_create_blank` for a chosen scene type and colour mode.
  Keep precision mechanics in [project-local plugins](extensions-and-build.md) when needed.
- **Full Custom** uses `chromatic_project_create` with `template:"c"` for the complete GBDK project.

Use the returned absolute `projectRoot` for file tools, including plans under `docs/game/`.
Use project-relative paths for asset tools. Pass the build's returned absolute `outputPath` to
`chromatic_rom_inspect` and `chromatic_emulator_run`. Keep absolute recording paths for later export.

## One project per chat

A New Game conversation creates its own project. If another game is needed, direct the user to
that game's Build chat. Never switch the selected engine, edit the bundled starter or change
workspace configuration to work around a refusal. Discovery cannot authorize a project.
