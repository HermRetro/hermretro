// SDCC evaluates a plain int expression at 16 bits, even when the result
// is stored in a long. Only evaluate simple signed constants and +/- here.
// Unfamiliar syntax or a widening cast leaves this to the compiler.
const INTEGER = /^(?:0x[\da-f]+|0|[1-9]\d*)$/i;
const SCALE = /(\([^();]{1,96}\)|\b\w+)\s*(?:\*\s*256|<<\s*8)\b/g;
const STORE = /\b([A-Za-z_]\w*)\s*=(?!=)\s*([^;]+)/g;
const AXIS = /^(?:[a-z0-9]+_)?(?:[pf]?x|[pf]?y)(?:_?(?:fp|fixed|pos|q8))?$/i;

function constant(text, defines) {
  const expression = text.replace(/^\((.*)\)$/, "$1").replace(/\s/g, "");
  if (!/^[-+]?\w+(?:[-+]\w+)*$/.test(expression)) return;
  let total = 0;
  for (const [, sign, word] of expression.matchAll(/([-+]?)(\w+)/g)) {
    const value = INTEGER.test(word) ? Number(word) : defines.get(word);
    if (value === undefined || value > 32767 || value < -32768) return;
    total += sign === "-" ? -value : value;
    if (total > 32767 || total < -32768) return;
  }
  return total;
}

export function coordinateChecks(warn) {
  const defines = new Map();
  const narrow = new Set();
  const reported = new Set();
  return (text, line) => {
    const macro = /^\s*#\s*define\s+(\w+)\s+(.+)$/.exec(text);
    if (macro) defines.set(macro[1], constant(macro[2], defines));
    const declaration = /\b(?:int16_t|INT16|signed\s+(?:short|int))\s+([^;{}]+)/.exec(text);
    if (declaration) {
      for (const item of declaration[1].split(",")) {
        const name = /^\s*(\w+)\s*(?:=|$)/.exec(item)?.[1];
        if (name && AXIS.test(name)) narrow.add(name);
      }
    }
    if (!/(?:\*\s*256|<<\s*8)\b/.test(text)) return;
    for (const match of text.matchAll(SCALE)) {
      if (/\(\s*(?:u?int32_t|u?int16_t|U?INT(?:16|32)|long|unsigned)\s*\)\s*$/.test(text.slice(0, match.index)))
        continue;
      const pixels = constant(match[1], defines);
      if (pixels === undefined || (pixels >= -128 && pixels < 128)) continue;
      warn(
        line,
        "C_Q8_OVERFLOW",
        match[0] + " scales " + pixels + " pixels before widening. Signed 16-bit Q8 wraps at 128.",
        "Widen before scaling, e.g. (int32_t)(" + match[1] + ") * 256L. Test 127, 128 and 159.",
      );
      return;
    }
    for (const [, name, rhs] of text.matchAll(STORE)) {
      if (!narrow.has(name) || reported.has(name) || !/(?:\*\s*256|<<\s*8)\b/.test(rhs)) continue;
      reported.add(name);
      warn(
        line,
        "C_Q8_POSITION",
        name + " is a signed 16-bit position. With eight fractional bits, 128 pixels becomes negative.",
        "Use signed sixteenths or a 32-bit accumulator. Check the far edge and offscreen spawns.",
      );
    }
  };
}
