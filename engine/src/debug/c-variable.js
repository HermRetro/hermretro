import { fail } from "./source-debug-error.js";

const NAME = /^([a-zA-Z_]\w*)((?:\.[a-zA-Z_]\w*|\[\d{1,5}\])*)(?::([ui](?:8|16)))?$/;
const own = (object, name) => (object && Object.hasOwn(object, name) ? object[name] : undefined);
const bytes = (n) => Number.isInteger(n) && n >= 1 && n <= 8192;

export function variableBase(name) {
  return NAME.exec(name)?.[1];
}

// Use only the compiler's offsets within the selected global. A type record
// cannot name an absolute address, switch banks or follow a pointer.
export function variablePath(types, name) {
  const match = NAME.exec(name);
  if (!match || (!types && match[2])) {
    fail(
      "INVALID_INPUT",
      types
        ? "Use a global C name like hp, hero.x or actors[2].state."
        : "Use a global C name like hp (u8), score:u16 or speed:i8.",
    );
  }
  const [, base, path, explicit] = match;
  let current = own(types, base);
  if (!current && !path) return { base, offset: 0, type: explicit ?? "u8" };
  const invalid = (reason) => fail("SYMBOL_NOT_READABLE", name + ": " + reason);
  if (!current) invalid("Rebuild the game with this global's type information first.");
  if (!bytes(current.size)) invalid("Choose an 8-bit or 16-bit integer field or array element.");
  const source = current.source;
  const lines = current.lines;
  let offset = 0;
  let width = current.size;
  let index = 0;
  for (const [, field, subscript] of path.matchAll(/\.(\w+)|\[(\d+)\]/g)) {
    const count = current.dimensions?.[index];
    if (subscript !== undefined) {
      if (!bytes(count) || width % count) invalid("Expected an array with a known size.");
      if (Number(subscript) >= count) invalid("Index must be 0 to " + (count - 1) + ".");
      width /= count;
      offset += Number(subscript) * width;
      index++;
      continue;
    }
    if (count !== undefined) invalid("Select an array element before a field.");
    const child = own(current.fields, field);
    if (
      !child ||
      !Number.isInteger(child.offset) ||
      child.offset < 0 ||
      !bytes(child.size) ||
      child.offset + child.size > width
    )
      invalid("No readable field " + field + ".");
    offset += child.offset;
    current = child;
    width = child.size;
    index = 0;
  }
  const type = current.type;
  const count = current.dimensions?.[index];
  if (bytes(count)) invalid(`Choose an array element, e.g. ${base}${path}[0]. Index must be 0 to ${count - 1}.`);
  if (
    current.dimensions?.[index] !== undefined ||
    typeof type !== "string" ||
    !/^[ui](?:8|16)$/.test(type) ||
    Number(type.slice(1)) !== width * 8
  )
    invalid("Choose an 8-bit or 16-bit integer field or array element.");
  if (explicit && explicit !== type) invalid("The compiled type is " + type + ".");
  return { base, offset, type, source, lines };
}
