// The broker supplies this capability privately. A descriptor cannot grant it.
export const editableRuntime = (version) => version === 2 || version === 3;
