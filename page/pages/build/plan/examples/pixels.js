// Original 128 × 88 illustrations. Only these local colors and validated swatches reach the canvas.
// Each band runs from shade to light, so the same scene can show different times of day.
const themes = {
  lagoon: ['147baf 1a9dbc 43cbd4 8bebe3 f3fff0', 'ffd581 ffedab', '287459 4ca35a 91d558 c4ec73', '254063 52647a 8995a1 c7d9ce'],
  sunset: ['874474 ac577e df6f78 ffac78 ffedb1', 'efac75 ffd18c', '552e56 923d54 db6258 ffa560', '372846 69405a a56875 ffae8b'],
  night: ['181b50 25296c 314088 4667b6 5eeadd', '7a7ab1 a4a8e9', '191939 2e2862 4a44a1 807ee3', '111434 292051 4d4d90 879be6'],
  forest: ['185563 197873 40aa88 80d592 d1fbbc', 'dca462 ffe797', '184844 278249 7ec648 ccdf64', '24324a 536061 909581 c6dba5'],
  ice: ['285599 397ac6 70bbeb a1dffc e7fffe', 'a7c7ed e3fbff', '334e75 428798 79baba e4ffff', '182650 4e63a0 7b97ce c4e5fc'],
  mono: ['2c4c36 597435 88a83d aec843 cde963', '88a83d cde963', '122a25 2c4c36 88a83d cde963', '122a25 2c4c36 88a83d cde963']
}

export const ink = '#182039', paper = '#fffce4', gold = '#ffdf53', red = '#fa6048'

export function swatches(theme) {
  const [water, sand, leaves, stone] = themes[theme]
  if (theme === 'mono') return leaves
  return [stone[0], water[1], water[2], water[3], sand[0], leaves[1], leaves[3], water[4]]
}

for (const name of Object.keys(themes)) {
  themes[name] = themes[name].map(band => band.split(' ').map(hex => '#' + hex))
}

const shades = new Map()
function monochrome(color) {
  if (!shades.has(color)) {
    const rgb = parseInt(color.slice(1), 16)
    const lightness = 0.299 * (rgb >> 16) + 0.587 * ((rgb >> 8) & 255) + 0.114 * (rgb & 255)
    shades.set(color, swatches('mono')[Math.floor(lightness / 64)])
  }
  return shades.get(color)
}

// Snap to the grid even while moving. Sprites are transparent wherever the key is missing.
export function pixels(ctx, theme) {
  const [water, sand, leaves, stone] = themes[theme]
  function rect(x, y, width, height, color) {
    ctx.fillStyle = theme === 'mono' ? monochrome(color) : color
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(width), Math.round(height))
  }
  function stamp(grid, x, y, colors, scale = 1) {
    grid.forEach((row, i) => {
      for (let k = 0; k < row.length; k++) {
        const color = colors[row[k]]
        if (color) rect(x + k * scale, y + i * scale, scale, scale, color)
      }
    })
  }
  function spark(x, y, size = 2, color = water[4]) {
    rect(x - size, y, 2 * size + 1, 1, color)
    rect(x, y - size, 1, 2 * size + 1, color)
  }
  function oval(x, y, rx, ry, color) {
    for (let i = -ry; i <= ry; i++) {
      const span = Math.round(rx * Math.sqrt(1 - (i / (ry + 0.25)) ** 2))
      rect(x - span, y + i, span * 2 + 1, 1, color)
    }
  }
  function dash(x, y, width = 2) {
    rect(x - 1, y, width + 2, 2, water[0])
    rect(x, y, width, 2, paper)
  }
  return { rect, stamp, spark, oval, dash, water, sand, leaves, stone }
}
