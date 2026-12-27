// The broker supplies this capability privately. A descriptor cannot grant it.
export const editableRuntime = (version) => version === 2 || version === 3;

// The composed game and play-routes.json share this count and a separate
// aggregate frame limit. Keep the portable converter's MAX_CHECKS in sync.
export const MAX_V3_CHECKS = 32;
