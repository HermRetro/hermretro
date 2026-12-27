import { z } from "zod";
import { utf16Max } from "../zod-validation.js";
import { analyzeDialogue } from "../authoring/dialogue.js";
import {
  boundedName,
  boundedPath,
  customProperties,
  direction,
  identifier,
  revision,
  tileCoordinate,
} from "./schemas.js";
import { GameStudioProjectError } from "../project/project-error.js";
import { offered } from "../shared/offered.js";
import { createOnly, updateExisting } from "./annotations.js";
import { createScene, updateScene, updateSettings } from "../authoring/scene-edits.js";
import { updateDialogue } from "../authoring/dialogue-edits.js";
import { createActor } from "../authoring/actors.js";
import { projectResource } from "../authoring/project-resource.js";

const position = z.number().int().min(-32768).max(32767);
const sceneDimension = z.number().int().min(1).max(255);
const dialogueMutationOptions = {
  validation: z.enum(["warn", "reject"]).optional(),
  wrap: z.enum(["none", "word"]).optional(),
  paginate: z.boolean().optional(),
};
const defaultPlayerSprites = z.preprocess(
  (value) =>
    value !== null && typeof value === "object" && !Array.isArray(value) && Object.hasOwn(value, "__proto__")
      ? null
      : value,
  z.record(z.string().regex(/^[A-Z][A-Z0-9_]{0,99}$/), identifier),
);
function boundedDialogueFit(analysis) {
  return {
    dialogueFit: {
      valid: analysis.valid,
      confidence: analysis.confidence,
      font: analysis.font,
      pageCount: analysis.pageCount,
      lineCount: analysis.lineCount,
      maximumMeasuredLinePx: analysis.maximumMeasuredLinePx,
      diagnosticCount: analysis.diagnosticCount,
      diagnosticCounts: analysis.diagnosticCounts,
    },
    fitWarnings: analysis.diagnostics.slice(0, 8),
  };
}
async function prepareDialogueMutation(projectPath, text, options, target, access) {
  const explicitlyRequested =
    options.validation !== undefined || options.wrap !== undefined || options.paginate !== undefined;
  let analysis;
  try {
    analysis = await analyzeDialogue(
      projectPath,
      {
        ...target,
        text,
        ...(options.wrap === undefined ? {} : { wrap: options.wrap }),
        ...(options.paginate === undefined ? {} : { paginate: options.paginate }),
        includeSuggestion: true,
      },
      access,
    );
  } catch (error) {
    if (!explicitlyRequested && error instanceof GameStudioProjectError && error.code === "FONT_NOT_FOUND") {
      return { text };
    }
    throw error;
  }
  if (options.validation === "reject" && !analysis.valid) {
    const overflowCodes = Object.keys(analysis.diagnosticCounts)
      .filter((code) => code === "LINE_OVERFLOW" || code === "PAGE_OVERFLOW")
      .join(", ");
    throw new GameStudioProjectError(
      "DIALOGUE_OVERFLOW",
      `The authored dialogue does not fit the selected ${analysis.font.name} layout (${overflowCodes || "overflow"}); request word wrapping or pagination explicitly.`,
    );
  }
  const transformed = options.wrap === "word" || options.paginate === true;
  return { text: transformed ? (analysis.suggestion?.text ?? text) : text, analysis };
}

