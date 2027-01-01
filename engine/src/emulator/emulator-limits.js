export const MAX_EMULATOR_FRAMES = 3_600;
// The composed game and play-routes.json share this count and a separate
// aggregate frame limit. Keep the portable converter's MAX_CHECKS in sync.
export const MAX_V3_CHECKS = 32;
export const MAX_V3_CHECK_STEPS = 16;
export const MAX_V3_STEP_FIELDS = 16;
export const MAX_EMULATOR_INSPECTION_BYTES = 2_048;
export const MAX_EMULATOR_OAM_OBJECTS = 40;
export const EMULATOR_CLOCK_HZ = 4_194_304;
export const EMULATOR_DOTS_PER_FRAME = 70_224;
export const MAX_EMULATOR_RECORDING_BYTES = 512 * 1024 * 1024;
export const MAX_EMULATOR_RECORDING_FRAMES = 216_000;
export const MAX_EMULATOR_RECORDING_WALL_MS = 3_600_000;
export const MAX_EMULATOR_CLIP_FRAMES = 600;
export const MAX_EMULATOR_CLIP_CUTS = 16;
export const MAX_EMULATOR_MONTAGE_SECONDS = 60;
export const MAX_EMULATOR_BRANCH_ID_LENGTH = 100;
export const MAX_EMULATOR_CHECKPOINT_LABEL_LENGTH = 160;
export const MAX_EMULATOR_OUTCOME_REASON_LENGTH = 2_000;
export const MAX_EMULATOR_RECORDING_EVENTS = 250_000;
export const MAX_EMULATOR_REVIEW_ACTIONS = 4_096;
export const MAX_EMULATOR_REVIEW_IMAGES = 8;
export const MAX_EMULATOR_REVIEW_METADATA_BYTES = 2 * 1024 * 1024;
export const MAX_EMULATOR_STEP_SAMPLES = 8;
export const MAX_EMULATOR_STEP_INPUTS = 64;
export const MAX_V3_LIVE_ROUTE_INPUTS = 128;
export const MAX_EMULATOR_WATCH_PROBES = 24;
export const MAX_EMULATOR_WATCH_STOPS = 8;
export const MAX_EMULATOR_WATCH_EVENTS = 32;
export const MAX_EMULATOR_SAMPLE_BYTES = 128 * 1024;
export const MAX_EMULATOR_REPLAY_MS = 600_000;
export const EMULATOR_BUTTONS = ["a", "b", "up", "down", "left", "right", "start", "select"];

export function gameCheckLimit(runtimeVersion) {
  return runtimeVersion === 3 ? MAX_V3_CHECKS : 4;
}
