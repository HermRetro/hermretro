import { swatches } from './pixels.js'

// Labels cover common cases without spending model tokens on illustration instructions.
// An explicit preset outranks the label. Never interpret a hint as a URL, asset path or code.
const themes = {
  sunset: /\b(sunset|sunrise|dawn|dusk|peach|warm|ember|twilight)\b/i,
  night: /\b(night|midnight|moonlit|moonlight|neon|nocturnal|dark)\b/i,
  ice: /\b(frost|ice|icy|glacial|winter|snowy|snow)\b/i,
  forest: /\b(woodland|forest|emerald|moss|jungle|spring)\b/i,
  mono: /\b(mono|monochrome|dmg|game boy green)\b/i,
  lagoon: /\b(daylight|daytime|morning|sunny|lagoon|turquoise|tropical|aqua|summer)\b/i
}
const actions = {
  top: /\b(top[ -]down|overhead|bird['’]s[ -]eye)\b/i,
  side: /\bside[ -](view|on|scroll(?:er|ing)?)\b/i,
  double: /\bdouble[ -]jump\b/i,
  glide: /\b(glide|gliding|parachute|floaty)\b/i,
  dash: /\b(dash|dashes|sprint|burst of speed)\b/i,
  retry: /\b(quick retry|instant retry|restart|respawn|checkpoint|checkpoints)\b/i,
  heart: /\b(hearts?|lives|lose a life|health)\b/i,
  shield: /\b(shields?|armor|armour|guard)\b/i,
  jump: /\b(jump|jumps|jumping|hop|hopping|leap|leaps|platformer)\b/i,
  wide: /\bwider (lily )?pads\b/i,
  swim: /\b(swim|swimming|paddle)\b/i,
  current: /\b(currents?|rapids)\b/i,
  heron: /\bherons?\b/i,
  clock: /\b(clock|timer|timed|time limit|extra time|countdown|time trial)\b/i,
  follow: /\b(slipstream|slipstreaming|drafting|draft behind|follow a rival)\b/i,
  dodge: /\b(near[ -]miss(es)?|dodge|dodging|weave|skimming)\b/i,
  collect: /\b(feathers?|collect|collecting|pickups?|coins?)\b/i,
  bird: /\b(bird|swift|flap|flapping|fly|flying|flight)\b/i,
  fireflies: /\bfireflies\b/i,
  knight: /\b(knight|sword|warrior)\b/i,
  mage: /\b(mage|wizard|sorcerer|spellcaster)\b/i,
  ranger: /\b(ranger|archer|bow|rogue)\b/i,
  fork: /\b(fork|forked|branching|branches|split paths?|shortcuts?)\b/i,
  loop: /\b(loop|circuit|laps?)\b/i,
  maze: /\b(maze|labyrinth|switchbacks)\b/i,
  line: /\b(linear|straight|point[ -]to[ -]point)\b/i,
  hold: /\b(hold|holding|long press)\b/i,
  tap: /\b(tap|taps|tapping|mash)\b/i,
  pop: /\b(pop|pops|bloop)\b/i,
  thud: /\b(thud|thump|boom)\b/i,
  ping: /\b(ping|ding|chime)\b/i,
  zap: /\b(zap|laser|pew)\b/i
}

function match(table, text) {
  return text && Object.keys(table).find(key => table[key].test(text))
}

function preset(option) {
  if (!option) return {}
  const { example, name, note } = option
  if (example) {
    if (Object.hasOwn(themes, example)) return { theme: example }
    if (Object.hasOwn(actions, example)) return { kind: example }
    return {}
  }
  const kind = match(actions, name)
  const theme = match(themes, name)
  return kind || theme || option.palette?.length ? { kind, theme } : { kind: match(actions, note) }
}

// Use completed decisions for a later batch or a reopened question. Picks in this batch win.
// If two choices would get identical art, the written examples are the clearer comparison.
export function illustrations(plan, at, selected, title, idea) {
  const options = plan.choices[at]
  const saved = (plan.decisions ?? []).filter(d => d.kind === 'question' && !plan.questions.includes(d.topic)).slice(-6)
  const picks = [
    ...saved.map(d => preset({ name: d.value })),
    ...selected.slice(0, at).map((index, i) => preset(plan.choices[i]?.[index]))
  ]
  const prior = picks.findLast(pick => pick.kind)?.kind
  const theme = picks.findLast(pick => pick.theme)?.theme ?? 'lagoon'
  const brief = plan.cards?.brief
  const context = [
    title, brief?.title, brief?.summary, idea, ...plan.questions,
    ...plan.choices.flat().map(o => o.name), ...saved.map(d => d.value)
  ].join(' ')
  const frog = /\b(frog|toad|tadpole|lily pads?|herons?)\b/i.test(context)
  const vehicle = /\b(karts?|cars?|trucks?|rally|driving|racecars?)\b/i.test(context)
  const bird = !vehicle && /\b(birds?|swifts?|flap|flight|flying|feathers?|winged)\b(?!['’]s[ -]eye)/i.test(context)
  const scene = prior ?? (frog ? 'jump' : bird ? 'bird' : vehicle ? 'drive' : 'scenery')
  const examples = options.map(option => {
    const pick = preset(option)
    let kind = pick.kind ?? (pick.theme && scene)
    if (kind === 'top' && (vehicle || bird)) kind = vehicle ? 'drive' : 'bird'
    if (kind === 'side' && !vehicle && !bird) kind = 'jump'
    const colors = option.palette?.length ? option.palette : pick.theme ? swatches(pick.theme) : null
    if (!kind) return colors ? { colors } : null
    return { kind, theme: pick.theme ?? (kind === 'fireflies' ? 'night' : theme), colors, frog, bird, vehicle }
  })
  if (examples.some(example => !example) || new Set(examples.map(e => JSON.stringify(e))).size !== options.length) return null
  return examples
}
