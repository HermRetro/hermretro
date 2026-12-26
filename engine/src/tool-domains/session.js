import { projectSummary, cSummary } from "../project/project-summary.js";
import { z } from "zod";
import { utf16Max } from "../zod-validation.js";
import { inspectProject } from "../project/project-snapshot.js";
import { BLANK_PROJECT_GAME_TYPES, BLANK_PROJECT_COLOR_MODES, PROJECT_TEMPLATES } from "../project/project-session.js";
import { identifier } from "./schemas.js";
import { changeSession, createOnly, readOnly } from "./annotations.js";
import { boundedPath } from "./schemas.js";
import { inventoryProjectNormalized } from "../project/project-inventory-pages.js";

export function registerSessionTools(server, context) {
  const {
    session,
    emulator,
    webPreview,
    deviceCapture,
    chromatic,
    safely,
    ready,
    selectedProject,
    selectProject,
    createProject,
    runRead,
  } = context;
  server.registerTool(
    "session_status",
    {
      title: "Inspect native game session",
      description: "Check project selection, workspace, generation and emulator activity.",
      inputSchema: z.object({ includeIndexStats: z.boolean().optional() }).strict(),
      annotations: readOnly,
    },
    async ({ includeIndexStats }) =>
      safely(async () => {
        await ready();
        return {
          selected: session.selectedProject !== undefined,
          ...(session.selectedProject === undefined
            ? {}
            : {
                projectPath: session.selectedProject.projectPath,
                projectRoot: session.selectedProject.projectRoot,
                format: session.selectedProject.format,
              }),
          ...(session.workspaceRoot === undefined ? {} : { workspaceRoot: session.workspaceRoot }),
          selectionGeneration: session.selectionGeneration,
          emulatorActive: emulator.active,
          webPreviewActive: webPreview.status() !== null,
          deviceCaptureActive: deviceCapture.busy,
          deviceOperationActive: chromatic.busy,
          ...(includeIndexStats === true ? { indexStats: session.indexStats() } : {}),
        };
      }),
  );
  server.registerTool(
    "project_discover",
    {
      title: "Discover native game project",
      description:
        "Inspect a project without selecting it. Use the current selection or a path inside the authorized workspace.",
      inputSchema: z.object({ projectPath: boundedPath.optional() }).strict(),
      annotations: readOnly,
    },
    async ({ projectPath }) =>
      safely(async () => {
        if (projectPath === undefined) return selectedProject();
        await ready();
        return session.discover(projectPath);
      }),
  );
  server.registerTool(
    "project_select",
    {
      title: "Select native game project",
      description:
        "Select the project to inspect or edit. Without a configured workspace, supply its absolute path; otherwise stay within the authorized workspace. The bundled starter requires allowStarter; active emulators or mutations prevent switching.",
      inputSchema: z.object({ projectPath: boundedPath, allowStarter: z.boolean().optional() }).strict(),
      annotations: changeSession,
    },
    async (input) => safely(() => emulator.perform(() => selectProject(input))),
  );
  server.registerTool(
    "project_create",
    {
      title: "Create an editable native game project",
      description:
        "Create a GB Studio starter or a GBDK C game from a template. Choose starter or c (gbdk.json and src/main.c). Use a new path within the workspace, or an absolute path under an existing canonical parent if unconfigured. Select only when requested.",
      inputSchema: z
        .object({
          name: utf16Max(z.string().trim().min(1), 200),
          destinationPath: boundedPath,
          template: z.enum(PROJECT_TEMPLATES),
          author: utf16Max(z.string().trim().min(1), 200).optional(),
          select: z.boolean().optional(),
        })
        .strict(),
      annotations: createOnly,
    },
    async (input, extra) =>
      safely(() =>
        emulator.perform(() =>
          createProject(
            () =>
              session.create(
                { ...input, select: false },
                extra._meta?.["hermretro/runtime"],
                extra._meta?.["hermretro/foundation"],
              ),
            input.select,
          ),
        ),
      ),
  );
  server.registerTool(
    "project_create_blank",
    {
      title: "Create a blank game project",
      description:
        "Create a blank GB Studio project with one empty Start scene. Defaults to TOPDOWN and color. Use a new path within the workspace, or an absolute path under an existing parent if unconfigured. Select only when requested.",
      inputSchema: z
        .object({
          name: utf16Max(z.string().trim().min(1), 200),
          destinationPath: boundedPath,
          author: utf16Max(z.string().trim().min(1), 200).optional(),
          gameType: z.enum(BLANK_PROJECT_GAME_TYPES).optional(),
          colorMode: z
            .enum(BLANK_PROJECT_COLOR_MODES)
            .optional()
            .describe("mono: monochrome; mixed: color with monochrome compatibility; color: color-only."),
          select: z.boolean().optional(),
        })
        .strict(),
      annotations: createOnly,
    },
    async (input) =>
      safely(() =>
        emulator.perform(() => createProject(() => session.createBlank({ ...input, select: false }), input.select)),
      ),
  );
  server.registerTool(
    "project_inspect",
    {
      title: "Inspect native game project",
      description:
        "Read project metadata, settings, format and health. Use summary:true to recover scene and variable IDs with pre-build diagnostics, or C sources and settings.",
      inputSchema: z.object({ summary: z.boolean().optional() }).strict(),
      annotations: readOnly,
    },
    async ({ summary }, extra) =>
      safely(async () => {
        if (summary && (await selectedProject()).format === "c")
          return context.runProjectRead((project) => {
            if (project.format !== "c") throw new Error("Selection changed. Inspect again.");
            return cSummary(project, extra?._meta?.["hermretro/runtime"]);
          });
        return runRead((project, access) =>
          summary
            ? projectSummary(access)
            : inspectProject(project.projectPath, { selectionGeneration: access.selectionGeneration }, access),
        );
      }),
  );
  server.registerTool(
    "project_inventory",
    {
      title: "Find and inventory project resources",
      description:
        "Find scenes, actors and assets by name, ID or resource type. By default list up to 50 per page. Reuse filters with nextCursor.",
      inputSchema: z
        .object({
          sceneId: identifier.optional(),
          resourceTypes: z
            .array(z.enum(["scene", "actor", "trigger", "palette", "asset", "variable", "diagnostic"]))
            .max(7)
            .optional(),
          assetTypes: z
            .array(z.enum(["background", "sprite", "tileset", "font", "avatar", "emote", "music", "sound", "ui"]))
            .max(9)
            .optional(),
          query: utf16Max(z.string().min(1), 128)
            .refine((value) => value.trim().length > 0, "Query must contain a non-whitespace character")
            .optional()
            .describe(
              "Case-insensitive literal substring of resource names, IDs, or asset filenames (not diagnostics). Applies before pagination; reuse with nextCursor. Normalized layout only.",
            ),
          detail: z
            .enum(["summary", "standard", "full"])
            .optional()
            .describe("Default standard. Use summary for IDs and names; full includes resource detail."),
          fields: z.array(identifier).max(32).optional(),
          includeSettings: z.boolean().optional(),
          includeReferencedResources: z.boolean().optional(),
          limit: z.number().int().min(1).max(250).optional(),
          cursor: utf16Max(z.string().min(1), 4096)
            .optional()
            .describe(
              "Pass the preceding result's nextCursor with the same filters. Reinspect if the cursor becomes stale.",
            ),
          layout: z.enum(["normalized", "legacy"]).optional(),
        })
        .strict(),
      annotations: readOnly,
    },
    async (input) =>
      safely(() =>
        runRead((project, access) =>
          inventoryProjectNormalized(project.projectPath, input, access.selectionGeneration, access),
        ),
      ),
  );
  server.registerTool(
    "project_refresh",
    {
      title: "Strongly refresh indexed project state",
      description:
        "Verify the project and refresh the index on explicit request. Returns revision, semantic generation and bounded telemetry without editing files.",
      inputSchema: z.object({ mode: z.literal("strong") }).strict(),
      annotations: readOnly,
    },
    async () =>
      safely(() =>
        runRead(async (_project, access) => {
          await access.strongRefresh();
          return {
            revision: access.revision,
            revisionAlgorithm: access.revisionAlgorithm,
            selectionGeneration: access.selectionGeneration,
            indexGeneration: access.indexGeneration,
            semanticGeneration: access.semanticGeneration,
            indexStats: access.stats(),
          };
        }),
      ),
  );
}