export function registerEditingTools(server, context) {
  const { safely, runMutation } = context;
  server.registerTool(
    "scene_create",
    {
      title: "Create native game scene",
      description: "Create a scene in the selected GB Studio project.",
      inputSchema: z
        .object({
          name: utf16Max(z.string().trim().min(1), 200),
          id: identifier.optional(),
          type: utf16Max(z.string().trim().min(1), 100).optional(),
          width: sceneDimension.optional(),
          height: sceneDimension.optional(),
          x: position.optional(),
          y: position.optional(),
          backgroundId: identifier.optional(),
          symbol: utf16Max(z.string().trim().min(1), 100).optional(),
          properties: customProperties.optional(),
        })
        .strict(),
      annotations: createOnly,
    },
    async (input) => safely(() => runMutation((project, access) => createScene(project.projectPath, input, access))),
  );
  server.registerTool(
    "scene_update",
    {
      title: "Update native game scene",
      description: "Update a scene by ID.",
      inputSchema: z
        .object({
          sceneId: identifier,
          name: utf16Max(z.string().trim().min(1), 200).optional(),
          type: utf16Max(z.string().trim().min(1), 100).optional(),
          width: sceneDimension.optional(),
          height: sceneDimension.optional(),
          x: position.optional(),
          y: position.optional(),
          backgroundId: identifier.optional(),
          properties: customProperties.optional(),
        })
        .strict(),
      annotations: updateExisting,
    },
    async (input) => safely(() => runMutation((project, access) => updateScene(project.projectPath, input, access))),
  );
  server.registerTool(
    "actor_create",
    {
      title: "Create native game actor",
      description: "Add a scene actor with optional sprite, facing, tile position and dialogue.",
      inputSchema: z
        .object({
          sceneId: identifier,
          name: utf16Max(z.string().trim().min(1), 200),
          id: identifier.optional(),
          spriteSheetId: identifier.optional(),
          x: tileCoordinate.optional().describe("Tile X coordinate inside the selected scene."),
          y: tileCoordinate.optional().describe("Tile Y coordinate inside the selected scene."),
          direction: direction.optional(),
          dialogue: utf16Max(z.string(), 10_000).optional(),
          properties: customProperties.optional(),
          ...dialogueMutationOptions,
        })
        .strict(),
      annotations: createOnly,
    },
    async ({ validation, wrap, paginate, ...input }) =>
      safely(() =>
        runMutation(async (project, access) => {
          if (input.dialogue === undefined) {
            if (validation !== undefined || wrap !== undefined || paginate !== undefined) {
              throw new GameStudioProjectError(
                "INVALID_DIALOGUE_LAYOUT",
                "Actor dialogue validation, wrapping, and pagination require authored dialogue text.",
              );
            }
            return createActor(project.projectPath, input, access);
          }
          const prepared = await prepareDialogueMutation(
            project.projectPath,
            input.dialogue,
            { validation, wrap, paginate },
            { sceneId: input.sceneId },
            access,
          );
          const actorText = typeof prepared.text === "string" ? prepared.text : prepared.text[0];
          if (actorText === undefined) {
            throw new GameStudioProjectError(
              "INVALID_DIALOGUE_LAYOUT",
              "Actor dialogue must include at least one authored page.",
            );
          }
          const created = await createActor(project.projectPath, { ...input, dialogue: actorText }, access);
          if (Array.isArray(prepared.text)) {
            const updated = await updateDialogue(
              project.projectPath,
              {
                sceneId: input.sceneId,
                actorId: String(created.actor.id),
                text: prepared.text,
              },
              access,
            );
            const script = Array.isArray(created.actor.script) ? created.actor.script : [];
            created.actor = {
              ...created.actor,
              script: script.map((event) => {
                if (typeof event !== "object" || event === null || !("id" in event) || event.id !== updated.event.id)
                  return event;
                return updated.event;
              }),
            };
          }
          return prepared.analysis === undefined ? created : { ...created, ...boundedDialogueFit(prepared.analysis) };
        }),
      ),
  );
  server.registerTool(
    "dialogue_update",
    {
      title: "Update scene, actor, or trigger dialogue",
      description:
        "Edit dialogue on a scene, actor or trigger. Omit actorId and triggerId for the scene. Without eventId, updates the first recursive EVENT_TEXT or creates one. Use expectedRevision from script_inspect to guard the owner resource.",
      inputSchema: z
        .object({
          sceneId: identifier,
          actorId: identifier.optional(),
          triggerId: identifier.optional(),
          eventId: identifier
            .optional()
            .describe(
              "Exact dialogue event ID; omit to update the first recursive EVENT_TEXT or create one if none exists.",
            ),
          text: z.union([utf16Max(z.string(), 10_000), z.array(utf16Max(z.string(), 10_000)).min(1).max(100)]),
          scriptKey: utf16Max(z.string().trim().min(1), 100).optional(),
          expectedRevision: revision
            .optional()
            .describe(
              "Exact owner-resource revision from script_inspect for this scene, actor, or trigger; use the result revision to guard another update.",
            ),
          ...dialogueMutationOptions,
        })
        .strict(),
      annotations: updateExisting,
    },
    async ({ validation, wrap, paginate, ...input }) =>
      safely(async () => {
        if (input.actorId && input.triggerId) {
          throw new Error("Specify either actorId or triggerId, not both.");
        }
        return runMutation(async (project, access) => {
          const prepared = await prepareDialogueMutation(
            project.projectPath,
            input.text,
            { validation, wrap, paginate },
            {
              sceneId: input.sceneId,
              ...(input.actorId === undefined ? {} : { actorId: input.actorId }),
              ...(input.triggerId === undefined ? {} : { triggerId: input.triggerId }),
              ...(input.eventId === undefined ? {} : { eventId: input.eventId }),
              ...(input.scriptKey === undefined ? {} : { scriptKey: input.scriptKey }),
            },
            access,
          );
          const updated = await updateDialogue(project.projectPath, { ...input, text: prepared.text }, access);
          return prepared.analysis === undefined ? updated : { ...updated, ...boundedDialogueFit(prepared.analysis) };
        });
      }),
  );
  server.registerTool(
    "settings_update",
    {
      title: "Update game settings",
      description:
        "Change permanent project settings. Use emulator_run testStart for a temporary player start. Includes color, cartridge, music, start position, direction, move speed and sprite. Guard with the project expectedRevision.",
      inputSchema: z
        .object({
          settings: z
            .object({
              colorMode: z.enum(["mono", "mixed", "color"]).optional(),
              startSceneId: identifier.optional(),
              startX: position.optional(),
              startY: position.optional(),
              startDirection: direction.optional(),
              startMoveSpeed: z
                .number()
                .min(1 / 32)
                .max(255 / 32)
                .optional()
                .describe(
                  "Player move speed in pixels per frame in TOPDOWN, SHMUP and POINTNCLICK scenes: GB Studio offers 0.25, 0.5, 1 (default), 2, 3 and 4. PLATFORM scenes use the plat_* engine fields and ADVENTURE scenes adv_walk_vel and adv_run_vel (engine_field_update).",
                ),
              defaultSceneTypeId: identifier.optional(),
              cartType: utf16Max(z.string().trim().min(1), 100).optional(),
              musicDriver: utf16Max(z.string().trim().min(1), 100).optional(),
              compilerPreset: z
                .union([z.literal(1_000), z.literal(3_000), z.literal(50_000), z.literal(100_000)])
                .optional(),
              defaultFontId: identifier.optional(),
              playerSpriteSheetId: identifier.optional(),
              defaultPlayerSprites: defaultPlayerSprites.optional(),
              defaultBackgroundPaletteIds: z.array(identifier).max(8).optional(),
              defaultSpritePaletteIds: z.array(identifier).max(8).optional(),
              defaultSpritePaletteId: identifier.optional(),
              customColorsEnabled: z.boolean().optional(),
            })
            .strict()
            .refine((settings) => Object.keys(settings).length > 0, {
              message: "Provide at least one setting to update.",
            }),
          expectedRevision: z
            .string()
            .regex(/^[a-f0-9]{64}$/)
            .optional(),
        })
        .strict(),
      annotations: updateExisting,
    },
    async ({ settings, expectedRevision }) =>
      safely(() =>
        runMutation(async (project, access) => {
          if (expectedRevision !== undefined) {
            await access.strongRefresh();
            if (access.revision !== expectedRevision) {
              throw new GameStudioProjectError(
                "STALE_PROJECT_REVISION",
                `Expected project revision ${expectedRevision}, but the current revision is ${access.revision}`,
              );
            }
          }
          if (settings.defaultFontId !== undefined) {
            const selectedFont = access.asset({ assetId: settings.defaultFontId }).asset;
            if (selectedFont?.type !== "font") {
              throw new GameStudioProjectError(
                "FONT_NOT_FOUND",
                `The selected default dialogue font does not exist: ${settings.defaultFontId}`,
              );
            }
          }
          const result = await updateSettings(project.projectPath, settings, access);
          const changedStart = ["startSceneId", "startX", "startY", "startDirection"].some((key) => key in settings);
          return {
            ...result,
            revision: access.revision,
            ...(changedStart && {
              startReminder: `Permanent starting position saved. Check the intended opening on a fresh ROM boot.${offered("emulator_run.testStart") ? " Use emulator_run testStart for temporary starts." : ""}`,
            }),
          };
        }),
      ),
  );
  server.registerTool(
    "project_resource",
    {
      title: "Inspect, create or edit a native GB Studio resource",
      description:
        "Use when a dedicated tool cannot express a change. Pass resourcePath alone to inspect the selected game's .gbsproj or a .gbsres under project/ or assets/. Edit with its revision as expectedRevision and changes to editable fields only. In ModRetro, list project/scripts/, project/prefabs/actors/ or project/prefabs/triggers/ by passing the folder as resourcePath. Page with nextCursor as cursor. Create a new .gbsres there with create:{name} and project_inspect's revision as expectedRevision. Actor prefabs need create.spriteSheetId. Assign an instance with changes.prefabId. Each editable script field takes one operation with optional branchPath, e.g. changes:{script:{action:'update',eventId:'price',patch:{args:{text:'Five coins.'}}}}. Update patches args only. Insert takes event. Move and delete take eventId. Place by index, beforeEventId or afterEventId. dryRun previews without writing.",
      inputSchema: z
        .object({
          resourcePath: boundedPath,
          cursor: utf16Max(z.string().min(1), 2048).optional(),
          create: z
            .object({
              name: boundedName,
              spriteSheetId: identifier.optional(),
              actorParameters: z.array(boundedName).max(10).optional(),
              variableParameters: z
                .array(z.object({ name: boundedName, passByReference: z.boolean() }).strict())
                .max(10)
                .optional(),
            })
            .strict()
            .optional(),
          expectedRevision: z
            .string()
            .regex(/^[a-f0-9]{64}$/)
            .optional(),
          changes: customProperties.optional(),
          dryRun: z.boolean().optional(),
        })
        .strict(),
      annotations: updateExisting,
    },
    async (input) =>
      safely(() => {
        const run = input.create
          ? context.runTransaction
          : input.changes === undefined || input.dryRun
            ? context.runRead
            : runMutation;
        return run((project, access) => projectResource(project, access, input));
      }),
  );
}
