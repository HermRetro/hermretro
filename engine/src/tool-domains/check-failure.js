// Keep the last verified checkpoint and the input that followed it. A step
// with only buttons is a setup action, not a successful assertion.
export function lastPassed(route, step) {
  for (let i = step - 1; i >= 0; --i) {
    if (route[i].expect || route[i].until) return i;
  }
  return -1;
}

function hint(name, sync) {
  if (/^actors\[\d+\]\.(?:x|y|vx|vy)$/.test(name))
    return "Check the collision box, input locks and actor ownership before changing the expected position.";
  if (/^hr_tasks\[/.test(name)) return "Check which task owns the actor, input, camera or dialogue at this step.";
  if (["dialogue", "choice", "dialogue_page", "hr_ui_complete"].includes(name))
    return sync
      ? "Check reveal time and release the button before the next press."
      : "Wait for the right page with .until(dialogue_page=0,hr_ui_complete=1). Release before the next press.";
  if (name === "overflow" || name === "dropped") return "Check runtime budgets and sprite pressure on this frame.";
  return sync
    ? "Compare game ticks with updates. Pauses and locks can stop simulation."
    : "Check the input edge and simulation start. Use sync=True to count game ticks.";
}

export function failureContext(route, rows, index, name, sync = false) {
  const n = lastPassed(route, index);
  const result = {};
  if (n >= 0) {
    const { frame, ticks } = rows[n];
    result.lastPassed = { step: n, frame, ...(sync && { ticks }) };
    const value = sync ? route[n].expect[name] : route[n].expect?.variables?.[name];
    if (value !== undefined) result.lastPassed.value = value;
  }
  const input = route[index]?.inputs;
  if (typeof input === "string") result.input = input.length <= 128 ? input : "…" + input.slice(-124);
  if (route[index]?.until?.variables)
    result.hint =
      "Use .expect for an existing state. With .until the fields must newly match together within the input.";
  else if (name) result.hint = hint(name, sync);
  return result;
}
